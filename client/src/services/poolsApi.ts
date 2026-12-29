import type { Pool, WaterTest, ServiceVisit } from '../types/pool';
import { API_BASE, fastFetch } from './client';
import { getFallbackPools, getFallbackTests, getFallbackVisits } from './seedData';

let memPools: Pool[] | null = null;
const memVisits: Record<string, ServiceVisit[]> = {};
const memTests: Record<string, WaterTest[]> = {};

/* ==========================================================================
   PISCINAS / CLIENTES (INSTANT-RESPONSE)
   ========================================================================== */

export async function fetchPools(): Promise<Pool[]> {
  if (memPools && memPools.length > 0) return memPools;

  const cached = localStorage.getItem('wandpool_pools');
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        memPools = parsed;
        fastFetch(`${API_BASE}/pools`)
          .then(r => r.ok ? r.json() : null)
          .then(data => {
            if (data && Array.isArray(data) && data.length > 0) {
              memPools = data;
              localStorage.setItem('wandpool_pools', JSON.stringify(data));
            }
          })
          .catch(() => {});
        return memPools!;
      }
    } catch (e) {
      console.error(e);
    }
  }

  try {
    const res = await fastFetch(`${API_BASE}/pools`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        memPools = data;
        localStorage.setItem('wandpool_pools', JSON.stringify(data));
        return data;
      }
    }
  } catch (err) {}

  const initial = getFallbackPools();
  memPools = initial;
  localStorage.setItem('wandpool_pools', JSON.stringify(initial));
  return initial;
}

export async function createPoolApi(pool: Pool): Promise<any> {
  const current = await fetchPools();
  const poolId = pool.id || `pool-${Date.now()}`;
  const fullPool = { ...pool, id: poolId };
  const updatedPools = [...current.filter(p => p.id !== poolId), fullPool];
  memPools = updatedPools;
  localStorage.setItem('wandpool_pools', JSON.stringify(updatedPools));

  fastFetch(`${API_BASE}/pools`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(fullPool)
  }).catch(() => {});

  return { message: 'Piscina salva com sucesso', pool: fullPool };
}

export async function updatePoolApi(pool: Pool): Promise<any> {
  const current = await fetchPools();
  const updatedPools = current.map(p => p.id === pool.id ? pool : p);
  memPools = updatedPools;
  localStorage.setItem('wandpool_pools', JSON.stringify(updatedPools));

  fastFetch(`${API_BASE}/pools/${pool.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pool)
  }).catch(() => {});

  return { message: 'Piscina atualizada com sucesso', pool };
}

/* ==========================================================================
   TESTES QUÍMICOS & HISTÓRICO DE VISITAS (INSTANT-RESPONSE)
   ========================================================================== */

export async function fetchPoolTests(poolId: string): Promise<WaterTest[]> {
  if (memTests[poolId]) return memTests[poolId];

  const cached = localStorage.getItem(`wandpool_tests_${poolId}`);
  if (cached) {
    try {
      memTests[poolId] = JSON.parse(cached);
      return memTests[poolId];
    } catch (e) {}
  }

  try {
    const res = await fastFetch(`${API_BASE}/pools/${poolId}/tests`);
    if (res.ok) {
      const data = await res.json();
      memTests[poolId] = data;
      localStorage.setItem(`wandpool_tests_${poolId}`, JSON.stringify(data));
      return data;
    }
  } catch (err) {}

  const initial = getFallbackTests(poolId);
  memTests[poolId] = initial;
  localStorage.setItem(`wandpool_tests_${poolId}`, JSON.stringify(initial));
  return initial;
}

export async function createPoolTest(poolId: string, test: WaterTest): Promise<any> {
  const current = await fetchPoolTests(poolId);
  const updated = [test, ...current];
  memTests[poolId] = updated;
  localStorage.setItem(`wandpool_tests_${poolId}`, JSON.stringify(updated));

  fastFetch(`${API_BASE}/pools/${poolId}/tests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(test)
  }).catch(() => {});

  return { message: 'Teste químico registrado com sucesso' };
}

export async function fetchPoolVisits(poolId: string): Promise<ServiceVisit[]> {
  if (memVisits[poolId]) return memVisits[poolId];

  const cached = localStorage.getItem(`wandpool_visits_${poolId}`);
  if (cached) {
    try {
      memVisits[poolId] = JSON.parse(cached);
      return memVisits[poolId];
    } catch (e) {}
  }

  try {
    const res = await fastFetch(`${API_BASE}/pools/${poolId}/visits`);
    if (res.ok) {
      const data = await res.json();
      memVisits[poolId] = data;
      localStorage.setItem(`wandpool_visits_${poolId}`, JSON.stringify(data));
      return data;
    }
  } catch (err) {}

  const initial = getFallbackVisits(poolId);
  memVisits[poolId] = initial;
  localStorage.setItem(`wandpool_visits_${poolId}`, JSON.stringify(initial));
  return initial;
}

export async function recordServiceVisit(poolId: string, visit: ServiceVisit): Promise<any> {
  const current = await fetchPoolVisits(poolId);
  const updated = [visit, ...current];
  memVisits[poolId] = updated;
  localStorage.setItem(`wandpool_visits_${poolId}`, JSON.stringify(updated));

  fastFetch(`${API_BASE}/pools/${poolId}/visits`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(visit)
  }).catch(() => {});

  return { message: 'Visita técnica registrada com sucesso' };
}

export async function sendHermesChatMessage(_content: string, _poolId?: string): Promise<string> {
  return 'WandPool Assistente';
}

export function getInitialPoolsSync(): Pool[] {
  if (memPools && memPools.length > 0) return memPools;
  try {
    const cached = localStorage.getItem('wandpool_pools');
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        memPools = parsed;
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  const initial = getFallbackPools();
  memPools = initial;
  return initial;
}
