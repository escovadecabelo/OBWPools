"""
WandPool DFW Demo Seed Data
Dados anonimizados e seguros (Mocks Sintéticos para demonstração segura).
"""

import json
import os
from datetime import datetime

DEFAULT_TENANT_ID = os.getenv("DEFAULT_TENANT_ID", "org-obw-dfw")


def seed_data(cursor):
    seed_pools_data(cursor)
    seed_routes_data(cursor)


def seed_pools_data(cursor):
    now = datetime.now().isoformat()

    # Dados anonimizados e seguros (Mocks Sintéticos para demonstração segura)
    # 1. Frisco - Stonebriar Creek Residence (Residencial)
    target_1 = json.dumps({
        "target_ph": 7.5, "target_fc": 3.5, "target_ta": 90.0, "target_ch": 280.0, "target_cya": 70.0, "target_salt": 3200.0
    })
    cursor.execute("""
    INSERT OR REPLACE INTO pools (id, name, customer_name, customer_phone, customer_email, address, latitude, longitude, gate_code, pool_type, surface_type, sanitizer_type, volume_liters, volume_gallons, clean_filter_psi, current_filter_psi, filter_type, pump_hp, daily_run_hours, service_day, service_frequency, target_params, tenant_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        "pool-1",
        "Stonebriar Creek Residence - Infinity Pool",
        "David & Sarah Harrison",
        "(214) 555-0142",
        "dharrison@dfwhomes.net",
        "5420 Stonebriar Dr, Frisco, TX 75034",
        33.1250,
        -96.8250,
        "MOCK-GATE-#1001",
        "Residencial",
        "PebbleTec / Pastilha",
        "Gerador de Sal (SWG)",
        70000,
        18500,
        12.0,
        18.5,
        "Filtro de Cartucho Quad",
        2.5,
        8,
        "Segunda-feira",
        "Semanal",
        target_1,
        DEFAULT_TENANT_ID,
        now
    ))

    # 2. Highland Park, Dallas - Condomínio / HOA Lap Pool
    target_2 = json.dumps({
        "target_ph": 7.4, "target_fc": 4.0, "target_ta": 100.0, "target_ch": 300.0, "target_cya": 45.0, "target_salt": 0.0
    })
    cursor.execute("""
    INSERT OR REPLACE INTO pools (id, name, customer_name, customer_phone, customer_email, address, latitude, longitude, gate_code, pool_type, surface_type, sanitizer_type, volume_liters, volume_gallons, clean_filter_psi, current_filter_psi, filter_type, pump_hp, daily_run_hours, service_day, service_frequency, target_params, tenant_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        "pool-2",
        "Highland Park Club & Lap Pool",
        "Highland Park Estates HOA",
        "(214) 555-0188",
        "hoa@highlandparkclub.com",
        "4200 Armstrong Pkwy, Highland Park, TX 75205",
        32.8335,
        -96.8010,
        "MOCK-KEYCARD-HP",
        "Comercial / Condomínio (HOA)",
        "Alvenaria / Azulejo Branco",
        "Cloro Tradicional + UV Comercial",
        246000,
        65000,
        15.0,
        16.2,
        "Filtro de Areia Duplo Comercial",
        5.0,
        14,
        "Segunda-feira",
        "Semanal",
        target_2,
        DEFAULT_TENANT_ID,
        now
    ))

    # 3. McKinney - Craig Ranch Resort Clubhouse HOA
    target_3 = json.dumps({
        "target_ph": 7.4, "target_fc": 3.5, "target_ta": 95.0, "target_ch": 275.0, "target_cya": 40.0, "target_salt": 0.0
    })
    cursor.execute("""
    INSERT OR REPLACE INTO pools (id, name, customer_name, customer_phone, customer_email, address, latitude, longitude, gate_code, pool_type, surface_type, sanitizer_type, volume_liters, volume_gallons, clean_filter_psi, current_filter_psi, filter_type, pump_hp, daily_run_hours, service_day, service_frequency, target_params, tenant_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        "pool-3",
        "Craig Ranch Resort Clubhouse Pool",
        "Craig Ranch Townhomes HOA",
        "(469) 555-0177",
        "service@craigranchhoa.org",
        "6150 Collin McKinney Pkwy, McKinney, TX 75070",
        33.1550,
        -96.7200,
        "MOCK-DOCK-#3003",
        "Comercial / Condomínio (HOA)",
        "Diamond Brite / Quartz",
        "Cloro Líquido + Ozônio",
        181700,
        48000,
        14.0,
        15.5,
        "Filtro de Areia High-Rate",
        3.5,
        12,
        "Segunda-feira",
        "Semanal",
        target_3,
        DEFAULT_TENANT_ID,
        now
    ))

    # 4. Southlake - Sterling Manor & Heated Spa
    target_4 = json.dumps({
        "target_ph": 7.4, "target_fc": 3.0, "target_ta": 90.0, "target_ch": 250.0, "target_cya": 40.0, "target_salt": 0.0
    })
    cursor.execute("""
    INSERT OR REPLACE INTO pools (id, name, customer_name, customer_phone, customer_email, address, latitude, longitude, gate_code, pool_type, surface_type, sanitizer_type, volume_liters, volume_gallons, clean_filter_psi, current_filter_psi, filter_type, pump_hp, daily_run_hours, service_day, service_frequency, target_params, tenant_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        "pool-4",
        "Sterling Manor & Heated Spa",
        "Dr. Michael & Amanda Sterling",
        "(817) 555-0198",
        "msterling@dfwmedcenter.org",
        "1280 Southlake Blvd, Southlake, TX 76092",
        32.9412,
        -97.1340,
        "MOCK-CODE-#4004",
        "Residencial",
        "Alvenaria / Revestimento Quartzo",
        "Cloro Tradicional + Ozônio",
        83300,
        22000,
        11.0,
        12.5,
        "Filtro de D.E. (Diatomácea)",
        2.0,
        7,
        "Segunda-feira",
        "Semanal",
        target_4,
        DEFAULT_TENANT_ID,
        now
    ))

    # 5. Plano - Willow Bend Luxury Oasis & Cascata
    target_5 = json.dumps({
        "target_ph": 7.5, "target_fc": 3.5, "target_ta": 90.0, "target_ch": 280.0, "target_cya": 70.0, "target_salt": 3200.0
    })
    cursor.execute("""
    INSERT OR REPLACE INTO pools (id, name, customer_name, customer_phone, customer_email, address, latitude, longitude, gate_code, pool_type, surface_type, sanitizer_type, volume_liters, volume_gallons, clean_filter_psi, current_filter_psi, filter_type, pump_hp, daily_run_hours, service_day, service_frequency, target_params, tenant_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        "pool-5",
        "Willow Bend Luxury Oasis & Cascata",
        "Robert & Elena Chen",
        "(972) 555-0164",
        "echen@planoenergy.com",
        "2804 Willow Bend Dr, Plano, TX 75093",
        33.0368,
        -96.8122,
        "MOCK-SIDE-GATE-#5005",
        "Residencial",
        "PebbleTec Azul Cobalto",
        "Gerador de Sal (SWG)",
        62500,
        16500,
        10.0,
        11.0,
        "Filtro de Cartucho",
        1.5,
        6,
        "Segunda-feira",
        "Semanal",
        target_5,
        DEFAULT_TENANT_ID,
        now
    ))


def seed_routes_data(cursor):
    now = datetime.now().isoformat()
    today_str = datetime.now().strftime("%Y-%m-%d")

    # 1. Cadastro dos Técnicos / Funcionários
    technicians_data = [
        ("tech-1", "Tyler Brooks (DFW Senior Pool Tech)", "(214) 555-7890", "tyler@wandpool.com", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", "Senior Tech (Frisco & Plano)", DEFAULT_TENANT_ID, now),
        ("tech-2", "Marcus Rodriguez (North DFW Tech)", "(469) 555-3211", "marcus@wandpool.com", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80", "Route Tech (McKinney & Allen)", DEFAULT_TENANT_ID, now),
        ("tech-3", "Jake Wilson (Dallas Tech)", "(214) 555-6543", "jake@wandpool.com", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80", "Route Tech (Highland Park & Dallas)", DEFAULT_TENANT_ID, now),
        ("tech-4", "Sarah Jenkins (West DFW Tech)", "(817) 555-9012", "sarah@wandpool.com", "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80", "Route Tech (Southlake & Fort Worth)", DEFAULT_TENANT_ID, now),
    ]

    for t in technicians_data:
        cursor.execute("""
        INSERT OR REPLACE INTO technicians (id, name, phone, email, avatar_url, role, tenant_id, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, t)

    # 2. Rotas por Técnico
    route_tyler = "route-tyler-segunda"
    cursor.execute("""
    INSERT OR REPLACE INTO routes (id, technician_id, technician_name, technician_phone, day_of_week, date, total_stops, completed_stops, total_distance_km, estimated_travel_time_min, status, tenant_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        route_tyler, "tech-1", "Tyler Brooks (DFW Senior Pool Tech)", "(214) 555-7890",
        "Segunda-feira", today_str, 3, 1, 18.4, 38, "Em Andamento", DEFAULT_TENANT_ID, now
    ))

    route_marcus = "route-marcus-segunda"
    cursor.execute("""
    INSERT OR REPLACE INTO routes (id, technician_id, technician_name, technician_phone, day_of_week, date, total_stops, completed_stops, total_distance_km, estimated_travel_time_min, status, tenant_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        route_marcus, "tech-2", "Marcus Rodriguez (North DFW Tech)", "(469) 555-3211",
        "Segunda-feira", today_str, 2, 0, 14.2, 28, "Planejada", DEFAULT_TENANT_ID, now
    ))

    # Fotos de Exemplo
    photos_stop1 = json.dumps([
        {
          "id": "photo-1",
          "photo_type": "before",
          "url": "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&auto=format&fit=crop&q=80",
          "caption": "Estado Inicial: Água com folhas e turbidez",
          "timestamp": now
        },
        {
          "id": "photo-2",
          "photo_type": "after",
          "url": "https://images.unsplash.com/photo-1562778612-e1e0cda9915c?w=600&auto=format&fit=crop&q=80",
          "caption": "Finalização: Água 100% cristalina e sal balanceado",
          "timestamp": now
        }
    ])

    stops_tyler = [
        ("stop-1", route_tyler, "pool-1", "Stonebriar Creek Residence", "David & Sarah Harrison", "(214) 555-0142", "5420 Stonebriar Dr, Frisco, TX", 33.1250, -96.8250, 1, "08:00", 45, "Concluído", now, photos_stop1, "pH 7.8 | Cloro 1.2 ppm | TA 120", "500ml Redutor pH + 300g Dicloro", DEFAULT_TENANT_ID),
        ("stop-2", route_tyler, "pool-5", "Willow Bend Luxury Oasis", "Robert & Elena Chen", "(972) 555-0164", "2804 Willow Bend Dr, Plano, TX", 33.0368, -96.8122, 2, "09:15", 45, "A Caminho", None, "[]", "Aguardando medição", "Aguardando medição", DEFAULT_TENANT_ID),
        ("stop-3", route_tyler, "pool-2", "Highland Park Club & Lap Pool", "Highland Park Estates HOA", "(214) 555-0188", "4200 Armstrong Pkwy, Highland Park, TX", 32.8335, -96.8010, 3, "11:00", 75, "Pendente", None, "[]", "Aguardando medição", "Aguardando medição", DEFAULT_TENANT_ID),
    ]

    for s in stops_tyler:
        cursor.execute("""
        INSERT OR REPLACE INTO route_stops (stop_id, route_id, pool_id, pool_name, customer_name, customer_phone, address, latitude, longitude, order_index, scheduled_time, estimated_duration_min, status, completed_at, photos_json, water_test_summary, chemicals_summary, tenant_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, s)
