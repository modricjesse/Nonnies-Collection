import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { AlertCircle, ExternalLink, Loader2, MapPin, Navigation } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

// Bounding box restricted strictly to Nigeria (all 36 states + FCT)
const NIGERIA_BOUNDS: google.maps.LatLngBoundsLiteral = {
  north: 13.92,
  south: 4.15,
  west: 2.65,
  east: 14.7,
};

// Initial country-level viewport centered over Nigeria until live Places lookup resolves Enugu
const NIGERIA_OVERVIEW_CENTER: google.maps.LatLngLiteral = {
  lat: 7.4,
  lng: 6.8,
};

interface ResolvedStorePlace {
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  googleMapsURI?: string;
}

interface RouteSummary {
  distanceKm: string;
  durationLabel: string;
}

function isQuotaError(err: unknown): boolean {
  const msg = String(err instanceof Error ? err.message : err);
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('429') ||
    msg.includes('Quota')
  );
}

interface NigeriaMapInnerProps {
  selectedOriginQuery: string;
  onOriginPlaceSelected: (label: string) => void;
}

function NigeriaMapInner({
  selectedOriginQuery,
  onOriginPlaceSelected,
}: NigeriaMapInnerProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const routesLib = useMapsLibrary('routes');

  const [storePlace, setStorePlace] = useState<ResolvedStorePlace | null>(null);
  const [storeLookupState, setStoreLookupState] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [storeLookupError, setStoreLookupError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [storeMarkerRef, storeMarker] = useAdvancedMarkerRef();

  const [routeSummary, setRouteSummary] = useState<RouteSummary | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [customOriginAddress, setCustomOriginAddress] = useState<string>('');

  const storeLookupStartedRef = useRef(false);
  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const lastRouteKeyRef = useRef<string | null>(null);
  const autocompleteContainerRef = useRef<HTMLDivElement>(null);
  const onOriginPlaceSelectedRef = useRef(onOriginPlaceSelected);

  useEffect(() => {
    onOriginPlaceSelectedRef.current = onOriginPlaceSelected;
  });

  // 1. Dynamically resolve No 4 Chime Avenue, New Haven, Enugu, Enugu State via Places API (New)
  useEffect(() => {
    if (!placesLib || !map || storeLookupStartedRef.current) return;
    storeLookupStartedRef.current = true;
    setStoreLookupState('loading');
    setStoreLookupError(null);

    const resolveShop = async () => {
      const queries = [
        'Nonnies Collection, 4 Chime Avenue, New Haven, Enugu, Enugu State, Nigeria',
        '4 Chime Avenue, New Haven, Enugu, Enugu State, Nigeria',
        'Chime Avenue, New Haven, Enugu, Nigeria',
        'New Haven, Enugu, Enugu State, Nigeria',
      ];

      try {
        for (const textQuery of queries) {
          const { places } = await placesLib.Place.searchByText({
            textQuery,
            fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
            region: 'NG',
            locationBias: NIGERIA_BOUNDS,
            maxResultCount: 1,
          });

          const match = places?.[0];
          if (match?.location) {
            const loc = {
              lat: match.location.lat(),
              lng: match.location.lng(),
            };
            setStorePlace({
              displayName: STORE_INFO.name,
              formattedAddress: match.formattedAddress ?? STORE_INFO.address,
              location: loc,
              googleMapsURI: match.googleMapsURI ?? undefined,
            });
            map.setCenter(loc);
            map.setZoom(13);
            setStoreLookupState('ready');
            return;
          }
        }
        setStoreLookupError('Unable to locate the exact street pin right now. Zoom into Enugu State to explore.');
        setStoreLookupState('error');
      } catch (err: unknown) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setStoreLookupError('Map search could not verify the address pin right now.');
        setStoreLookupState('error');
      }
    };

    void resolveShop();
  }, [placesLib, map]);

  // 2. Mount PlaceAutocompleteElement imperatively (CF8) restricted to Nigeria
  useEffect(() => {
    if (!placesLib || !autocompleteContainerRef.current) return;

    const container = autocompleteContainerRef.current;
    container.innerHTML = '';

    const autocomplete = new placesLib.PlaceAutocompleteElement({
      includedRegionCodes: ['ng'],
      locationRestriction: NIGERIA_BOUNDS,
    });
    autocomplete.style.width = '100%';
    container.appendChild(autocomplete);

    const handleSelect = (event: Event) => {
      const selectEvent = event as google.maps.places.PlacePredictionSelectEvent;
      const place = selectEvent.placePrediction?.toPlace();
      if (!place) return;

      void place
        .fetchFields({ fields: ['displayName', 'formattedAddress', 'location'] })
        .then(() => {
          const label = place.formattedAddress || place.displayName || '';
          if (label) {
            setCustomOriginAddress(label);
            onOriginPlaceSelectedRef.current(label);
          }
        })
        .catch((err: unknown) => {
          if (isQuotaError(err)) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
        });
    };

    autocomplete.addEventListener('gmp-select', handleSelect);

    return () => {
      autocomplete.removeEventListener('gmp-select', handleSelect);
      container.innerHTML = '';
    };
  }, [placesLib]);

  const activeOrigin = (customOriginAddress || selectedOriginQuery).trim();
  const destLat = storePlace?.location.lat ?? null;
  const destLng = storePlace?.location.lng ?? null;

  // 3. Compute live driving route in Nigeria via modern Routes API (Route.computeRoutes)
  useEffect(() => {
    if (!routesLib || !map || !activeOrigin || destLat === null || destLng === null) {
      return;
    }

    const requestKey = `${activeOrigin}->${destLat},${destLng}`;
    if (lastRouteKeyRef.current === requestKey) return;

    let cancelled = false;
    setRouteLoading(true);
    setRouteError(null);

    polylinesRef.current.forEach((p) => p.setMap(null));
    polylinesRef.current = [];

    const request: google.maps.routes.ComputeRoutesRequest = {
      origin: activeOrigin,
      destination: { lat: destLat, lng: destLng },
      travelMode: 'DRIVING',
      fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
    };

    routesLib.Route.computeRoutes(request)
      .then(({ routes }) => {
        if (cancelled) return;
        lastRouteKeyRef.current = requestKey;
        setRouteLoading(false);

        const primaryRoute = routes?.[0];
        if (!primaryRoute) {
          setRouteSummary(null);
          setRouteError('No driving route found from that Nigerian location.');
          return;
        }

        const newPolylines = primaryRoute.createPolylines();
        newPolylines.forEach((polyline: google.maps.Polyline) => {
          polyline.setOptions({
            strokeColor: '#C81E68',
            strokeWeight: 5,
          });
          polyline.setMap(map);
        });
        polylinesRef.current = newPolylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport);
        }

        const distKm = ((primaryRoute.distanceMeters ?? 0) / 1000).toFixed(1);
        const totalMins = Math.round((primaryRoute.durationMillis ?? 0) / 60000);
        const hrs = Math.floor(totalMins / 60);
        const mins = totalMins % 60;
        const durationLabel = hrs > 0 ? `${hrs} hr ${mins} min` : `${mins} min`;

        setRouteSummary({ distanceKm: `${distKm} km`, durationLabel });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastRouteKeyRef.current = requestKey;
        setRouteLoading(false);
        setRouteSummary(null);
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setRouteError('Unable to calculate driving directions right now. Try opening in Google Maps.');
      });

    return () => {
      cancelled = true;
    };
  }, [routesLib, map, activeOrigin, destLat, destLng]);

  useEffect(() => {
    if (selectedOriginQuery) {
      setCustomOriginAddress('');
    }
  }, [selectedOriginQuery]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  const handleRecenterShop = useCallback(() => {
    if (map && storePlace?.location) {
      map.setCenter(storePlace.location);
      map.setZoom(15);
      setInfoOpen(true);
    }
  }, [map, storePlace]);

  return (
    <div className="space-y-4">
      {/* Nigeria-restricted Search & Route Status Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center bg-white border border-[#EFE0E5] rounded-2xl p-4">
        <div className="md:col-span-7 space-y-1">
          <p className="text-xs font-semibold text-[#4A153B]">
            Search your starting point anywhere in Nigeria
          </p>
          <div
            ref={autocompleteContainerRef}
            className="min-h-[42px] rounded-xl overflow-hidden border border-[#E5CED7]"
          />
        </div>
        <div className="md:col-span-5 flex flex-wrap items-center justify-between md:justify-end gap-2 pt-2 md:pt-5">
          <button
            type="button"
            onClick={handleRecenterShop}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FDF4F6] hover:bg-[#FAE6EE] text-[#C81E68] text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Focus Enugu Shop</span>
          </button>

          <a
            href={
              storePlace?.googleMapsURI ??
              'https://www.google.com/maps/search/?api=1&query=4+Chime+Avenue+New+Haven+Enugu+Enugu+State+Nigeria'
            }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C81E68] hover:bg-[#A01451] text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open in Google Maps</span>
          </a>
        </div>
      </div>

      {/* Route Summary or Loading Banner */}
      {(routeLoading || routeSummary || routeError || storeLookupError) && (
        <div className="rounded-xl border border-[#EFE0E5] bg-[#FDF4F6] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          {routeLoading ? (
            <span className="inline-flex items-center gap-2 text-[#4A153B] font-medium">
              <Loader2 className="w-4 h-4 animate-spin text-[#C81E68]" aria-hidden="true" />
              Calculating Nigerian driving route to No 4 Chime Avenue, New Haven, Enugu...
            </span>
          ) : routeSummary ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#23141C]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#C81E68]">
                <Navigation className="w-4 h-4" aria-hidden="true" />
                Route from {activeOrigin}
              </span>
              <span className="tabular-nums font-semibold">Distance: {routeSummary.distanceKm}</span>
              <span className="tabular-nums text-[#5A424E]">Est. Drive: {routeSummary.durationLabel}</span>
            </div>
          ) : (
            <span className="inline-flex items-center gap-2 text-[#8A2C3B]">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              {routeError || storeLookupError}
            </span>
          )}
        </div>
      )}

      {/* Explicit Sized Container for Google Map (CF2) */}
      <div className="relative w-full h-[460px] lg:h-[540px] rounded-3xl overflow-hidden border border-[#EFE0E5] bg-[#FDF4F6]">
        {storeLookupState === 'loading' && (
          <div className="absolute top-3 left-3 z-10 bg-white/95 border border-[#EFE0E5] rounded-xl px-3.5 py-2 text-xs font-medium text-[#4A153B] inline-flex items-center gap-2 shadow-sm">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C81E68]" aria-hidden="true" />
            <span>Pinning No 4 Chime Avenue, New Haven, Enugu...</span>
          </div>
        )}

        <GoogleMap
          defaultCenter={NIGERIA_OVERVIEW_CENTER}
          defaultZoom={6}
          mapId="DEMO_MAP_ID"
          restriction={{
            latLngBounds: NIGERIA_BOUNDS,
            strictBounds: false,
          }}
          gestureHandling="greedy"
          streetViewControl={false}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          {storePlace?.location && (
            <AdvancedMarker
              ref={storeMarkerRef}
              position={storePlace.location}
              title={STORE_INFO.name}
              onClick={() => setInfoOpen(true)}
            >
              <Pin
                background="#C81E68"
                borderColor="#4A153B"
                glyphColor="#FFFFFF"
              />
            </AdvancedMarker>
          )}

          {storePlace?.location && storeMarker && infoOpen && (
            <InfoWindow anchor={storeMarker} onCloseClick={() => setInfoOpen(false)}>
              <div className="p-1 max-w-[230px] text-[#23141C]">
                <p className="font-display font-bold text-sm text-[#4A153B]">
                  {STORE_INFO.name}
                </p>
                <p className="text-xs text-[#5A424E] mt-1">{STORE_INFO.address}</p>
                <p className="text-[11px] text-[#7A5E6C] mt-1">{STORE_INFO.hours}</p>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>
    </div>
  );
}

interface NigeriaStoreMapProps {
  selectedOriginQuery: string;
  onOriginPlaceSelected: (label: string) => void;
}

export function NigeriaStoreMap({
  selectedOriginQuery,
  onOriginPlaceSelected,
}: NigeriaStoreMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="rounded-3xl border border-[#EFE0E5] bg-[#FDF4F6] p-8 text-center space-y-3">
        <MapPin className="w-8 h-8 text-[#C81E68] mx-auto" aria-hidden="true" />
        <h3 className="font-display text-xl font-bold text-[#23141C]">
          Interactive Nigeria Map Ready to Connect
        </h3>
        <p className="text-sm text-[#5A424E] max-w-md mx-auto">
          Find Nonnies Collection at {STORE_INFO.address}. Enable Google Maps API key configuration
          to view live turn-by-turn Nigerian directions here.
        </p>
        <a
          href="https://www.google.com/maps/search/?api=1&query=4+Chime+Avenue+New+Haven+Enugu+Enugu+State+Nigeria"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C81E68] text-white text-sm font-semibold"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Open No 4 Chime Avenue on Google Maps</span>
        </a>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} language="en" region="NG">
      <NigeriaMapInner
        selectedOriginQuery={selectedOriginQuery}
        onOriginPlaceSelected={onOriginPlaceSelected}
      />
    </APIProvider>
  );
}
