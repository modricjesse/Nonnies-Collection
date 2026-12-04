import { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, Megaphone, Share2 } from 'lucide-react';
import { AD_PLATFORMS, NIGERIA_ZONES, STORE_INFO } from '../data/catalog';
import { buildCampaignUrl } from '../utils/catalogLogic';
import { useStore } from '../context/StoreContext';
import { StoreImage } from '../components/StoreImage';

const FLYER_THEMES = [
  {
    id: 'skincare-glow',
    label: 'Skincare & Glow',
    headline: 'Original Sebamed, Dove & St. Ives — Freshly Stocked!',
    subtext: 'Zero fakes. Dermatologist-trusted body washes, baby care & African Black Soap at No 4 Chime Avenue, New Haven, Enugu, Enugu State.',
    photo: '/assets/aistudio/1004345424_cbd45991.jpg',
    bgClass: 'from-[#C81E68] to-[#5E1442]',
  },
  {
    id: 'hair-crown',
    label: 'Braids, Wigs & Hair Care',
    headline: 'Darling 82", Lush, X-Pression & Mega Growth Wall!',
    subtext: 'Every shade from Jet Black to Ginger & Burgundy plus ORS Olive Oil & Curl La La — ready for your next salon slay.',
    photo: '/assets/aistudio/1004345422_ba162e6c.jpg',
    bgClass: 'from-[#7A1C54] to-[#3B0F2E]',
  },
  {
    id: 'perfume-glam',
    label: 'Perfumes & Matte Glam',
    headline: '24K White Oud, Riggs Dynamo & 24hr Matte Lips',
    subtext: 'Smell unforgettable from morning to night. Visit Nonnies Collection or ask our AI Beauty Advisor online!',
    photo: '/assets/aistudio/1004345426_5389c92f.jpg',
    bgClass: 'from-[#D97724] to-[#8C2D4F]',
  },
];

export function PromoteHubPage() {
  const { showToast } = useStore();
  const [selectedPlatformId, setSelectedPlatformId] = useState(AD_PLATFORMS[0].id);
  const [selectedZoneId, setSelectedZoneId] = useState('south-east');
  const [campaignName, setCampaignName] = useState('nigeria-glow-launch');
  const [storeBaseUrl, setStoreBaseUrl] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.location.origin &&
      !window.location.hostname.includes('localhost') &&
      !window.location.hostname.includes('127.0.0.1')
    ) {
      return window.location.origin;
    }
    return 'https://nonniescollection.ng';
  });
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [activeFlyerId, setActiveFlyerId] = useState(FLYER_THEMES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const originUrl = storeBaseUrl;

  const generatedLink = useMemo(
    () =>
      buildCampaignUrl({
        baseUrl: originUrl,
        platformId: selectedPlatformId,
        zoneId: selectedZoneId,
        campaignSlug: campaignName,
      }),
    [originUrl, selectedPlatformId, selectedZoneId, campaignName]
  );

  const activeFlyer = FLYER_THEMES.find((f) => f.id === activeFlyerId) ?? FLYER_THEMES[0];

  const visiblePlatforms = useMemo(() => {
    if (categoryFilter === 'all') return AD_PLATFORMS;
    return AD_PLATFORMS.filter((p) => p.category === categoryFilter);
  }, [categoryFilter]);

  const categories = Array.from(new Set(AD_PLATFORMS.map((p) => p.category)));

  const handleCopy = async (id: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      showToast(`${label} copied and ready to publish!`);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 2500);
    } catch {
      showToast('Copy unavailable in this browser context — select and copy the text manually.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="space-y-2 max-w-3xl pb-6 border-b border-[#EFE0E5]">
        <p className="text-sm font-semibold text-[#C81E68]">
          Broadcast &amp; Nigerian Ad Syndication Hub
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#23141C]">
          Spread the Word About Nonnies Collection Across Nigeria
        </h1>
        <p className="text-sm sm:text-base text-[#5A424E] leading-relaxed">
          Push Nonnies Collection onto Nigeria’s top beauty marketplaces, lifestyle blogs, forums,
          and social networks. Generate tracked campaign links, copy ready-made ad scripts, and
          preview colorful broadcast flyers targeting all 6 geopolitical zones.
        </p>
      </div>

      {/* Interactive UTM Link Builder + Colorful Broadcast Flyer Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Campaign Link Builder */}
        <div className="lg:col-span-6 bg-white border border-[#EFE0E5] rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#FDF1F5] text-[#C81E68] flex items-center justify-center">
                <Megaphone className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-[#23141C]">
                  Campaign Broadcast Link Builder
                </h2>
                <p className="text-xs text-[#664D59]">
                  Track which Nigerian ad platforms &amp; regions bring the most shoppers
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="promote-platform"
                  className="block text-xs font-semibold text-[#4A153B] mb-1.5"
                >
                  Target Advertising Platform
                </label>
                <select
                  id="promote-platform"
                  value={selectedPlatformId}
                  onChange={(e) => setSelectedPlatformId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFDFB] border border-[#E5CED7] text-sm text-[#23141C] focus:border-[#C81E68] focus:outline-none"
                >
                  {AD_PLATFORMS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.category})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="promote-zone"
                  className="block text-xs font-semibold text-[#4A153B] mb-1.5"
                >
                  Target Nigerian Geopolitical Zone
                </label>
                <select
                  id="promote-zone"
                  value={selectedZoneId}
                  onChange={(e) => setSelectedZoneId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFDFB] border border-[#E5CED7] text-sm text-[#23141C] focus:border-[#C81E68] focus:outline-none"
                >
                  {NIGERIA_ZONES.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.name} — {z.states.slice(0, 3).join(', ')}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="promote-campaign"
                    className="block text-xs font-semibold text-[#4A153B] mb-1.5"
                  >
                    Campaign Name
                  </label>
                  <input
                    id="promote-campaign"
                    type="text"
                    value={campaignName}
                    onChange={(e) => setCampaignName(e.target.value)}
                    placeholder="e.g. weekend-braids-promo"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFDFB] border border-[#E5CED7] text-sm text-[#23141C] focus:border-[#C81E68] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="promote-store-url"
                    className="block text-xs font-semibold text-[#4A153B] mb-1.5"
                  >
                    Store Website URL
                  </label>
                  <input
                    id="promote-store-url"
                    type="url"
                    value={storeBaseUrl}
                    onChange={(e) => setStoreBaseUrl(e.target.value)}
                    placeholder="https://nonniescollection.ng"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFDFB] border border-[#E5CED7] text-sm text-[#23141C] focus:border-[#C81E68] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FDF4F6] border border-[#EFE0E5] space-y-3">
            <p className="text-xs font-semibold text-[#4A153B]">Ready-to-Share Tracked URL</p>
            <p className="text-xs font-mono text-[#23141C] break-all bg-white p-3 rounded-xl border border-[#EFE0E5]">
              {generatedLink}
            </p>
            <button
              type="button"
              onClick={() => void handleCopy('utm-link', generatedLink, 'Tracked campaign link')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#C81E68] hover:bg-[#A01451] text-white text-sm font-semibold transition-colors"
            >
              {copiedId === 'utm-link' ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>{copiedId === 'utm-link' ? 'Campaign Link Copied' : 'Copy Campaign Link'}</span>
            </button>
          </div>
        </div>

        {/* Right: Visual Promotional Flyer Card Studio */}
        <div className="lg:col-span-6 bg-[#FDF4F6] border border-[#EFE0E5] rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-[#23141C]">
              Broadcast Ad Card Preview
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {FLYER_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setActiveFlyerId(theme.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    activeFlyerId === theme.id
                      ? 'bg-[#4A153B] text-white'
                      : 'bg-white text-[#4A153B] border border-[#EFE0E5] hover:border-[#C81E68]'
                  }`}
                >
                  {theme.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`rounded-2xl overflow-hidden bg-gradient-to-br ${activeFlyer.bgClass} text-white shadow-md grid grid-cols-1 sm:grid-cols-12`}
          >
            <div className="sm:col-span-6 p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#FCD4E5]">
                  Nonnies Collection · Nigeria
                </p>
                <h3 className="font-display text-2xl font-bold leading-snug">
                  {activeFlyer.headline}
                </h3>
                <p className="text-xs text-[#FBE4EE] leading-relaxed">
                  {activeFlyer.subtext}
                </p>
              </div>
              <p className="text-[11px] font-medium text-white/90 pt-2 border-t border-white/20">
                {STORE_INFO.shortAddress} · Ask our AI Beauty Advisor 24/7
              </p>
            </div>
            <div className="sm:col-span-6 min-h-[210px]">
              <StoreImage
                src={activeFlyer.photo}
                alt={activeFlyer.headline}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              void handleCopy(
                'flyer-copy',
                `${activeFlyer.headline}\n\n${activeFlyer.subtext}\n\nShop & chat with Nonnie's Beauty Advisor: ${generatedLink}`,
                'Broadcast caption'
              )
            }
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border border-[#E5CED7] hover:border-[#C81E68] text-[#4A153B] hover:text-[#C81E68] text-sm font-semibold transition-colors"
          >
            {copiedId === 'flyer-copy' ? (
              <Check className="w-4 h-4" />
            ) : (
              <Share2 className="w-4 h-4" />
            )}
            <span>
              {copiedId === 'flyer-copy'
                ? 'Caption & Link Copied!'
                : 'Copy Broadcast Caption + Tracked Link'}
            </span>
          </button>
        </div>
      </div>

      {/* Curated Nigerian Advertising Platforms Directory */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#23141C]">
              Nigerian Platforms to Push &amp; Advertise Nonnies Collection
            </h2>
            <p className="text-sm text-[#5A424E]">
              Copy the ready-made ad copy for each Nigerian channel and launch directly on their platform.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                categoryFilter === 'all'
                  ? 'bg-[#C81E68] text-white'
                  : 'bg-[#FDF4F6] text-[#4A153B] hover:bg-[#FAE6EE]'
              }`}
            >
              All Channels ({AD_PLATFORMS.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  categoryFilter === cat
                    ? 'bg-[#C81E68] text-white'
                    : 'bg-[#FDF4F6] text-[#4A153B] hover:bg-[#FAE6EE]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visiblePlatforms.map((platform) => {
            const fullAdText = `${platform.recommendedAdHeadline}\n\n${platform.recommendedAdCopy}\n\nVisit: ${buildCampaignUrl(
              {
                baseUrl: originUrl,
                platformId: platform.id,
                zoneId: selectedZoneId,
                campaignSlug: campaignName,
              }
            )}`;

            return (
              <article
                key={platform.id}
                className="bg-white border border-[#EFE0E5] rounded-2xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#664D59]">
                    <span className="font-semibold text-[#C81E68]">{platform.category}</span>
                    <span>{platform.reachLabel}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#23141C]">
                    {platform.name}
                  </h3>

                  <p className="text-sm text-[#5A424E] leading-relaxed">
                    {platform.description}
                  </p>

                  <p className="text-xs text-[#664D59]">
                    <span className="font-semibold text-[#23141C]">Best Nigerian Zones:</span>{' '}
                    {platform.bestZones}
                  </p>

                  <div className="p-3.5 rounded-xl bg-[#FDF8FA] border border-[#F2E3E8] space-y-1">
                    <p className="text-xs font-semibold text-[#4A153B]">
                      {platform.recommendedAdHeadline}
                    </p>
                    <p className="text-xs text-[#5A424E] leading-relaxed">
                      {platform.recommendedAdCopy}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#F4E8EC]">
                  <button
                    type="button"
                    onClick={() =>
                      void handleCopy(platform.id, fullAdText, `${platform.name} ad copy`)
                    }
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4A153B] hover:bg-[#341028] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    {copiedId === platform.id ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedId === platform.id ? 'Ad Copy Copied' : 'Copy Ad Copy & Link'}
                    </span>
                  </button>

                  <a
                    href={platform.submitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E5CED7] text-[#C81E68] hover:border-[#C81E68] text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Open Platform</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
