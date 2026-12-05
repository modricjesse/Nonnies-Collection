import { Link } from 'react-router-dom';
import { Clock, MapPin } from 'lucide-react';
import { DEPARTMENTS, STORE_INFO } from '../data/catalog';

export function Footer() {
  return (
    <footer className="bg-[#341028] text-[#FCEEF4] mt-20 pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Column 1: Brand & Address */}
          <div className="space-y-4">
            <Link to="/" className="font-display text-2xl font-bold text-white inline-block">
              Nonnies Collection
            </Link>
            <p className="text-sm text-[#E9C9D7] leading-relaxed">
              Your colorful Nigerian destination for genuine skincare, wigs, braiding attachments,
              perfumes, makeup, and everyday care essentials.
            </p>
            <div className="space-y-2 pt-1 text-sm text-[#F7DCE8]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-[#F69DC1] shrink-0" aria-hidden="true" />
                <span>{STORE_INFO.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 mt-0.5 text-[#F69DC1] shrink-0" aria-hidden="true" />
                <span>{STORE_INFO.hours}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Beauty Departments (6 pages) */}
          <div>
            <h2 className="font-display text-base font-semibold text-white mb-4">
              Beauty Departments
            </h2>
            <ul className="space-y-2.5 text-sm text-[#E9C9D7]">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.slug}>
                  <Link
                    to={dept.route}
                    className="hover:text-white transition-colors"
                  >
                    {dept.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Shopping Tools & Services */}
          <div>
            <h2 className="font-display text-base font-semibold text-white mb-4">
              Shop & Discover
            </h2>
            <ul className="space-y-2.5 text-sm text-[#E9C9D7]">
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  All Products Catalog
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-white transition-colors">
                  Product Comparison Studio
                </Link>
              </li>
              <li>
                <Link to="/beauty-advisor" className="hover:text-white transition-colors">
                  Nonnie’s AI Beauty Advisor
                </Link>
              </li>
              <li>
                <Link to="/delivery-coming-soon" className="hover:text-white transition-colors">
                  Nationwide Delivery (Coming Soon)
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Our Story & Shop Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Visit & Spread the Word */}
          <div>
            <h2 className="font-display text-base font-semibold text-white mb-4">
              Nigeria Reach & Promotion
            </h2>
            <ul className="space-y-2.5 text-sm text-[#E9C9D7]">
              <li>
                <Link to="/locate-us" className="hover:text-white transition-colors">
                  Nigeria Store Map & Directions
                </Link>
              </li>
              <li>
                <Link to="/promote" className="hover:text-white transition-colors">
                  Broadcast & Ads Syndication Hub
                </Link>
              </li>
            </ul>
            <p className="mt-5 text-xs text-[#D7B2C3] leading-relaxed">
              Serving beauty lovers across South-South, South-East, South-West, North-Central,
              North-West, and North-East Nigeria.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#D7B2C3]">
          <p>© {new Date().getFullYear()} Nonnies Collection · New Haven, Enugu, Enugu State, Nigeria.</p>
          <p>Online price tags & nationwide checkout coming soon · No login needed to browse.</p>
        </div>
      </div>
    </footer>
  );
}
