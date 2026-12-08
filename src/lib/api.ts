import type {
  AdminStats,
  AdminUser,
  CaseStudy,
  ContactMessage,
  PortfolioItem,
  TestimonialItem,
  VideoReelItem,
} from '../types';

const API_BASE = '';

function apiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_BASE}${path.startsWith('/') ? path : `/${path}`}`;
}

async function parseJson<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  }
  return data as T;
}

export async function fetchCaseStudies(): Promise<CaseStudy[]> {
  return parseJson<CaseStudy[]>(await fetch(apiUrl('/api/case-studies')));
}

export async function fetchPortfolios(): Promise<PortfolioItem[]> {
  return parseJson<PortfolioItem[]>(await fetch(apiUrl('/api/portfolios')));
}

export async function fetchTestimonials(): Promise<TestimonialItem[]> {
  return parseJson<TestimonialItem[]>(await fetch(apiUrl('/api/testimonials')));
}

export async function fetchVideoReviews(): Promise<VideoReelItem[]> {
  return parseJson<VideoReelItem[]>(await fetch(apiUrl('/api/video-reviews')));
}

export async function submitContactMessage(payload: {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}) {
  return parseJson<{ success: boolean; id: number }>(
    await fetch(apiUrl('/api/contact'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  );
}

export async function subscribeNewsletter(email: string) {
  return parseJson<{ success: boolean; alreadySubscribed?: boolean }>(
    await fetch(apiUrl('/api/newsletter'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })
  );
}

export async function getAdminStatus(): Promise<{ needsClaim: boolean }> {
  return parseJson<{ needsClaim: boolean }>(
    await fetch(apiUrl('/api/admin/status'), { credentials: 'include' })
  );
}

export async function claimAdmin(payload: { name: string; email: string; password: string }) {
  return parseJson<{ token: string; admin: AdminUser }>(
    await fetch(apiUrl('/api/admin/claim'), {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
      body: JSON.stringify(payload),
    })
  );
}

export async function loginAdmin(payload: { email: string; password: string }) {
  return parseJson<{ token: string; admin: AdminUser }>(
    await fetch(apiUrl('/api/admin/login'), {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
      body: JSON.stringify(payload),
    })
  );
}

export async function getAdminMe(): Promise<{ admin: AdminUser }> {
  return parseJson<{ admin: AdminUser }>(
    await fetch(apiUrl('/api/admin/me'), {
      credentials: 'include',
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
    })
  );
}

export async function logoutAdmin(): Promise<void> {
  await parseJson(
    await fetch(apiUrl('/api/admin/logout'), {
      method: 'POST',
      credentials: 'include',
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
    })
  );
}

export async function adminFetch<T>(
  path: string,
  token: string | null,
  options: RequestInit = {}
): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (token) headers.set('Authorization', `Bearer ${token}`);
  headers.set('X-Requested-With', 'XMLHttpRequest');
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  return parseJson<T>(
    await fetch(apiUrl(path), {
      ...options,
      credentials: 'include',
      headers,
    })
  );
}

export async function downloadMessagesExcel(token: string | null): Promise<void> {
  const headers: Record<string, string> = { 'X-Requested-With': 'XMLHttpRequest' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(apiUrl('/api/admin/messages/export'), {
    credentials: 'include',
    headers,
  });
  if (!res.ok) throw new Error('Failed to export messages Excel file');
  const disposition = res.headers.get('Content-Disposition') || '';
  const filename =
    disposition.match(/filename="?([^"]+)"?/i)?.[1] || 'intrax-solutions-messages.xlsx';
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export type { AdminStats, ContactMessage };
