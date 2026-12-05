import React, { useCallback, useEffect, useRef, useState } from 'react';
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
import {
  AlertCircle,
  ExternalLink,
  Loader2,
  LocateFixed,
  MapPin,
  Navigation,
  Search,
} from 'lucide-react';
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

interface ResolvedOrigin {
  label: string;
  location?: google.maps.LatLngLiteral;
}

interface RouteSummary {
  distanceKm: string;
  durationLabel: string;
}

interface PredictionOption {
  id: string;
  mainText: string;
  secondaryText: string;
  fullText: string;
  prediction: google.maps.places.PlacePrediction;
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

function isInsideNigeria(lat: number, lng: number): boolean {
  return (
    lat >= NIGERIA_BOUNDS.south &&
    lat <= NIGERIA_BOUNDS.north &&
    lng >= NIGERIA_BOUNDS.west &&
    lng <= NIGERIA_BOUNDS.east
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

  const [searchInput, setSearchInput] = useState('');
  const [predictions, setPredictions] = useState<PredictionOption[]>([]);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [searchingOrigin, setSearchingOrigin] = useState(false);
  const [locatingUser, setLocatingUser] = useState(false);
  const [activeOrigin, setActiveOrigin] = useState<ResolvedOrigin | null>(null);

  const [routeSummary, setRouteSummary] = useState<RouteSummary | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);

  const storeLookupStartedRef = useRef(false);
  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const lastRouteKeyRef = useRef<string | null>(null);
  const sessionTokenRef = useRef<google.maps.places.AutocompleteSessionToken | null>(null);
  const searchWrapperRef = useRef<HTMLDivElement>(null);
  const suppressNextAutocompleteRef = useRef(false);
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
            map.setZoom(14);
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

  // Sync external city preset clicks into active origin and input field
  useEffect(() => {
    if (selectedOriginQuery) {
      suppressNextAutocompleteRef.current = true;
      setSearchInput(selectedOriginQuery);
      setPredictions([]);
      setSuggestionsOpen(false);
      setActiveOrigin({ label: selectedOriginQuery });
    }
  }, [selectedOriginQuery]);

  // Close autocomplete suggestions when clicking outside search bar
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(event.target as Node)
      ) {
        setSuggestionsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // 2. Debounced modern Places AutocompleteSuggestion restricted strictly to Nigeria
  useEffect(() => {
    if (!placesLib) return;
    if (suppressNextAutocompleteRef.current) {
      suppressNextAutocompleteRef.current = false;
      return;
    }

    const query = searchInput.trim();
    if (query.length < 2) {
      setPredictions([]);
      setSuggestionsOpen(false);
      return;
    }

    const timer = window.setTimeout(async () => {
      try {
        if (!sessionTokenRef.current) {
          sessionTokenRef.current = new placesLib.AutocompleteSessionToken();
        }

        const { suggestions } =
          await placesLib.AutocompleteSuggestion.fetchAutocompleteSuggestions({
            input: query,
            includedRegionCodes: ['ng'],
            region: 'NG',
            language: 'en',
            sessionToken: sessionTokenRef.current,
          });

        const mapped: PredictionOption[] = suggestions
          .map((s) => s.placePrediction)
          .filter((p): p is google.maps.places.PlacePrediction => Boolean(p))
          .slice(0, 5)
          .map((prediction, index) => ({
            id: prediction.placeId || `${index}`,
            mainText: prediction.mainText?.text ?? prediction.text.text,
            secondaryText: prediction.secondaryText?.text ?? 'Nigeria',
            fullText: prediction.text.text,
            prediction,
          }));

        setPredictions(mapped);
        setSuggestionsOpen(mapped.length > 0);
      } catch (err: unknown) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setPredictions([]);
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [placesLib, searchInput]);

  const handleSelectPrediction = useCallback(
    async (option: PredictionOption) => {
      suppressNextAutocompleteRef.current = true;
      setSuggestionsOpen(false);
      setPredictions([]);
      setRouteError(null);
      setSearchingOrigin(true);

      try {
        const place = option.prediction.toPlace();
        await place.fetchFields({
          fields: ['displayName', 'formattedAddress', 'location'],
        });
        sessionTokenRef.current = null;

        const label = place.formattedAddress || option.fullText;
        const loc = place.location
          ? { lat: place.location.lat(), lng: place.location.lng() }
          : undefined;

        setSearchInput(label);
        setActiveOrigin({ label, location: loc });
        onOriginPlaceSelectedRef.current(label);
      } catch (err: unknown) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setSearchInput(option.fullText);
        setActiveOrigin({ label: option.fullText });
        onOriginPlaceSelectedRef.current(option.fullText);
      } finally {
        setSearchingOrigin(false);
      }
    },
    []
  );

  // Explicit Search button / Enter key handler to resolve Nigerian starting point & trigger route
  const handleSearchSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const query = searchInput.trim();
      if (!query) {
        setRouteError('Please type your starting town, street, or city in Nigeria first.');
        return;
      }

      setSuggestionsOpen(false);
      setRouteError(null);

      if (!placesLib) {
        const fallbackQuery = query.toLowerCase().includes('nigeria')
          ? query
          : `${query}, Nigeria`;
        setActiveOrigin({ label: fallbackQuery });
        onOriginPlaceSelectedRef.current(fallbackQuery);
        return;
      }

      setSearchingOrigin(true);
      try {
        const textQuery = query.toLowerCase().includes('nigeria')
          ? query
          : `${query}, Nigeria`;

        const { places } = await placesLib.Place.searchByText({
          textQuery,
          fields: ['displayName', 'formattedAddress', 'location'],
          region: 'NG',
          locationBias: NIGERIA_BOUNDS,
          maxResultCount: 1,
        });

        sessionTokenRef.current = null;
        const match = places?.[0];
        if (match?.location) {
          const lat = match.location.lat();
          const lng = match.location.lng();
          if (!isInsideNigeria(lat, lng)) {
            setRouteError('Nonnies Collection routes are restricted to locations within Nigeria.');
            return;
          }
          const label = match.formattedAddress || match.displayName || textQuery;
          suppressNextAutocompleteRef.current = true;
          setSearchInput(label);
          setActiveOrigin({ label, location: { lat, lng } });
          onOriginPlaceSelectedRef.current(label);
        } else {
          setRouteError(`Could not find "${query}" in Nigeria. Try adding your state (e.g., "Nsukka, Enugu").`);
        }
      } catch (err: unknown) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setRouteError('Unable to search that location right now. Please try a city preset on the right.');
      } finally {
        setSearchingOrigin(false);
      }
    },
    [placesLib, searchInput]
  );

  // Connect current GPS location in Nigeria straight to Nonnies Collection
  const handleUseCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setRouteError('Location detection is not supported in this browser. Type your town and click Search.');
      return;
    }

    setLocatingUser(true);
    setRouteError(null);
    setSuggestionsOpen(false);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocatingUser(false);
        const { latitude, longitude } = pos.coords;
        if (!isInsideNigeria(latitude, longitude)) {
          setRouteError(
            'Your detected location appears outside Nigeria. Enter any Nigerian starting city and click Search.'
          );
          return;
        }
        suppressNextAutocompleteRef.current = true;
        setSearchInput('My Current Location (Nigeria)');
        setActiveOrigin({
          label: 'Your Current Location',
          location: { lat: latitude, lng: longitude },
        });
      },
      () => {
        setLocatingUser(false);
        setRouteError('Could not access device location. Type your Nigerian street or city and click Search.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  const destLat = storePlace?.location.lat ?? null;
  const destLng = storePlace?.location.lng ?? null;
  const originKey = activeOrigin
    ? activeOrigin.location
      ? `${activeOrigin.location.lat.toFixed(5)},${activeOrigin.location.lng.toFixed(5)}`
      : activeOrigin.label
    : '';

  // 3. Compute live driving route in Nigeria via modern Routes API (Route.computeRoutes)
  useEffect(() => {
    if (!routesLib || !map || !activeOrigin || !originKey || destLat === null || destLng === null) {
      return;
    }

    const requestKey = `${originKey}->${destLat},${destLng}`;
    if (lastRouteKeyRef.current === requestKey) return;

    let cancelled = false;
    setRouteLoading(true);
    setRouteError(null);

    polylinesRef.current.forEach((p) => p.setMap(null));
    polylinesRef.current = [];

    const request: google.maps.routes.ComputeRoutesRequest = {
      origin: activeOrigin.location ?? activeOrigin.label,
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
  }, [routesLib, map, activeOrigin, originKey, destLat, destLng]);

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
    <div className="space-y-4 isolate">
      {/* Nigeria-restricted Search & Route Control Card (kept below sticky Navbar z-50) */}
      <div className="relative z-10 bg-white border border-[#EFE0E5] rounded-2xl p-4 space-y-3">
        <form onSubmit={handleSearchSubmit} className="space-y-2">
          <label
            htmlFor="nigeria-origin-search"
            className="block text-xs font-semibold text-[#4A153B]"
          >
            Search your starting point anywhere in Nigeria to connect to Nonnies Collection
          </label>

          <div ref={searchWrapperRef} className="relative flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#8C6A7B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="nigeria-origin-search"
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onFocus={() => {
                  if (predictions.length > 0) setSuggestionsOpen(true);
                }}
                placeholder="Type your town, bus stop, or address (e.g. Nsukka, Awka, Lekki)..."
                autoComplete="off"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#FFFDFB] border border-[#E5CED7] text-sm text-[#23141C] placeholder:text-[#967787] focus:border-[#C81E68] focus:outline-none min-h-[44px]"
              />

              {/* Controlled Light-Themed Autocomplete Dropdown (stays cleanly under Header z-50) */}
              {suggestionsOpen && predictions.length > 0 && (
                <ul
                  role="listbox"
                  aria-label="Nigerian location suggestions"
                  className="absolute left-0 right-0 top-full mt-1.5 z-20 bg-white border border-[#EFE0E5] rounded-xl shadow-lg overflow-hidden divide-y divide-[#F6EAEF]"
                >
                  {predictions.map((option) => (
                    <li key={option.id}>
                      <button
                        type="button"
                        onClick={() => void handleSelectPrediction(option)}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-[#FDF4F6] transition-colors flex items-start gap-2.5"
                      >
                        <MapPin
                          className="w-4 h-4 text-[#C81E68] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-[#23141C] truncate">
                            {option.mainText}
                          </p>
                          <p className="text-[11px] text-[#664D59] truncate">
                            {option.secondaryText}
                          </p>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="submit"
                disabled={searchingOrigin || routeLoading}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C81E68] hover:bg-[#A01451] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap min-h-[44px]"
              >
                {searchingOrigin ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Search className="w-4 h-4" aria-hidden="true" />
                )}
                <span>Search Route</span>
              </button>

              <button
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={locatingUser}
                title="Use your current GPS location in Nigeria"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FDF4F6] hover:bg-[#FAE6EE] border border-[#E5CED7] text-[#4A153B] text-xs font-semibold transition-colors whitespace-nowrap min-h-[44px]"
              >
                {locatingUser ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#C81E68]" aria-hidden="true" />
                ) : (
                  <LocateFixed className="w-4 h-4 text-[#C81E68]" aria-hidden="true" />
                )}
                <span>My Location</span>
              </button>
            </div>
          </div>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F6EAEF]">
          <p className="text-[11px] text-[#664D59]">
            Destination: <span className="font-semibold text-[#23141C]">{STORE_INFO.address}</span>
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRecenterShop}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FDF4F6] hover:bg-[#FAE6EE] text-[#C81E68] text-xs font-semibold transition-colors whitespace-nowrap"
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E5CED7] hover:border-[#C81E68] text-[#4A153B] hover:text-[#C81E68] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open in Google Maps</span>
            </a>
          </div>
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
          ) : routeSummary && activeOrigin ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#23141C]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#C81E68]">
                <Navigation className="w-4 h-4" aria-hidden="true" />
                Route from {activeOrigin.label} to Nonnies Collection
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

      {/* Explicit Sized Container for Google Map (CF2), strictly below z-50 Navbar */}
      <div className="relative z-0 w-full h-[460px] lg:h-[540px] rounded-3xl overflow-hidden border border-[#EFE0E5] bg-[#FDF4F6]">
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

          {activeOrigin?.location && (
            <AdvancedMarker
              position={activeOrigin.location}
              title={activeOrigin.label}
            >
              <Pin
                background="#4A153B"
                borderColor="#FFFFFF"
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
