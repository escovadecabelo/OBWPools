"""
WandPool SQLite Database Layer
Administração de rotas, otimização de trajeto, cadastro de piscinas, comprovantes digitais e fotos.
Camada de segurança: Multi-tenant Scoping, Blindagem Anti-IDOR e Proteção de Gate Codes.
"""

import sqlite3
import json
import os
import math
from typing import List, Dict, Any, Optional
from datetime import datetime

try:
    from server.storage import (
        DB_PATH,
        DEFAULT_TENANT_ID,
        get_connection,
        init_db,
        seed_data,
        seed_pools_data,
        seed_routes_data,
    )
except ImportError:
    from storage import (
        DB_PATH,
        DEFAULT_TENANT_ID,
        get_connection,
        init_db,
        seed_data,
        seed_pools_data,
        seed_routes_data,
    )

# ==========================================
# FUNÇÕES DE CONSULTA E MUTATION PROTEGIDAS
# ==========================================

def get_all_pools(tenant_id: str = DEFAULT_TENANT_ID, mask_gate_code: bool = True) -> List[Dict[str, Any]]:
    """Retorna todas as piscinas pertencentes ao tenant informado."""
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM pools WHERE tenant_id = ? ORDER BY name ASC", (tenant_id,))
    rows = cursor.fetchall()
    result = []
    for r in rows:
        d = dict(r)
        if d.get("target_params"):
            d["target_params"] = json.loads(d["target_params"])
        if mask_gate_code and d.get("gate_code"):
            # Mascara código de portão em listagem geral
            d["gate_code"] = "🔒 [Acesso Restrito ao Técnico]"
        result.append(d)
    conn.close()
    return result

def get_pool_by_id(pool_id: str, tenant_id: Optional[str] = None) -> Optional[Dict[str, Any]]:
    """Retorna detalhes da piscina validando o isolamento de tenant."""
    conn = get_connection()
    cursor = conn.cursor()
    if tenant_id:
        cursor.execute("SELECT * FROM pools WHERE id = ? AND tenant_id = ?", (pool_id, tenant_id))
    else:
        cursor.execute("SELECT * FROM pools WHERE id = ?", (pool_id,))
    row = cursor.fetchone()
    if not row:
        conn.close()
        return None
    d = dict(row)
    if d.get("target_params"):
        d["target_params"] = json.loads(d["target_params"])
    conn.close()
    return d

def save_pool_in_db(pool_data: Dict[str, Any], tenant_id: str = DEFAULT_TENANT_ID) -> Dict[str, Any]:
    conn = get_connection()
    cursor = conn.cursor()
    target_json = json.dumps(pool_data.get("target_params") or {})
    pool_tenant = pool_data.get("tenant_id") or tenant_id
    
    cursor.execute("""
    INSERT OR REPLACE INTO pools (
        id, name, customer_name, customer_phone, customer_email, address, latitude, longitude,
        gate_code, pool_type, surface_type, sanitizer_type, volume_liters, volume_gallons,
        clean_filter_psi, current_filter_psi, filter_type, pump_hp, daily_run_hours,
        service_day, service_frequency, target_params, tenant_id, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        pool_data.get("id"),
        pool_data.get("name"),
        pool_data.get("customer_name"),
        pool_data.get("customer_phone"),
        pool_data.get("customer_email"),
        pool_data.get("address"),
        pool_data.get("latitude", 32.7767),
        pool_data.get("longitude", -96.7970),
        pool_data.get("gate_code"),
        pool_data.get("pool_type", "Residencial"),
        pool_data.get("surface_type", "PebbleTec / Pastilha"),
        pool_data.get("sanitizer_type", "Gerador de Sal (SWG)"),
        pool_data.get("volume_liters", 70000),
        pool_data.get("volume_gallons", 18500),
        pool_data.get("clean_filter_psi", 12.0),
        pool_data.get("current_filter_psi", 12.0),
        pool_data.get("filter_type", "Filtro de Cartucho"),
        pool_data.get("pump_hp", 1.5),
        pool_data.get("daily_run_hours", 8),
        pool_data.get("service_day", "Segunda-feira"),
        pool_data.get("service_frequency", "Semanal"),
        target_json,
        pool_tenant,
        pool_data.get("created_at") or datetime.now().isoformat()
    ))
    conn.commit()
    conn.close()
    return pool_data

def update_pool_in_db(pool_id: str, pool_data: Dict[str, Any], tenant_id: Optional[str] = None) -> Optional[Dict[str, Any]]:
    """Anti-IDOR: Valida a posse do registro antes de atualizar."""
    existing = get_pool_by_id(pool_id, tenant_id=tenant_id)
    if not existing:
        return None
    merged = {**existing, **pool_data, "id": pool_id, "tenant_id": existing.get("tenant_id", DEFAULT_TENANT_ID)}
    return save_pool_in_db(merged, tenant_id=merged["tenant_id"])

def get_routes(tenant_id: str = DEFAULT_TENANT_ID) -> List[Dict[str, Any]]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM routes WHERE tenant_id = ? ORDER BY date DESC", (tenant_id,))
    route_rows = cursor.fetchall()
    routes = []
    for r in route_rows:
        rd = dict(r)
        cursor.execute("SELECT * FROM route_stops WHERE route_id = ? AND tenant_id = ? ORDER BY order_index ASC", (rd["id"], tenant_id))
        stops_rows = cursor.fetchall()
        stops = []
        for s in stops_rows:
            sd = dict(s)
            sd["photos"] = json.loads(sd.get("photos_json") or "[]")
            stops.append(sd)
        rd["stops"] = stops
        routes.append(rd)
    conn.close()
    return routes

def get_route_by_id(route_id: str, tenant_id: Optional[str] = None) -> Optional[Dict[str, Any]]:
    conn = get_connection()
    cursor = conn.cursor()
    if tenant_id:
        cursor.execute("SELECT * FROM routes WHERE id = ? AND tenant_id = ?", (route_id, tenant_id))
    else:
        cursor.execute("SELECT * FROM routes WHERE id = ?", (route_id,))
    row = cursor.fetchone()
    if not row:
        conn.close()
        return None
    rd = dict(row)
    cursor.execute("SELECT * FROM route_stops WHERE route_id = ? ORDER BY order_index ASC", (route_id,))
    stops_rows = cursor.fetchall()
    stops = []
    for s in stops_rows:
        sd = dict(s)
        sd["photos"] = json.loads(sd.get("photos_json") or "[]")
        stops.append(sd)
    rd["stops"] = stops
    conn.close()
    return rd

def optimize_route_path(route_id: str, start_lat: float = 32.7767, start_lng: float = -96.7970, tenant_id: Optional[str] = None) -> Dict[str, Any]:
    route = get_route_by_id(route_id, tenant_id=tenant_id)
    if not route:
        return {"error": "Rota não encontrada"}

    stops = route["stops"]
    if not stops:
        return route

    def haversine_distance(lat1, lon1, lat2, lon2):
        R = 3958.8
        dlat = math.radians(lat2 - lat1)
        dlon = math.radians(lon2 - lon1)
        a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
        c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
        return R * c

    unvisited = list(stops)
    optimized_stops = []
    current_lat = start_lat
    current_lng = start_lng
    total_miles = 0.0

    while unvisited:
        nearest_idx = 0
        min_dist = float('inf')
        for idx, stop in enumerate(unvisited):
            dist = haversine_distance(current_lat, current_lng, stop["latitude"], stop["longitude"])
            if dist < min_dist:
                min_dist = dist
                nearest_idx = idx

        next_stop = unvisited.pop(nearest_idx)
        total_miles += min_dist
        current_lat = next_stop["latitude"]
        current_lng = next_stop["longitude"]
        optimized_stops.append(next_stop)

    conn = get_connection()
    cursor = conn.cursor()
    base_time_hours = 8
    base_time_mins = 0

    for idx, stop in enumerate(optimized_stops):
        order = idx + 1
        hours = base_time_hours + ((base_time_mins + (idx * 55)) // 60)
        mins = (base_time_mins + (idx * 55)) % 60
        sched_time = f"{hours:02d}:{mins:02d}"
        
        stop["order_index"] = order
        stop["scheduled_time"] = sched_time
        cursor.execute("UPDATE route_stops SET order_index = ?, scheduled_time = ? WHERE stop_id = ?", (order, sched_time, stop["stop_id"]))

    total_miles_rounded = round(total_miles, 1)
    estimated_mins = int(total_miles * 2.8)
    cursor.execute("UPDATE routes SET total_distance_km = ?, estimated_travel_time_min = ? WHERE id = ?", (total_miles_rounded, estimated_mins, route_id))
    conn.commit()
    conn.close()

    route["stops"] = optimized_stops
    route["total_distance_km"] = total_miles_rounded
    route["estimated_travel_time_min"] = estimated_mins
    return route

def update_stop_photos_and_status(stop_id: str, status: str, photos: List[Dict[str, Any]], tenant_id: Optional[str] = None) -> bool:
    conn = get_connection()
    cursor = conn.cursor()
    
    if tenant_id:
        cursor.execute("SELECT stop_id FROM route_stops WHERE stop_id = ? AND tenant_id = ?", (stop_id, tenant_id))
        if not cursor.fetchone():
            conn.close()
            return False

    photos_json = json.dumps(photos)
    now = datetime.now().isoformat() if status == "Concluído" else None
    cursor.execute("""
    UPDATE route_stops
    SET status = ?, photos_json = ?, completed_at = COALESCE(?, completed_at)
    WHERE stop_id = ?
    """, (status, photos_json, now, stop_id))
    
    cursor.execute("""
    UPDATE routes SET completed_stops = (
        SELECT COUNT(*) FROM route_stops WHERE route_id = (SELECT route_id FROM route_stops WHERE stop_id = ?) AND status = 'Concluído'
    ) WHERE id = (SELECT route_id FROM route_stops WHERE stop_id = ?)
    """, (stop_id, stop_id))

    conn.commit()
    conn.close()
    return True

def get_pool_tests(pool_id: str, tenant_id: Optional[str] = None) -> List[Dict[str, Any]]:
    conn = get_connection()
    cursor = conn.cursor()
    if tenant_id:
        cursor.execute("SELECT * FROM water_tests WHERE pool_id = ? AND tenant_id = ? ORDER BY timestamp DESC", (pool_id, tenant_id))
    else:
        cursor.execute("SELECT * FROM water_tests WHERE pool_id = ? ORDER BY timestamp DESC", (pool_id,))
    rows = cursor.fetchall()
    result = [dict(r) for r in rows]
    conn.close()
    return result

def get_pool_visits(pool_id: str, tenant_id: Optional[str] = None) -> List[Dict[str, Any]]:
    conn = get_connection()
    cursor = conn.cursor()
    if tenant_id:
        cursor.execute("SELECT * FROM service_visits WHERE pool_id = ? AND tenant_id = ? ORDER BY visit_date DESC", (pool_id, tenant_id))
    else:
        cursor.execute("SELECT * FROM service_visits WHERE pool_id = ? ORDER BY visit_date DESC", (pool_id,))
    rows = cursor.fetchall()
    result = []
    for r in rows:
        d = dict(r)
        if d.get("checklist_json"):
            d["checklist_completed"] = json.loads(d["checklist_json"])
        if d.get("chemicals_json"):
            d["chemicals_added"] = json.loads(d["chemicals_json"])
        if d.get("photos_json"):
            d["photos"] = json.loads(d["photos_json"])
        result.append(d)
    conn.close()
    return result

def get_all_technicians(tenant_id: str = DEFAULT_TENANT_ID) -> List[Dict[str, Any]]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM technicians WHERE tenant_id = ? ORDER BY name ASC", (tenant_id,))
    tech_rows = cursor.fetchall()
    technicians = []
    for t in tech_rows:
        td = dict(t)
        cursor.execute("SELECT COUNT(*), SUM(total_stops) FROM routes WHERE (technician_name LIKE ? OR technician_id = ?) AND tenant_id = ?", (f"%{td['name'].split()[0]}%", td["id"], tenant_id))
        rc = cursor.fetchone()
        td["assigned_routes_count"] = rc[0] if rc else 0
        td["active_stops_count"] = rc[1] if rc and rc[1] else 0
        technicians.append(td)
    conn.close()
    return technicians

def get_technician_by_id(tech_id: str, tenant_id: Optional[str] = None) -> Optional[Dict[str, Any]]:
    conn = get_connection()
    cursor = conn.cursor()
    if tenant_id:
        cursor.execute("SELECT * FROM technicians WHERE id = ? AND tenant_id = ?", (tech_id, tenant_id))
    else:
        cursor.execute("SELECT * FROM technicians WHERE id = ?", (tech_id,))
    row = cursor.fetchone()
    conn.close()
    return dict(row) if row else None

def save_technician(tech_data: Dict[str, Any], tenant_id: str = DEFAULT_TENANT_ID) -> Dict[str, Any]:
    conn = get_connection()
    cursor = conn.cursor()
    tech_id = tech_data.get("id") or f"tech-{datetime.now().strftime('%M%S')}"
    tech_tenant = tech_data.get("tenant_id") or tenant_id
    
    cursor.execute("""
    INSERT OR REPLACE INTO technicians (id, name, phone, email, avatar_url, role, tenant_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        tech_id,
        tech_data.get("name"),
        tech_data.get("phone", "(214) 555-0000"),
        tech_data.get("email"),
        tech_data.get("avatar_url", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"),
        tech_data.get("role", "Técnico de Rotas"),
        tech_tenant,
        tech_data.get("created_at") or datetime.now().isoformat()
    ))
    conn.commit()
    conn.close()
    tech_data["id"] = tech_id
    tech_data["tenant_id"] = tech_tenant
    return tech_data

def update_technician_in_db(tech_id: str, tech_data: Dict[str, Any], tenant_id: Optional[str] = None) -> Optional[Dict[str, Any]]:
    """Anti-IDOR: Valida a posse do técnico antes de atualizar."""
    existing = get_technician_by_id(tech_id, tenant_id=tenant_id)
    if not existing:
        return None
    merged = {**existing, **tech_data, "id": tech_id, "tenant_id": existing.get("tenant_id", DEFAULT_TENANT_ID)}
    saved = save_technician(merged, tenant_id=merged["tenant_id"])
    
    conn = get_connection()
    cursor = conn.cursor()
    new_name = merged.get("name")
    new_phone = merged.get("phone")
    old_first_name = existing["name"].split()[0]
    cursor.execute("""
    UPDATE routes
    SET technician_name = ?, technician_phone = ?
    WHERE (technician_id = ? OR technician_name LIKE ?) AND tenant_id = ?
    """, (new_name, new_phone, tech_id, f"%{old_first_name}%", merged["tenant_id"]))
    conn.commit()
    conn.close()
    return saved

def delete_technician_from_db(tech_id: str, tenant_id: Optional[str] = None) -> bool:
    """Anti-IDOR: Valida a posse do técnico antes de deletar."""
    conn = get_connection()
    cursor = conn.cursor()
    existing = get_technician_by_id(tech_id, tenant_id=tenant_id)
    if not existing:
        conn.close()
        return False

    name = existing.get("name", "")
    old_first_name = name.split()[0] if name else ""
    t_id = existing.get("tenant_id", DEFAULT_TENANT_ID)
    
    cursor.execute("DELETE FROM routes WHERE (technician_id = ? OR technician_name = ? OR technician_name LIKE ?) AND tenant_id = ?", (tech_id, name, f"%{old_first_name}%", t_id))
    cursor.execute("DELETE FROM technicians WHERE id = ? AND tenant_id = ?", (tech_id, t_id))
    deleted = cursor.rowcount > 0
    conn.commit()
    conn.close()
    return deleted

def create_or_update_route(route_data: Dict[str, Any], tenant_id: str = DEFAULT_TENANT_ID) -> Dict[str, Any]:
    conn = get_connection()
    cursor = conn.cursor()
    route_id = route_data.get("id") or f"route-{datetime.now().strftime('%M%S')}"
    route_tenant = route_data.get("tenant_id") or tenant_id
    
    cursor.execute("""
    INSERT OR REPLACE INTO routes (
        id, technician_id, technician_name, technician_phone, day_of_week, date,
        total_stops, completed_stops, total_distance_km, estimated_travel_time_min, status, tenant_id, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        route_id,
        route_data.get("technician_id"),
        route_data.get("technician_name"),
        route_data.get("technician_phone"),
        route_data.get("day_of_week", "Segunda-feira"),
        route_data.get("date") or datetime.now().strftime("%Y-%m-%d"),
        route_data.get("total_stops", 0),
        route_data.get("completed_stops", 0),
        route_data.get("total_distance_km", 0.0),
        route_data.get("estimated_travel_time_min", 0),
        route_data.get("status", "Planejada"),
        route_tenant,
        route_data.get("created_at") or datetime.now().isoformat()
    ))
    conn.commit()
    conn.close()
    return get_route_by_id(route_id, tenant_id=route_tenant) or route_data

def add_stop_to_route(route_id: str, pool_id: str, scheduled_time: str = "10:00", tenant_id: Optional[str] = None) -> Optional[Dict[str, Any]]:
    pool = get_pool_by_id(pool_id, tenant_id=tenant_id)
    if not pool:
        return None
    
    conn = get_connection()
    cursor = conn.cursor()
    t_id = pool.get("tenant_id", DEFAULT_TENANT_ID)
    
    cursor.execute("SELECT MAX(order_index) FROM route_stops WHERE route_id = ?", (route_id,))
    max_order = cursor.fetchone()[0] or 0
    new_order = max_order + 1
    
    stop_id = f"stop-{pool_id}-{datetime.now().strftime('%M%S')}"
    cursor.execute("""
    INSERT INTO route_stops (
        stop_id, route_id, pool_id, pool_name, customer_name, customer_phone, address,
        latitude, longitude, order_index, scheduled_time, estimated_duration_min, status, photos_json, tenant_id
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pendente', '[]', ?)
    """, (
        stop_id, route_id, pool["id"], pool["name"], pool["customer_name"], pool.get("customer_phone"),
        pool["address"], pool.get("latitude", 32.7767), pool.get("longitude", -96.7970),
        new_order, scheduled_time, 45, t_id
    ))
    
    cursor.execute("""
    UPDATE routes SET total_stops = (
        SELECT COUNT(*) FROM route_stops WHERE route_id = ?
    ) WHERE id = ?
    """, (route_id, route_id))
    
    conn.commit()
    conn.close()
    return optimize_route_path(route_id, tenant_id=t_id)

def remove_stop_from_route(stop_id: str, tenant_id: Optional[str] = None) -> bool:
    """Anti-IDOR: Valida a posse da parada antes de remover."""
    conn = get_connection()
    cursor = conn.cursor()
    
    if tenant_id:
        cursor.execute("SELECT route_id, tenant_id FROM route_stops WHERE stop_id = ? AND tenant_id = ?", (stop_id, tenant_id))
    else:
        cursor.execute("SELECT route_id, tenant_id FROM route_stops WHERE stop_id = ?", (stop_id,))
    row = cursor.fetchone()
    if not row:
        conn.close()
        return False
    
    route_id = row[0]
    cursor.execute("DELETE FROM route_stops WHERE stop_id = ?", (stop_id,))
    
    cursor.execute("""
    UPDATE routes SET total_stops = (
        SELECT COUNT(*) FROM route_stops WHERE route_id = ?
    ) WHERE id = ?
    """, (route_id, route_id))
    
    conn.commit()
    conn.close()
    optimize_route_path(route_id)
    return True

def reassign_stop_to_route(stop_id: str, target_route_id: str, tenant_id: Optional[str] = None) -> bool:
    """Anti-IDOR: Valida que a parada e a rota de destino pertençam ao mesmo tenant."""
    conn = get_connection()
    cursor = conn.cursor()
    
    if tenant_id:
        cursor.execute("SELECT route_id, tenant_id FROM route_stops WHERE stop_id = ? AND tenant_id = ?", (stop_id, tenant_id))
    else:
        cursor.execute("SELECT route_id, tenant_id FROM route_stops WHERE stop_id = ?", (stop_id,))
    row = cursor.fetchone()
    if not row:
        conn.close()
        return False
    
    old_route_id = row[0]
    
    # Valida rota de destino
    if tenant_id:
        cursor.execute("SELECT id FROM routes WHERE id = ? AND tenant_id = ?", (target_route_id, tenant_id))
        if not cursor.fetchone():
            conn.close()
            return False

    cursor.execute("UPDATE route_stops SET route_id = ?, status = 'Pendente' WHERE stop_id = ?", (target_route_id, stop_id))
    cursor.execute("UPDATE routes SET total_stops = (SELECT COUNT(*) FROM route_stops WHERE route_id = ?) WHERE id = ?", (old_route_id, old_route_id))
    cursor.execute("UPDATE routes SET total_stops = (SELECT COUNT(*) FROM route_stops WHERE route_id = ?) WHERE id = ?", (target_route_id, target_route_id))
    
    conn.commit()
    conn.close()
    
    optimize_route_path(old_route_id)
    optimize_route_path(target_route_id)
    return True
