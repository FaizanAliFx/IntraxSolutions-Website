import React, { useState } from 'react';
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  ChevronDown,
  ExternalLink,
  LayoutDashboard,
  List,
  LogOut,
  Menu,
  MessageSquare,
  PlusCircle,
  Star,
  TrendingUp,
  Video,
  X,
} from 'lucide-react';
import { Logo } from '../../components/Logo';
import { ThemeAppearanceSegmented } from '../../components/ThemeAppearanceControl';
import { useAdminAuth } from '../../context/AdminAuthContext';

export const AdminLayout: React.FC = () => {
  const { isAuthenticated, isLoading, admin, logout } = useAdminAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
    caseStudies: true,
    portfolios: true,
    reviews: true,
    videoReviews: true,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#080D18] text-white flex flex-col items-center justify-center gap-4">
        <div className="w-9 h-9 border-2 border-[#086CE8]/30 border-t-[#0B8FF3] rounded-full animate-spin" />
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
          Restoring Admin Session...
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const toggleMenu = (key: string) => {
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isActive = (path: string) => location.pathname === path;

  const navContent = (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-[#25344B]">
        <Link to="/admin" onClick={() => setSidebarOpen(false)}>
          <Logo variant="dark" size="sm" />
        </Link>
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#0B8FF3] mt-3">
          Admin Control Center
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
        <Link
          to="/admin"
          onClick={() => setSidebarOpen(false)}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
            isActive('/admin')
              ? 'bg-[#086CE8] text-white shadow-lg'
              : 'text-slate-300 hover:bg-[#17243A] hover:text-white'
          }`}
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </Link>

        {/* Case Studies */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => toggleMenu('caseStudies')}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-[#17243A] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-3">
              <TrendingUp size={18} className="text-[#0B8FF3]" />
              <span>Case Studies</span>
            </span>
            <ChevronDown
              size={15}
              className={`transition-transform ${openMenus.caseStudies ? 'rotate-180' : ''}`}
            />
          </button>
          {openMenus.caseStudies && (
            <div className="mt-1 ml-4 pl-3 border-l border-[#25344B] space-y-1">
              <Link
                to="/admin/case-studies"
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  isActive('/admin/case-studies')
                    ? 'bg-[#086CE8]/20 text-[#0B8FF3] border border-[#086CE8]/40'
                    : 'text-slate-400 hover:text-white hover:bg-[#17243A]'
                }`}
              >
                <List size={14} />
                <span>All Case Studies</span>
              </Link>
              <Link
                to="/admin/case-studies/new"
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  isActive('/admin/case-studies/new')
                    ? 'bg-[#086CE8]/20 text-[#0B8FF3] border border-[#086CE8]/40'
                    : 'text-slate-400 hover:text-white hover:bg-[#17243A]'
                }`}
              >
                <PlusCircle size={14} />
                <span>Add Case Study</span>
              </Link>
            </div>
          )}
        </div>

        {/* Portfolio */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => toggleMenu('portfolios')}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-[#17243A] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-3">
              <Briefcase size={18} className="text-[#0B8FF3]" />
              <span>Portfolio</span>
            </span>
            <ChevronDown
              size={15}
              className={`transition-transform ${openMenus.portfolios ? 'rotate-180' : ''}`}
            />
          </button>
          {openMenus.portfolios && (
            <div className="mt-1 ml-4 pl-3 border-l border-[#25344B] space-y-1">
              <Link
                to="/admin/portfolios"
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  isActive('/admin/portfolios')
                    ? 'bg-[#086CE8]/20 text-[#0B8FF3] border border-[#086CE8]/40'
                    : 'text-slate-400 hover:text-white hover:bg-[#17243A]'
                }`}
              >
                <List size={14} />
                <span>All Portfolios</span>
              </Link>
              <Link
                to="/admin/portfolios/new"
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  isActive('/admin/portfolios/new')
                    ? 'bg-[#086CE8]/20 text-[#0B8FF3] border border-[#086CE8]/40'
                    : 'text-slate-400 hover:text-white hover:bg-[#17243A]'
                }`}
              >
                <PlusCircle size={14} />
                <span>Add Portfolio</span>
              </Link>
            </div>
          )}
        </div>

        {/* Text Reviews */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => toggleMenu('reviews')}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-[#17243A] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-3">
              <Star size={18} className="text-[#0B8FF3]" />
              <span>Text Reviews</span>
            </span>
            <ChevronDown
              size={15}
              className={`transition-transform ${openMenus.reviews ? 'rotate-180' : ''}`}
            />
          </button>
          {openMenus.reviews && (
            <div className="mt-1 ml-4 pl-3 border-l border-[#25344B] space-y-1">
              <Link
                to="/admin/reviews"
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  isActive('/admin/reviews')
                    ? 'bg-[#086CE8]/20 text-[#0B8FF3] border border-[#086CE8]/40'
                    : 'text-slate-400 hover:text-white hover:bg-[#17243A]'
                }`}
              >
                <List size={14} />
                <span>All Text Reviews</span>
              </Link>
              <Link
                to="/admin/reviews/new"
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  isActive('/admin/reviews/new')
                    ? 'bg-[#086CE8]/20 text-[#0B8FF3] border border-[#086CE8]/40'
                    : 'text-slate-400 hover:text-white hover:bg-[#17243A]'
                }`}
              >
                <PlusCircle size={14} />
                <span>Add Text Review</span>
              </Link>
            </div>
          )}
        </div>

        {/* Video Reviews */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => toggleMenu('videoReviews')}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-[#17243A] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-3">
              <Video size={18} className="text-[#0B8FF3]" />
              <span>Video Reviews</span>
            </span>
            <ChevronDown
              size={15}
              className={`transition-transform ${openMenus.videoReviews ? 'rotate-180' : ''}`}
            />
          </button>
          {openMenus.videoReviews && (
            <div className="mt-1 ml-4 pl-3 border-l border-[#25344B] space-y-1">
              <Link
                to="/admin/video-reviews"
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  isActive('/admin/video-reviews')
                    ? 'bg-[#086CE8]/20 text-[#0B8FF3] border border-[#086CE8]/40'
                    : 'text-slate-400 hover:text-white hover:bg-[#17243A]'
                }`}
              >
                <List size={14} />
                <span>All Video Reviews</span>
              </Link>
              <Link
                to="/admin/video-reviews/new"
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  isActive('/admin/video-reviews/new')
                    ? 'bg-[#086CE8]/20 text-[#0B8FF3] border border-[#086CE8]/40'
                    : 'text-slate-400 hover:text-white hover:bg-[#17243A]'
                }`}
              >
                <PlusCircle size={14} />
                <span>Add Video Review</span>
              </Link>
            </div>
          )}
        </div>

        <Link
          to="/admin/messages"
          onClick={() => setSidebarOpen(false)}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
            isActive('/admin/messages')
              ? 'bg-[#086CE8] text-white shadow-lg'
              : 'text-slate-300 hover:bg-[#17243A] hover:text-white'
          }`}
        >
          <MessageSquare size={18} />
          <span>Messages</span>
        </Link>
      </nav>

      <div className="p-4 border-t border-[#25344B] space-y-2.5">
        <div className="space-y-1.5 pb-1">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 px-1">
            Site Theme Appearance
          </p>
          <ThemeAppearanceSegmented compact darkSurface />
        </div>
        <div className="px-3 py-2 rounded-xl bg-[#080D18] border border-[#25344B]">
          <p className="text-xs font-bold text-white truncate">
            {admin?.name || 'Administrator'}
          </p>
          <p className="text-[11px] text-slate-400 truncate">{admin?.email}</p>
        </div>
        <Link
          to="/"
          className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-[#17243A] hover:bg-[#086CE8] text-xs font-bold text-slate-200 hover:text-white transition-colors"
        >
          <ExternalLink size={14} />
          <span>View Live Website</span>
        </Link>
        <button
          type="button"
          onClick={async () => {
            await logout();
            navigate('/admin/login', { replace: true });
          }}
          className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl border border-[#25344B] hover:border-[#E5484D] hover:bg-[#E5484D]/15 text-xs font-bold text-slate-300 hover:text-[#E5484D] transition-colors cursor-pointer"
        >
          <LogOut size={14} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#080D18] text-white flex">
      <aside className="hidden lg:flex w-72 shrink-0 flex-col bg-[#0D1524] border-r border-[#25344B] fixed inset-y-0 left-0 z-30">
        {navContent}
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-[#0D1524] border-r border-[#25344B] h-full z-10 flex flex-col">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-[#111C2E] text-slate-300 cursor-pointer"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
            {navContent}
          </aside>
        </div>
      )}

      <div className="flex-1 lg:pl-72 min-w-0 flex flex-col min-h-screen">
        <header className="lg:hidden flex items-center justify-between px-4 py-3.5 bg-[#0D1524] border-b border-[#25344B] sticky top-0 z-20">
          <Logo variant="dark" size="sm" />
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg bg-[#111C2E] border border-[#25344B] text-[#0B8FF3] cursor-pointer"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </header>
        <main className="flex-1 p-4 sm:p-8 lg:p-10 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
