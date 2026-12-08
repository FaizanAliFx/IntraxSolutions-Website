import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, LogIn, Menu, ShieldCheck, X } from 'lucide-react';
import { Logo } from './Logo';
import { Button } from './Button';
import { ThemeAppearancePopover, ThemeAppearanceSegmented } from './ThemeAppearanceControl';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useTheme } from '../context/ThemeContext';
import { fetchPortfolios } from '../lib/api';
import { FALLBACK_BRANDS } from '../data/siteData';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expandedDropdown, setExpandedDropdown] = useState<string | null>(null);
  const [brands, setBrands] = useState(FALLBACK_BRANDS);
  const location = useLocation();
  const { isAuthenticated } = useAdminAuth();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let active = true;
    fetchPortfolios()
      .then((data) => {
        if (active && data.length > 0) {
          setBrands(data.map((p) => ({ name: p.name, slug: p.slug })));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setExpandedDropdown(null);
  }, [location]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const navItems = [
    { name: 'Home', path: '/' },
    {
      name: 'Services',
      path: '/services',
      dropdown: [
        { name: 'All Services', path: '/services' },
        { name: 'Paid Social Agency', path: '/services/paid-social' },
        { name: 'Shopify CRO & WordPress', path: '/services/shopify-cro-wordpress' },
        { name: 'AI UGC Ads', path: '/services/ai-ugc-ads' },
        { name: 'E-Commerce Scaling', path: '/services/ecommerce' },
        { name: 'Performance Ads', path: '/services/performance' },
      ],
    },
    {
      name: 'Portfolio',
      path: '/portfolio',
      dropdown: [
        { name: 'Case Studies', path: '/case-studies' },
        {
          name: 'Performance Marketing',
          path: '/portfolio',
          subDropdown: brands.map((b) => ({
            name: b.name,
            path: `/portfolio/${b.slug}`,
          })),
        },
      ],
    },
    { name: 'Contact', path: '/contact' },
    {
      name: 'About Us',
      path: '/about',
      dropdown: [
        { name: 'Our Vision', path: '/about/our-vision' },
        { name: 'Our Domain', path: '/about/our-domain' },
        { name: 'Our Story', path: '/about/our-story' },
        { name: 'Meet the Visionary', path: '/visionary' },
        { name: 'Why Only Intrax', path: '/about/why-intrax' },
      ],
    },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`) ||
      (path === '/portfolio' && location.pathname.startsWith('/case-studies'))
    );
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isDark
          ? scrolled
            ? 'bg-[#0B1220]/92 backdrop-blur-xl saturate-150 shadow-[0_8px_28px_rgba(0,0,0,0.45)] py-2'
            : 'bg-[#0B1220]/82 backdrop-blur-lg saturate-150 shadow-[0_2px_12px_rgba(0,0,0,0.25)] py-2.5'
          : scrolled
            ? 'bg-white/90 backdrop-blur-xl saturate-150 shadow-[0_8px_28px_rgba(15,23,42,0.07)] py-2'
            : 'bg-white/80 backdrop-blur-lg saturate-150 shadow-[0_2px_12px_rgba(15,23,42,0.03)] py-2.5'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex justify-between items-center gap-4">
          <Link
            to="/"
            className="shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#086CE8] rounded-lg"
          >
            <Logo variant={isDark ? 'dark' : 'light'} size="md" />
          </Link>

          <div className="hidden lg:flex items-center space-x-6 xl:space-x-7 ml-auto">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <div key={item.name} className="relative group">
                  {item.dropdown ? (
                    <>
                      <Link
                        to={item.path}
                        className={`flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider whitespace-nowrap transition-colors duration-200 relative py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#086CE8] rounded ${
                          active ? 'text-[#086CE8]' : 'text-[#0F172A] hover:text-[#086CE8]'
                        }`}
                      >
                        <span>{item.name}</span>
                        <ChevronDown
                          size={14}
                          className="group-hover:rotate-180 transition-transform duration-300"
                        />
                        <span
                          className={`absolute -bottom-0.5 left-0 h-0.5 bg-[#086CE8] transition-all duration-300 ${
                            active ? 'w-full' : 'w-0 group-hover:w-full'
                          }`}
                        />
                      </Link>
                      <div className="absolute top-full right-0 pt-2.5 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 group-focus-within:translate-y-0 z-50">
                        <div className="bg-white/95 backdrop-blur-xl saturate-150 rounded-xl shadow-[0_20px_50px_rgba(15,23,42,0.13)] py-2">
                          {item.dropdown.map((sub) => (
                            <div key={sub.name} className="relative group/sub">
                              <Link
                                to={sub.path}
                                className="flex items-center justify-between px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#F0F6FF]/80 hover:text-[#086CE8] transition-colors"
                              >
                                <span>{sub.name}</span>
                                {'subDropdown' in sub && sub.subDropdown && <ChevronRight size={14} />}
                              </Link>
                              {'subDropdown' in sub && sub.subDropdown && (
                                <div className="absolute right-full top-0 w-64 opacity-0 group-hover/sub:opacity-100 group-focus-within/sub:opacity-100 transition-all duration-200 z-[100] pointer-events-none group-hover/sub:pointer-events-auto group-focus-within/sub:pointer-events-auto">
                                  <div className="pr-2">
                                    <div className="bg-white/95 backdrop-blur-xl saturate-150 rounded-xl shadow-[0_20px_50px_rgba(15,23,42,0.13)] py-2 max-h-[75vh] overflow-y-auto custom-scrollbar">
                                      <div className="px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#086CE8] mb-1">
                                        Client Portfolio
                                      </div>
                                      {sub.subDropdown.map((brand) => (
                                        <Link
                                          key={brand.path}
                                          to={brand.path}
                                          className="block px-5 py-2 text-xs font-semibold text-slate-600 hover:bg-[#F0F6FF] hover:text-[#086CE8] transition-colors"
                                        >
                                          {brand.name}
                                        </Link>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      className={`text-xs font-extrabold uppercase tracking-wider whitespace-nowrap transition-colors duration-200 relative py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#086CE8] rounded ${
                        active ? 'text-[#086CE8]' : 'text-[#0F172A] hover:text-[#086CE8]'
                      }`}
                    >
                      <span>{item.name}</span>
                      <span
                        className={`absolute -bottom-0.5 left-0 h-0.5 bg-[#086CE8] transition-all duration-300 ${
                          active ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </Link>
                  )}
                </div>
              );
            })}

            <ThemeAppearancePopover />

            <Link to={isAuthenticated ? '/admin' : '/login'} className="shrink-0 pl-1">
              <Button size="sm" variant="black" className="rounded-full px-5 gap-1.5">
                {isAuthenticated ? <ShieldCheck size={15} /> : <LogIn size={15} />}
                <span>{isAuthenticated ? 'Admin Panel' : 'Login'}</span>
              </Button>
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <ThemeAppearancePopover />
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl bg-[#F8FAFC] text-[#0F172A] hover:bg-[#F0F6FF] transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X size={22} className="text-[#086CE8]" />
              ) : (
                <Menu size={22} className="text-[#086CE8]" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl saturate-150 shadow-2xl transition-all duration-300 origin-top overflow-hidden ${
          mobileOpen ? 'max-h-[82vh] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 py-4 space-y-1.5 max-h-[80vh] overflow-y-auto custom-scrollbar">
          {navItems.map((item) => (
            <div key={item.name}>
              {item.dropdown ? (
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedDropdown(expandedDropdown === item.name ? null : item.name)
                    }
                    className="flex items-center justify-between w-full min-h-[42px] px-4 py-2.5 rounded-xl text-base font-semibold text-[#0F172A] hover:text-[#086CE8] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    <span>{item.name}</span>
                    <ChevronDown
                      size={18}
                      className={`transform transition-transform ${
                        expandedDropdown === item.name ? 'rotate-180 text-[#086CE8]' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`pl-4 space-y-1 overflow-hidden transition-all duration-300 ${
                      expandedDropdown === item.name
                        ? 'max-h-[900px] opacity-100 mt-1 mb-2'
                        : 'max-h-0 opacity-0'
                    }`}
                  >
                    {item.dropdown.map((sub) => (
                      <div key={sub.name}>
                        <Link
                          to={sub.path}
                          className="flex items-center min-h-[38px] px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#086CE8] hover:bg-[#F8FAFC]"
                        >
                          {sub.name}
                        </Link>
                        {'subDropdown' in sub && sub.subDropdown && (
                          <div className="pl-3 mt-1 space-y-1 ml-4">
                            {sub.subDropdown.map((brand) => (
                              <Link
                                key={brand.path}
                                to={brand.path}
                                className="flex items-center min-h-[36px] px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-[#086CE8] rounded-lg transition-colors"
                              >
                                {brand.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  to={item.path}
                  className="flex items-center min-h-[42px] px-4 py-2.5 rounded-xl text-base font-semibold text-[#0F172A] hover:text-[#086CE8] hover:bg-[#F8FAFC] transition-colors"
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
          <div className="pt-3 px-2 space-y-3">
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#086CE8] px-1">
                Theme and colors
              </p>
              <ThemeAppearanceSegmented compact />
            </div>
            <Link to={isAuthenticated ? '/admin' : '/login'} className="block w-full">
              <Button fullWidth variant="black" className="rounded-full gap-2">
                {isAuthenticated ? <ShieldCheck size={16} /> : <LogIn size={16} />}
                <span>{isAuthenticated ? 'Open Admin Panel' : 'Admin Login'}</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
