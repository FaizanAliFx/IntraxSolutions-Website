import React, { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit3, Film, Maximize2, Minimize2, Plus, Save, Scan, Trash2 } from 'lucide-react';
import { AdaptiveVideoFrame, type VideoFrameFit } from '../../components/AdaptiveVideoFrame';
import { Button } from '../../components/Button';
import { SingleImageInput, SingleVideoInput } from '../../components/admin/AdminMediaInputs';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { fetchVideoReviews } from '../../lib/api';
import type { VideoReelItem } from '../../types';

export const VideoReviewManagerPage: React.FC = () => {
  const { authFetch } = useAdminAuth();
  const navigate = useNavigate();
  const isNewRoute = useLocation().pathname.endsWith('/new');

  const [videoReviews, setVideoReviews] = useState<VideoReelItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingItem, setEditingItem] = useState<VideoReelItem | null>(null);
  const [showForm, setShowForm] = useState(isNewRoute);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const [brand, setBrand] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Client Video Review');
  const [metricBadge, setMetricBadge] = useState('');
  const [duration, setDuration] = useState('0:30');
  const [summary, setSummary] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [frameFit, setFrameFit] = useState<VideoFrameFit>('adapt');
  const [saving, setSaving] = useState(false);

  const loadVideoReviews = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchVideoReviews();
      setVideoReviews(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load video reviews');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadVideoReviews();
  }, [loadVideoReviews]);

  useEffect(() => {
    if (isNewRoute) {
      setEditingItem(null);
      setBrand('');
      setTitle('');
      setCategory('Client Video Review');
      setMetricBadge('');
      setDuration('0:30');
      setSummary('');
      setVideoUrl('');
      setPosterUrl('');
      setFrameFit('adapt');
      setError('');
      setShowForm(true);
    } else if (!editingItem) {
      setShowForm(false);
    }
  }, [isNewRoute, editingItem]);

  const startEdit = (item: VideoReelItem) => {
    setEditingItem(item);
    setBrand(item.brand);
    setTitle(item.title);
    setCategory(item.category || 'Client Video Review');
    setMetricBadge(item.metricBadge || '');
    setDuration(item.duration || '0:30');
    setSummary(item.summary || '');
    setVideoUrl(item.videoUrl || '');
    setPosterUrl(item.posterUrl || '');
    setFrameFit(item.frameFit || 'adapt');
    setError('');
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!brand.trim() || !title.trim() || !videoUrl.trim()) {
      setError('Client/Brand name, video title, and a video file or URL are required.');
      return;
    }

    setSaving(true);
    const payload = {
      brand: brand.trim(),
      title: title.trim(),
      category: category.trim() || 'Client Video Review',
      metricBadge: metricBadge.trim() || 'Verified Review',
      duration: duration.trim() || '0:30',
      summary: summary.trim(),
      videoUrl: videoUrl.trim(),
      posterUrl: posterUrl.trim(),
      frameFit,
    };

    try {
      if (editingItem) {
        await authFetch(`/api/admin/video-reviews/${editingItem.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        setSuccess('Video review updated successfully.');
      } else {
        await authFetch('/api/admin/video-reviews', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setSuccess('New video review published successfully.');
      }
      setEditingItem(null);
      setShowForm(false);
      if (isNewRoute) navigate('/admin/video-reviews');
      await loadVideoReviews();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save video review');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await authFetch(`/api/admin/video-reviews/${id}`, { method: 'DELETE' });
      setDeleteId(null);
      setSuccess('Video review removed.');
      await loadVideoReviews();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete video review');
    }
  };

  if (showForm) {
    return (
      <div className="space-y-6 max-w-3xl">
        <div>
          <button
            type="button"
            onClick={() => {
              setEditingItem(null);
              setShowForm(false);
              if (isNewRoute) navigate('/admin/video-reviews');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-[#0B8FF3] mb-2 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to Video Reviews</span>
          </button>
          <h1 className="text-3xl font-display font-extrabold text-white">
            {editingItem ? `Edit Video Review · ${editingItem.brand}` : 'Add Video Review'}
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#111C2E] border border-[#25344B] rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Brand / Client Name <span className="text-[#0B8FF3]">*</span>
              </label>
              <input
                type="text"
                required
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g., Hastamuerte"
                className="w-full bg-[#080D18] border border-[#25344B] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#086CE8]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Video Title <span className="text-[#0B8FF3]">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Founder Testimonial & Scaling Story"
                className="w-full bg-[#080D18] border border-[#25344B] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#086CE8]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Category
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g., Client Video Review"
                className="w-full bg-[#080D18] border border-[#25344B] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#086CE8]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Result / Metric Badge
              </label>
              <input
                type="text"
                value={metricBadge}
                onChange={(e) => setMetricBadge(e.target.value)}
                placeholder="e.g., 6.1x Blended ROAS"
                className="w-full bg-[#080D18] border border-[#25344B] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#086CE8]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Duration
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g., 0:45"
                className="w-full bg-[#080D18] border border-[#25344B] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#086CE8]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Summary / Client Quote
            </label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Short summary of the client feedback or campaign showcase..."
              className="w-full bg-[#080D18] border border-[#25344B] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#086CE8] resize-none"
            />
          </div>

          <SingleVideoInput
            label="Video File or Direct Video URL"
            value={videoUrl}
            onChange={setVideoUrl}
            required
            helperText="Upload an MP4, WebM, or MOV file (up to 15 MB) or paste a direct video URL."
          />

          <SingleImageInput
            label="Cover Thumbnail Image (Optional)"
            value={posterUrl}
            onChange={setPosterUrl}
            required={false}
            helperText="Displayed while the video loads on the public website."
          />

          <div className="space-y-2.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
              Frame Fit / Adopt to Video &amp; Image
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                {
                  id: 'adapt' as VideoFrameFit,
                  label: 'Adapt to Image / Video',
                  desc: 'Adjusts frame height & ratio automatically to fit without cropping',
                  icon: Scan,
                },
                {
                  id: 'contain' as VideoFrameFit,
                  label: 'Fit Full Video',
                  desc: 'Fits full video inside a uniform card frame',
                  icon: Minimize2,
                },
                {
                  id: 'cover' as VideoFrameFit,
                  label: 'Fill Frame',
                  desc: 'Fills uniform card frame edge-to-edge',
                  icon: Maximize2,
                },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = frameFit === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFrameFit(opt.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#086CE8]/20 border-[#086CE8] text-white'
                        : 'bg-[#080D18] border-[#25344B] text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold text-xs mb-1">
                      <Icon size={14} className={active ? 'text-[#0B8FF3]' : 'text-slate-400'} />
                      <span>{opt.label}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-[#E5484D]/10 border border-[#E5484D]/40 text-[#E5484D] text-xs font-semibold">
              {error}
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <Button type="submit" variant="primary" disabled={saving}>
              <Save size={16} className="mr-2" />
              <span>
                {saving
                  ? 'Saving...'
                  : editingItem
                    ? 'Update Video Review'
                    : 'Publish Video Review'}
              </span>
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setEditingItem(null);
                setShowForm(false);
                if (isNewRoute) navigate('/admin/video-reviews');
              }}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#0B8FF3]">
            Video Testimonials &amp; Showreels
          </span>
          <h1 className="text-3xl font-display font-extrabold text-white mt-1">
            All Video Reviews ({videoReviews.length})
          </h1>
        </div>
        <Link to="/admin/video-reviews/new">
          <Button variant="primary" size="md">
            <Plus size={16} className="mr-2" />
            <span>Add Video Review</span>
          </Button>
        </Link>
      </div>

      {success && (
        <div className="p-3.5 rounded-xl bg-[#16A36A]/15 border border-[#16A36A]/40 text-[#16A36A] text-sm font-semibold">
          {success}
        </div>
      )}
      {error && (
        <div className="p-3.5 rounded-xl bg-[#E5484D]/10 border border-[#E5484D]/40 text-[#E5484D] text-sm font-semibold">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-16 text-center text-slate-400">Loading video reviews...</div>
      ) : videoReviews.length === 0 ? (
        <div className="bg-[#111C2E] border border-[#25344B] rounded-2xl p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-[#17243A] text-[#0B8FF3] flex items-center justify-center mx-auto">
            <Film size={22} />
          </div>
          <p className="text-slate-300 font-semibold">No video reviews added yet.</p>
          <Link to="/admin/video-reviews/new" className="inline-block">
            <Button variant="primary" size="sm">
              Add First Video Review
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videoReviews.map((item) => (
            <div
              key={item.id}
              className="bg-[#111C2E] border border-[#25344B] hover:border-[#086CE8] rounded-2xl p-5 flex flex-col justify-between transition-all"
            >
              <div>
                <AdaptiveVideoFrame
                  videoUrl={item.videoUrl}
                  posterUrl={item.posterUrl}
                  frameFit={item.frameFit || 'adapt'}
                  fixedHeightClass="h-44"
                  maxAdaptHeightClass="max-h-[280px]"
                  controls
                  muted
                  loop
                  className="border border-[#25344B] mb-4"
                >
                  {item.metricBadge && (
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-[#086CE8] text-white text-[11px] font-bold pointer-events-none">
                      {item.metricBadge}
                    </span>
                  )}
                  {item.duration && (
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-[#080D18]/85 text-white text-[11px] font-bold tabular-nums pointer-events-none">
                      {item.duration}
                    </span>
                  )}
                </AdaptiveVideoFrame>

                <div className="flex items-center justify-between gap-2 mb-1">
                  <h2 className="font-display font-bold text-white text-lg truncate">
                    {item.brand}
                  </h2>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B8FF3] shrink-0">
                    {item.category}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-200 mb-1.5">{item.title}</p>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-4">
                  {item.summary}
                </p>
              </div>

              {deleteId === item.id ? (
                <div className="p-3 rounded-xl bg-[#080D18] border border-[#E5484D]/50 flex items-center justify-between gap-2">
                  <span className="text-xs text-[#E5484D] font-bold">Delete video?</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="px-2.5 py-1 rounded-lg bg-[#E5484D] text-white text-xs font-bold cursor-pointer"
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteId(null)}
                      className="px-2.5 py-1 rounded-lg bg-[#17243A] text-slate-300 text-xs font-bold cursor-pointer"
                    >
                      No
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2 pt-3 border-t border-[#25344B]">
                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    className="flex-1 py-2 px-3 rounded-xl bg-[#17243A] hover:bg-[#086CE8] text-xs font-bold text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Edit3 size={13} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteId(item.id)}
                    className="py-2 px-3 rounded-xl bg-[#17243A] hover:bg-[#E5484D] text-xs font-bold text-slate-300 hover:text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Trash2 size={13} />
                    <span>Delete</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
