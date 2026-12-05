import { Link } from 'react-router-dom';
import { Scale, Sparkles } from 'lucide-react';
import { DEPARTMENTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { BeautyAdvisorChat } from '../components/BeautyAdvisorChat';

export function BeautyAdvisorPage() {
  const { askAdvisor, setAdvisorOpen } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Guidance Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-[#C81E68]">Personal Beauty Concierge</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#23141C] leading-tight">
              Not Sure Which Product to Pick? Ask Nonnie’s Beauty Advisor.
            </h1>
            <p className="text-sm sm:text-base text-[#5A424E] leading-relaxed">
              Our smart shopping assistant knows every skincare wash, braiding attachment, relaxer,
              lipstick, perfume, and sanitary pad on our shelves in New Haven, Enugu, Enugu State. Describe
              your skin type, hair texture, or occasion—or ask it to settle a 2-to-3 product debate!
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#FDF4F6] border border-[#EFE0E5] space-y-3">
            <h2 className="font-display text-lg font-bold text-[#4A153B] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C81E68]" aria-hidden="true" />
              <span>How to Get the Best Recommendation</span>
            </h2>
            <ul className="space-y-2 text-sm text-[#4F3743] list-disc pl-5">
              <li>Name 2 or 3 products you are torn between (e.g., Mega Growth vs ORS).</li>
              <li>Mention your skin or hair concern (sensitive skin, Harmattan dryness, knotless braids).</li>
              <li>Click any recommended item below the reply to add it straight to your Beauty Bag.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold text-[#23141C]">
              Quick Department Questions
            </h2>
            <div className="space-y-2">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept.slug}
                  type="button"
                  onClick={() => {
                    askAdvisor(dept.advisorPrompt);
                    setAdvisorOpen(false);
                  }}
                  className="w-full text-left p-3.5 rounded-xl bg-white border border-[#EFE0E5] hover:border-[#C81E68] transition-colors"
                >
                  <p className="text-xs font-semibold" style={{ color: dept.accentHex }}>
                    {dept.name}
                  </p>
                  <p className="text-sm text-[#23141C] mt-0.5">{dept.advisorPrompt}</p>
                </button>
              ))}
            </div>
          </div>

          <Link
            to="/compare"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#4A153B] text-white text-sm font-semibold hover:bg-[#341028] transition-colors"
          >
            <Scale className="w-4 h-4" aria-hidden="true" />
            <span>Open Visual Side-by-Side Compare Tool</span>
          </Link>
        </div>

        {/* Right Full Chat Interface */}
        <div className="lg:col-span-7">
          <BeautyAdvisorChat mode="page" />
        </div>
      </div>
    </div>
  );
}
