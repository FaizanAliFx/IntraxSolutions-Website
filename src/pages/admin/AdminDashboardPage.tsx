import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Calendar,
  Mail,
  MessageSquare,
  Plus,
  Star,
  TrendingUp,
  Video,
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import type { AdminStats } from '../../types';

export const AdminDashboardPage: React.FC = () => {
  const { authFetch } = useAdminAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    authFetch<AdminStats>('/api/admin/stats')
      .then((data) => {
        if (active) setStats(data);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Failed to load dashboard');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [authFetch]);

  const cards = [
    {
      label: 'Case Studies',
      value: stats?.totalCaseStudies ?? 0,
      icon: TrendingUp,
      to: '/admin/case-studies',
      addTo: '/admin/case-studies/new',
    },
    {
      label: 'Text Reviews',
      value: stats?.totalReviews ?? 0,
      icon: Star,
      to: '/admin/reviews',
      addTo: '/admin/reviews/new',
    },
    {
      label: 'Video Reviews',
      value: stats?.totalVideoReviews ?? 0,
      icon: Video,
      to: '/admin/video-reviews',
      addTo: '/admin/video-reviews/new',
    },
    {
      label: 'Portfolios',
      value: stats?.totalPortfolios ?? 0,
      icon: Briefcase,
      to: '/admin/portfolios',
      addTo: '/admin/portfolios/new',
    },
    {
      label: 'Messages',
      value: stats?.totalMessages ?? 0,
      icon: MessageSquare,
      to: '/admin/messages',
      addTo: null,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#0B8FF3]">
            Overview
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white mt-1">
            Admin Dashboard
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage Intrax Solutions case studies, text reviews, video reviews, portfolios, and
            client inquiries.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/admin/case-studies/new"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#086CE8] hover:bg-[#0B8FF3] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Plus size={15} />
            <span>Case Study</span>
          </Link>
          <Link
            to="/admin/reviews/new"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#111C2E] hover:bg-[#17243A] border border-[#25344B] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Plus size={15} />
            <span>Text Review</span>
          </Link>
          <Link
            to="/admin/video-reviews/new"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#111C2E] hover:bg-[#17243A] border border-[#25344B] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Plus size={15} />
            <span>Video Review</span>
          </Link>
          <Link
            to="/admin/portfolios/new"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#111C2E] hover:bg-[#17243A] border border-[#25344B] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Plus size={15} />
            <span>Portfolio</span>
          </Link>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-[#E5484D]/10 border border-[#E5484D]/40 text-[#E5484D] text-sm font-semibold">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-[#111C2E] border border-[#25344B] hover:border-[#086CE8] rounded-2xl p-6 transition-all flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#17243A] border border-[#25344B] flex items-center justify-center text-[#0B8FF3]">
                  <Icon size={21} />
                </div>
                {card.addTo && (
                  <Link
                    to={card.addTo}
                    className="text-xs font-bold text-[#0B8FF3] hover:underline inline-flex items-center gap-1"
                  >
                    <Plus size={13} />
                    <span>Add</span>
                  </Link>
                )}
              </div>

              <div>
                <div className="text-3xl sm:text-4xl font-display font-extrabold text-white tabular-nums">
                  {loading ? '—' : card.value}
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1">
                  {card.label}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#25344B]">
                <Link
                  to={card.to}
                  className="text-xs font-bold text-[#0B8FF3] hover:text-white inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Manage Section</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-[#111C2E] border border-[#25344B] rounded-2xl p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-[#25344B]">
          <div>
            <h2 className="text-xl font-display font-bold text-white">Recent Contact Inquiries</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Latest submissions saved to the database &amp; Excel log
            </p>
          </div>
          <Link
            to="/admin/messages"
            className="text-xs font-bold uppercase tracking-wider text-[#0B8FF3] hover:underline inline-flex items-center gap-1"
          >
            <span>All Messages</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="py-10 text-center text-sm text-slate-400">
            Loading recent inquiries...
          </div>
        ) : !stats?.recentMessages || stats.recentMessages.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-400">
            No contact inquiries received yet.
          </div>
        ) : (
          <div className="space-y-3">
            {stats.recentMessages.map((msg) => (
              <div
                key={msg.id}
                className="p-4 rounded-xl bg-[#0D1524] border border-[#25344B] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display font-bold text-white text-sm">
                      {msg.fullName}
                    </span>
                    <span className="text-xs text-[#0B8FF3] font-semibold">· {msg.subject}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-1">
                    <span className="inline-flex items-center gap-1">
                      <Mail size={12} />
                      {msg.email}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={12} />
                      {new Date(msg.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-2 line-clamp-1">{msg.message}</p>
                </div>
                <Link
                  to="/admin/messages"
                  className="shrink-0 px-3 py-1.5 rounded-lg bg-[#17243A] hover:bg-[#086CE8] text-xs font-bold text-white transition-colors w-fit"
                >
                  Inspect
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
