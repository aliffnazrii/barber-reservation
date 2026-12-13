import { useEffect, useState } from 'react';

import { api } from '@/lib/api';
import type { Paginated, Shop } from '@/lib/types';

export function useShops(params: { q?: string; city?: string; sort?: string }) {
  const [shops, setShops] = useState<Shop[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    api<Paginated<Shop>>('/shops', { query: params })
      .then((res) => !cancelled && setShops(res.data))
      .catch((e: Error) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [params.q, params.city, params.sort, reloadKey]);

  return { shops, loading, error, reload: () => setReloadKey((k) => k + 1) };
}

export function useCities() {
  const [cities, setCities] = useState<string[]>([]);
  useEffect(() => {
    api<{ data: string[] }>('/cities')
      .then((res) => setCities(res.data))
      .catch(() => setCities([]));
  }, []);
  return cities;
}

export function useShop(slug: string | undefined) {
  const [shop, setShop] = useState<Shop | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    api<{ data: Shop }>(`/shops/${slug}`)
      .then((res) => setShop(res.data))
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [slug]);

  return { shop, loading, error };
}
