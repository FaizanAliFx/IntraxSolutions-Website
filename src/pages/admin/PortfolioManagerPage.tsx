import React, { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit3, Images, Plus, Save, Trash2, X } from 'lucide-react';
import { Button } from '../../components/Button';
import { PortfolioCarousel } from '../../components/Modals';
import { MultiImageInput } from '../../components/admin/AdminMediaInputs';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { fetchPortfolios } from '../../lib/api';
import type { PortfolioItem, PortfolioStat } from '../../types';

export const PortfolioManagerPage: React.FC = () => {
  const { authFetch } = useAdminAuth();
  const navigate = useNavigate();
  const isNewRoute = useLocation().pathname.endsWith('/new');

  const [portfolios, setPortfolios] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingPortfolio, setEditingPortfolio] = useState<PortfolioItem | null>(null);
  const [showForm, setShowForm] = useState(isNewRoute);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [stats, setStats] = useState<PortfolioStat[]>([
    { value: '', label: 'Increase In Revenue' },
    { value: '', label: 'ROAS' },
  ]);
  const [images, setImages] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const loadPortfolios = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchPortfolios();
      setPortfolios(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load portfolios');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPortfolios();
  }, [loadPortfolios]);

  const resetForCreate = useCallback(() => {
    setEditingPortfolio(null);
    setName('');
    setDescription('');
    setStats([
      { value: '', label: 'Increase In Revenue' },
      { value: '', label: 'ROAS' },
    ]);
    setImages([]);
    setError('');
  }, []);

  useEffect(() => {
    if (isNewRoute) {
      resetForCreate();
      setShowForm(true);
    } else if (!editingPortfolio) {
      setShowForm(false);
    }
  }, [isNewRoute, editingPortfolio, resetForCreate]);

  const startEdit = (pf: PortfolioItem) => {
    setEditingPortfolio(pf);
    setName(pf.name);
    setDescription(pf.description || '');
    setStats(
      pf.stats && pf.stats.length > 0 ? pf.stats : [{ value: '', label: 'Increase In Revenue' }]
    );
    setImages(pf.images || []);
    setError('');
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name.trim()) {
      setError('Brand name is required.');
      return;
    }
    if (images.length === 0) {
      setError('Please add at least one portfolio image.');
      return;
    }

    setSaving(true);
    const payload = {
      name: name.trim(),
      description: description.trim(),
      stats: stats.filter((s) => s.value.trim() && s.label.trim()),
      images,
    };

    try {
      if (editingPortfolio) {
        await authFetch(`/api/admin/portfolios/${editingPortfolio.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        setSuccess('Portfolio updated successfully.');
      } else {
        await authFetch('/api/admin/portfolios', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setSuccess('New portfolio added successfully.');
      }
      setEditingPortfolio(null);
      setShowForm(false);
      if (isNewRoute) navigate('/admin/portfolios');
      await loadPortfolios();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save portfolio');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await authFetch(`/api/admin/portfolios/${id}`, { method: 'DELETE' });
      setDeleteId(null);
      setSuccess('Portfolio deleted.');
      await loadPortfolios();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete portfolio');
    }
  };

  if (showForm) {
    return (
      <div className="space-y-6 max-w-3xl">
        <div>
          <button
            type="button"
            onClick={() => {
              setEditingPortfolio(null);
              setShowForm(false);
              if (isNewRoute) navigate('/admin/portfolios');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-[#0B8FF3] mb-2 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to Portfolios</span>
          </button>
          <h1 className="text-3xl font-display font-extrabold text-white">
            {editingPortfolio ? `Edit ${editingPortfolio.name}` : 'Add Portfolio'}
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#111C2E] border border-[#25344B] rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Brand Name <span className="text-[#0B8FF3]">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Hastamuerte"
                className="w-full bg-[#080D18] border border-[#25344B] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#086CE8]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Industry / Niche Description
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., Urban streetwear fashion store"
                className="w-full bg-[#080D18] border border-[#25344B] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#086CE8]"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Growth Stats Cards (Value + Label)
              </label>
              <button
                type="button"
                onClick={() => setStats([...stats, { value: '', label: '' }])}
                className="text-xs font-bold text-[#0B8FF3] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus size={13} />
                <span>Add Stat</span>
              </button>
            </div>
            <div className="space-y-2.5">
              {stats.map((st, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                  <input
                    type="text"
                    value={st.value}
                    onChange={(e) => {
                      const next = [...stats];
                      next[idx] = { ...next[idx], value: e.target.value };
                      setStats(next);
                    }}
                    placeholder="Value (e.g., 65% or 5.8x)"
                    className="sm:col-span-5 bg-[#080D18] border border-[#25344B] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#086CE8]"
                  />
                  <input
                    type="text"
                    value={st.label}
                    onChange={(e) => {
                      const next = [...stats];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setStats(next);
                    }}
                    placeholder="Label (e.g., Increase In Revenue)"
                    className="sm:col-span-6 bg-[#080D18] border border-[#25344B] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#086CE8]"
                  />
                  <button
                    type="button"
                    onClick={() => setStats(stats.filter((_, i) => i !== idx))}
                    className="sm:col-span-1 p-2 rounded-lg text-slate-400 hover:text-[#E5484D] hover:bg-[#080D18] flex items-center justify-center cursor-pointer"
                    aria-label="Remove stat"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <MultiImageInput
            label="Portfolio Showcase Images (Multiple Images Supported)"
            images={images}
            onChange={setImages}
          />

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
                  : editingPortfolio
                    ? 'Update Portfolio'
                    : 'Publish Portfolio'}
              </span>
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setEditingPortfolio(null);
                setShowForm(false);
                if (isNewRoute) navigate('/admin/portfolios');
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
            Brand Showcases
          </span>
          <h1 className="text-3xl font-display font-extrabold text-white mt-1">
            All Portfolios ({portfolios.length})
          </h1>
        </div>
        <Link to="/admin/portfolios/new">
          <Button variant="primary" size="md">
            <Plus size={16} className="mr-2" />
            <span>Add Portfolio</span>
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
        <div className="py-16 text-center text-slate-400">Loading portfolios...</div>
      ) : (
        <div className="space-y-5">
          {portfolios.map((pf) => (
            <div
              key={pf.id}
              className="bg-[#111C2E] border border-[#25344B] hover:border-[#086CE8] rounded-2xl p-6 flex flex-col lg:flex-row gap-6 items-center transition-all"
            >
              <div className="w-full lg:w-1/2 space-y-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-display font-bold text-white uppercase">
                      {pf.name}
                    </h2>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#17243A] border border-[#25344B] text-[11px] font-bold text-[#0B8FF3]">
                      <Images size={12} />
                      <span>{pf.images.length} images</span>
                    </span>
                  </div>
                  {pf.description && (
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">
                      {pf.description}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {pf.stats.map((st, idx) => (
                    <div
                      key={idx}
                      className="bg-[#080D18] border border-[#25344B] rounded-xl p-3.5"
                    >
                      <div className="text-xl font-display font-extrabold text-[#0B8FF3]">
                        {st.value}
                      </div>
                      <div className="text-[11px] font-bold uppercase text-slate-400 mt-0.5">
                        {st.label}
                      </div>
                    </div>
                  ))}
                </div>

                {deleteId === pf.id ? (
                  <div className="p-3 rounded-xl bg-[#080D18] border border-[#E5484D]/50 flex items-center justify-between gap-2">
                    <span className="text-xs text-[#E5484D] font-bold">
                      Delete {pf.name} permanently?
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleDelete(pf.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#E5484D] text-white text-xs font-bold cursor-pointer"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteId(null)}
                        className="px-3 py-1.5 rounded-lg bg-[#17243A] text-slate-300 text-xs font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => startEdit(pf)}
                      className="px-4 py-2 rounded-xl bg-[#17243A] hover:bg-[#086CE8] text-xs font-bold text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Edit3 size={13} />
                      <span>Edit Portfolio</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteId(pf.id)}
                      className="px-4 py-2 rounded-xl bg-[#17243A] hover:bg-[#E5484D] text-xs font-bold text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Trash2 size={13} />
                      <span>Delete</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="w-full lg:w-1/2">
                <PortfolioCarousel
                  images={pf.images}
                  name={pf.name}
                  height="h-[220px] sm:h-[260px]"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
