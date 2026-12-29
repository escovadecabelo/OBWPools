"""
WandPool SQLite Connection & Schema Initialization
"""

import os
import sqlite3

from .seed import seed_pools_data, seed_routes_data

DB_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "wandpool.db")
DEFAULT_TENANT_ID = os.getenv("DEFAULT_TENANT_ID", "org-obw-dfw")


def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_connection()
    cursor = conn.cursor()

    # Tabela de Piscinas / Clientes com Latitude, Longitude e Tenant
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS pools (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        customer_name TEXT NOT NULL,
        customer_phone TEXT,
        customer_email TEXT,
        address TEXT NOT NULL,
        latitude REAL DEFAULT 32.7767,
        longitude REAL DEFAULT -96.7970,
        gate_code TEXT,
        pool_type TEXT DEFAULT 'Residencial',
        surface_type TEXT DEFAULT 'Alvenaria / Azulejo',
        sanitizer_type TEXT DEFAULT 'Cloro Tradicional',
        volume_liters INTEGER DEFAULT 45000,
        volume_gallons INTEGER DEFAULT 11888,
        clean_filter_psi REAL DEFAULT 12.0,
        current_filter_psi REAL DEFAULT 14.0,
        filter_type TEXT DEFAULT 'Filtro de Areia',
        pump_hp REAL DEFAULT 1.0,
        daily_run_hours INTEGER DEFAULT 6,
        service_day TEXT DEFAULT 'Segunda-feira',
        service_frequency TEXT DEFAULT 'Semanal',
        target_params TEXT,
        tenant_id TEXT DEFAULT 'org-obw-dfw',
        created_at TEXT
    )
    """)

    # Tabela de Técnicos / Funcionários (Technicians)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS technicians (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT,
        avatar_url TEXT,
        role TEXT DEFAULT 'Técnico de Rotas',
        tenant_id TEXT DEFAULT 'org-obw-dfw',
        created_at TEXT
    )
    """)

    # Tabela de Rotas de Atendimento (Route Management)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS routes (
        id TEXT PRIMARY KEY,
        technician_id TEXT,
        technician_name TEXT NOT NULL,
        technician_phone TEXT,
        day_of_week TEXT NOT NULL,
        date TEXT NOT NULL,
        total_stops INTEGER DEFAULT 0,
        completed_stops INTEGER DEFAULT 0,
        total_distance_km REAL DEFAULT 0.0,
        estimated_travel_time_min INTEGER DEFAULT 0,
        status TEXT DEFAULT 'Em Andamento',
        tenant_id TEXT DEFAULT 'org-obw-dfw',
        created_at TEXT
    )
    """)

    # Tabela de Paradas da Rota (Route Stops)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS route_stops (
        stop_id TEXT PRIMARY KEY,
        route_id TEXT NOT NULL,
        pool_id TEXT NOT NULL,
        pool_name TEXT NOT NULL,
        customer_name TEXT NOT NULL,
        customer_phone TEXT,
        address TEXT NOT NULL,
        latitude REAL,
        longitude REAL,
        order_index INTEGER NOT NULL,
        scheduled_time TEXT,
        estimated_duration_min INTEGER DEFAULT 45,
        status TEXT DEFAULT 'Pendente',
        completed_at TEXT,
        photos_json TEXT,
        water_test_summary TEXT,
        chemicals_summary TEXT,
        tenant_id TEXT DEFAULT 'org-obw-dfw',
        FOREIGN KEY (route_id) REFERENCES routes (id),
        FOREIGN KEY (pool_id) REFERENCES pools (id)
    )
    """)

    # Tabela de Testes Químicos da Água
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS water_tests (
        id TEXT PRIMARY KEY,
        pool_id TEXT NOT NULL,
        timestamp TEXT NOT NULL,
        ph REAL NOT NULL,
        free_chlorine REAL NOT NULL,
        combined_chlorine REAL DEFAULT 0.0,
        total_alkalinity REAL NOT NULL,
        calcium_hardness REAL DEFAULT 250.0,
        cyanuric_acid REAL DEFAULT 30.0,
        salt_ppm REAL DEFAULT 0.0,
        temperature_c REAL DEFAULT 26.0,
        turbidity TEXT DEFAULT 'Cristalina',
        lsi_score REAL,
        lsi_status TEXT,
        technician_notes TEXT,
        tenant_id TEXT DEFAULT 'org-obw-dfw',
        FOREIGN KEY (pool_id) REFERENCES pools (id)
    )
    """)

    # Tabela de Visitas Técnicas com Fotos e Disparo Automático
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS service_visits (
        id TEXT PRIMARY KEY,
        pool_id TEXT NOT NULL,
        visit_date TEXT NOT NULL,
        technician_name TEXT NOT NULL,
        filter_pressure_psi REAL,
        backwash_performed INTEGER DEFAULT 0,
        water_test_id TEXT,
        checklist_json TEXT,
        chemicals_json TEXT,
        photos_json TEXT,
        technician_notes TEXT,
        customer_summary TEXT,
        status TEXT DEFAULT 'Concluído',
        door_hanger_sent INTEGER DEFAULT 1,
        whatsapp_dispatched INTEGER DEFAULT 1,
        tenant_id TEXT DEFAULT 'org-obw-dfw',
        FOREIGN KEY (pool_id) REFERENCES pools (id)
    )
    """)

    # Tabela de Histórico de Conversas com o Hermes Agent
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS chat_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pool_id TEXT,
        role TEXT NOT NULL,
        content TEXT NOT NULL,
        tenant_id TEXT DEFAULT 'org-obw-dfw',
        timestamp TEXT NOT NULL
    )
    """)

    # Migrações automáticas para bancos existentes (garantir tenant_id)
    tables = ['pools', 'technicians', 'routes', 'route_stops', 'water_tests', 'service_visits', 'chat_history']
    for table in tables:
        try:
            cursor.execute(f"ALTER TABLE {table} ADD COLUMN tenant_id TEXT DEFAULT 'org-obw-dfw'")
        except sqlite3.OperationalError:
            pass  # Coluna já existe

    conn.commit()

    # Seed se o banco estiver vazio
    cursor.execute("SELECT COUNT(*) as count FROM pools")
    if cursor.fetchone()["count"] == 0:
        seed_pools_data(cursor)
        conn.commit()

    cursor.execute("SELECT COUNT(*) as count FROM routes")
    if cursor.fetchone()["count"] == 0:
        seed_routes_data(cursor)
        conn.commit()

    conn.close()
