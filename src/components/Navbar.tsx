import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, ShoppingBag, X } from 'lucide-react';
import { DEPARTMENTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function Navbar() {
  const { totalBagUnits, compareIds, setBagDrawerOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [deptDropdownOpen, setDeptDropdownOpen] = useState(false);
  const hoverOpenedAtRef = useRef<number>(0);
  const location = useLocation();

  useEffect(() => {
    setDeptDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isDepartmentRoute = DEPARTMENTS.some((d) => location.pathname === d.route);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 pb-0.5 border-b-2 ${
      isActive
        ? 'text-[#C81E68] border-[#C81E68]'
        : 'text-[#442C37] border-transparent hover:text-[#C81E68] hover:border-[#F0C2D5]'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#FFFDFB]/95 backdrop-blur-md border-b border-[#EFE0E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 lg:gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="font-display text-lg sm:text-2xl font-bold tracking-tight text-[#4A153B] hover:text-[#C81E68] transition-colors whitespace-nowrap shrink-0"
        >
          Nonnies Collection
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          <div
            className="relative"
            onMouseEnter={() => {
              if (!deptDropdownOpen) {
                hoverOpenedAtRef.current = Date.now();
              }
              setDeptDropdownOpen(true);
            }}
            onMouseLeave={() => setDeptDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => {
                // If hover just opened the menu right before this click, keep it open
                if (deptDropdownOpen && Date.now() - hoverOpenedAtRef.current < 400) {
                  hoverOpenedAtRef.current = 0;
                  return;
                }
                setDeptDropdownOpen((prev) => !prev);
              }}
              aria-expanded={deptDropdownOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 pb-0.5 border-b-2 ${
                isDepartmentRoute
                  ? 'text-[#C81E68] border-[#C81E68]'
                  : 'text-[#442C37] border-transparent hover:text-[#C81E68]'
              }`}
            >
              Departments
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {deptDropdownOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full pt-3 w-72 z-50"
              >
                <div className="bg-white border border-[#EFE0E5] rounded-xl shadow-lg p-2">
                  <Link
                    to="/shop"
                    role="menuitem"
                    onClick={() => setDeptDropdownOpen(false)}
                    className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#C81E68] hover:bg-[#FDF4F6] transition-colors"
                  >
                    Browse All Products
                  </Link>
                  <div className="my-1 border-t border-[#EFE0E5]" />
                  {DEPARTMENTS.map((dept) => (
                    <Link
                      key={dept.slug}
                      to={dept.route}
                      role="menuitem"
                      onClick={() => setDeptDropdownOpen(false)}
                      className="block px-3 py-2 rounded-lg text-sm text-[#23141C] hover:bg-[#FDF4F6] hover:text-[#C81E68] transition-colors"
                    >
                      <span className="font-medium block">{dept.name}</span>
                      <span className="text-xs text-[#664D59] line-clamp-1">{dept.tagline}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/shop" className={navLinkClass}>
            Shop All
          </NavLink>

          <NavLink to="/compare" className={navLinkClass}>
            Compare{compareIds.length > 0 ? ` (${compareIds.length})` : ''}
          </NavLink>

          <NavLink to="/locate-us" className={navLinkClass}>
            Locate Us
          </NavLink>

          <NavLink to="/promote" className={navLinkClass}>
            Promote
          </NavLink>
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setBagDrawerOpen(true)}
            aria-label={`Open Beauty Bag with ${totalBagUnits} items`}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg bg-[#C81E68] hover:bg-[#A01451] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Beauty Bag</span>
            <span className="sm:hidden">Bag</span>
            <span className="tabular-nums font-bold">({totalBagUnits})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#EFE0E5] text-[#4A153B] hover:bg-[#FDF4F6] shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#FFFDFB] border-t border-[#EFE0E5] px-4 py-5 space-y-5 max-h-[80vh] overflow-y-auto"
        >
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#23141C] hover:bg-[#FDF4F6]"
            >
              Home
            </Link>
            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#23141C] hover:bg-[#FDF4F6]"
            >
              Shop All
            </Link>
            <Link
              to="/compare"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#23141C] hover:bg-[#FDF4F6]"
            >
              Compare ({compareIds.length})
            </Link>
            <Link
              to="/beauty-advisor"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#C81E68] hover:bg-[#FDF4F6]"
            >
              Beauty Advisor
            </Link>
            <Link
              to="/locate-us"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#23141C] hover:bg-[#FDF4F6]"
            >
              Locate Us (Nigeria)
            </Link>
            <Link
              to="/promote"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#23141C] hover:bg-[#FDF4F6]"
            >
              Broadcast & Ads
            </Link>
            <Link
              to="/delivery-coming-soon"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#23141C] hover:bg-[#FDF4F6]"
            >
              Delivery Waitlist
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#23141C] hover:bg-[#FDF4F6]"
            >
              Our Story & Gallery
            </Link>
          </div>

          <div className="pt-3 border-t border-[#EFE0E5]">
            <p className="text-xs font-semibold text-[#664D59] px-3 mb-2">Shop by Department</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {DEPARTMENTS.map((dept) => (
                <Link
                  key={dept.slug}
                  to={dept.route}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm text-[#23141C] hover:bg-[#FDF4F6] hover:text-[#C81E68]"
                >
                  {dept.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
