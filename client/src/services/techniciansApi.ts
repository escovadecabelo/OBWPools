import type { Technician } from '../types/pool';
import { API_BASE, fastFetch } from './client';
import { fetchRoutes, setRoutesCache } from './routesApi';
import { getFallbackTechnicians } from './seedData';

let memTechnicians: Technician[] | null = null;

/* ==========================================================================
   TÉCNICOS / FUNCIONÁRIOS (INSTANT-RESPONSE)
   ========================================================================== */

export async function fetchTechnicians(): Promise<Technician[]> {
  if (memTechnicians && memTechnicians.length > 0) return memTechnicians;

  const cached = localStorage.getItem('wandpool_technicians');
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        memTechnicians = parsed;
        // Revalida em background sem travar UI
        fastFetch(`${API_BASE}/technicians`)
          .then(r => r.ok ? r.json() : null)
          .then(data => {
            if (data && Array.isArray(data) && data.length > 0) {
              memTechnicians = data;
              localStorage.setItem('wandpool_technicians', JSON.stringify(data));
            }
          })
          .catch(() => {});
        return memTechnicians!;
      }
    } catch (e) {
      console.error(e);
    }
  }

  try {
    const res = await fastFetch(`${API_BASE}/technicians`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        memTechnicians = data;
        localStorage.setItem('wandpool_technicians', JSON.stringify(data));
        return data;
      }
    }
  } catch (err) {
    // Modo offline instantâneo
  }

  const initial = getFallbackTechnicians();
  memTechnicians = initial;
  localStorage.setItem('wandpool_technicians', JSON.stringify(initial));
  return initial;
}

export async function saveTechnicianApi(tech: Partial<Technician>): Promise<any> {
  const current = await fetchTechnicians();
  const techId = tech.id || `tech-${Date.now()}`;
  const fullTech: Technician = {
    id: techId,
    name: tech.name || 'Novo Técnico',
    phone: tech.phone || '(214) 555-0000',
    email: tech.email || '',
    role: tech.role || 'Técnico de Rotas (DFW)',
    avatar_url: tech.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    assigned_routes_count: tech.assigned_routes_count || 0,
    active_stops_count: tech.active_stops_count || 0
  };

  const updated = [...current.filter(t => t.id !== techId), fullTech];
  memTechnicians = updated;
  localStorage.setItem('wandpool_technicians', JSON.stringify(updated));

  // Sync background
  fastFetch(`${API_BASE}/technicians`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(fullTech)
  }).catch(() => {});

  return { message: 'Técnico gravado com sucesso', technician: fullTech };
}

export async function updateTechnicianApi(techId: string, data: Partial<Technician>): Promise<any> {
  const current = await fetchTechnicians();
  const index = current.findIndex(t => t.id === techId);
  const oldTech = index >= 0 ? current[index] : null;
  const merged: Technician = index >= 0
    ? { ...current[index], ...data, id: techId }
    : { id: techId, name: data.name || '', phone: data.phone || '', role: data.role || 'Técnico de Rotas', ...data } as Technician;

  const updatedTechs = index >= 0
    ? current.map(t => t.id === techId ? merged : t)
    : [...current, merged];

  memTechnicians = updatedTechs;
  localStorage.setItem('wandpool_technicians', JSON.stringify(updatedTechs));

  // Propaga para rotas locais instantaneamente
  if (oldTech && (oldTech.name !== merged.name || oldTech.phone !== merged.phone)) {
    const currentRoutes = await fetchRoutes();
    const oldFirst = oldTech.name.split(' ')[0];
    const updatedRoutes = currentRoutes.map(r => {
      if (r.technician_name === oldTech.name || (oldFirst && r.technician_name.includes(oldFirst))) {
        return {
          ...r,
          technician_name: merged.name,
          technician_phone: merged.phone
        };
      }
      return r;
    });
    setRoutesCache(updatedRoutes);
  }

  // Sync background
  fastFetch(`${API_BASE}/technicians/${techId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(merged)
  }).catch(() => {});

  return { message: 'Técnico atualizado com sucesso', technician: merged };
}

export async function deleteTechnicianApi(techId: string): Promise<any> {
  const currentTechs = await fetchTechnicians();
  const techToDelete = currentTechs.find(t => t.id === techId);
  const updatedTechs = currentTechs.filter(t => t.id !== techId);
  memTechnicians = updatedTechs;
  localStorage.setItem('wandpool_technicians', JSON.stringify(updatedTechs));

  // Remove rotas vinculadas
  const currentRoutes = await fetchRoutes();
  const updatedRoutes = currentRoutes.filter(r => {
    if (techToDelete) {
      if (r.technician_name === techToDelete.name) return false;
      const firstName = techToDelete.name.split(' ')[0];
      if (firstName && firstName.length > 2 && r.technician_name.includes(firstName)) return false;
    }
    return true;
  });
  setRoutesCache(updatedRoutes);

  // Sync background
  fastFetch(`${API_BASE}/technicians/${techId}`, {
    method: 'DELETE'
  }).catch(() => {});

  return { message: 'Técnico excluído com sucesso' };
}
