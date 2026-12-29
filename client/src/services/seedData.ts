import type { Pool, WaterTest, ServiceVisit, Route, Technician } from '../types/pool';

export function getFallbackPools(): Pool[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'pool-1',
      name: 'Residência Stonebriar Creek',
      customer_name: 'David & Sarah Miller',
      customer_phone: '(214) 555-0142',
      address: '5420 Stonebriar Dr, Frisco, TX 75034',
      volume_liters: 75708,
      volume_gallons: 20000,
      pool_type: 'Residencial',
      surface_type: 'Plaster / Quartzo',
      sanitizer_type: 'Sal (Gerador Cloro SWG)',
      clean_filter_psi: 12.0,
      current_filter_psi: 18.5,
      filter_type: 'Cartucho Quad',
      pump_hp: 2.0,
      daily_run_hours: 8,
      gate_code: 'MOCK-GATE-#1001',
      service_day: 'Segunda-feira',
      latitude: 33.1507,
      longitude: -96.8236,
      created_at: now,
      target_params: {
        target_ph: 7.5,
        target_fc: 3.5,
        target_ta: 90,
        target_ch: 300,
        target_cya: 70,
        target_salt: 3200
      }
    },
    {
      id: 'pool-2',
      name: 'Mansão Preston Hollow',
      customer_name: 'Robert & Elena Vance',
      customer_phone: '(214) 555-0199',
      address: '4310 Park Ln, Dallas, TX 75220',
      volume_liters: 132489,
      volume_gallons: 35000,
      pool_type: 'Residencial',
      surface_type: 'PebbleTec Escuro',
      sanitizer_type: 'Cloro Tradicional (Líquido/Tabletes)',
      clean_filter_psi: 14.0,
      current_filter_psi: 15.0,
      filter_type: 'Areia com Zeolita',
      pump_hp: 3.0,
      daily_run_hours: 10,
      gate_code: 'MOCK-SIDE-GATE-#2002',
      service_day: 'Segunda-feira',
      latitude: 32.8801,
      longitude: -96.8152,
      created_at: now,
      target_params: {
        target_ph: 7.4,
        target_fc: 3.0,
        target_ta: 100,
        target_ch: 350,
        target_cya: 40,
        target_salt: 0
      }
    },
    {
      id: 'pool-3',
      name: 'Condomínio Craig Ranch Club',
      customer_name: 'HOA Craig Ranch Master Association',
      customer_phone: '(972) 555-0177',
      address: '6151 Alma Rd, McKinney, TX 75070',
      volume_liters: 189270,
      volume_gallons: 50000,
      pool_type: 'Comercial / HOA',
      surface_type: 'Plaster Branco',
      sanitizer_type: 'Cloro Comercial + UV',
      clean_filter_psi: 18.0,
      current_filter_psi: 24.0,
      filter_type: 'D.E. (Terra Diatomácea)',
      pump_hp: 5.0,
      daily_run_hours: 24,
      gate_code: 'MOCK-KEYCARD-HP',
      service_day: 'Terça-feira',
      latitude: 33.1524,
      longitude: -96.6853,
      created_at: now,
      target_params: {
        target_ph: 7.5,
        target_fc: 4.0,
        target_ta: 90,
        target_ch: 280,
        target_cya: 50,
        target_salt: 0
      }
    },
    {
      id: 'pool-4',
      name: 'Residência Southlake Estates',
      customer_name: 'Dr. Michael Chen',
      customer_phone: '(817) 555-0123',
      address: '1204 Continental Ave, Southlake, TX 76092',
      volume_liters: 94635,
      volume_gallons: 25000,
      pool_type: 'Residencial',
      surface_type: 'PebbleTec Médio',
      sanitizer_type: 'Sal (Gerador Cloro SWG)',
      clean_filter_psi: 13.0,
      current_filter_psi: 14.5,
      filter_type: 'Cartucho',
      pump_hp: 2.5,
      daily_run_hours: 8,
      gate_code: 'MOCK-CODE-#4004',
      service_day: 'Quarta-feira',
      latitude: 32.9412,
      longitude: -97.1342,
      created_at: now,
      target_params: {
        target_ph: 7.5,
        target_fc: 3.5,
        target_ta: 80,
        target_ch: 320,
        target_cya: 75,
        target_salt: 3400
      }
    },
    {
      id: 'pool-5',
      name: 'Villa Willow Bend',
      customer_name: 'Arthur & Patricia Pendelton',
      customer_phone: '(972) 555-0188',
      address: '2800 Willow Bend Dr, Plano, TX 75093',
      volume_liters: 68137,
      volume_gallons: 18000,
      pool_type: 'Residencial',
      surface_type: 'Azulejo & Quartzo',
      sanitizer_type: 'Sal (Gerador Cloro SWG)',
      clean_filter_psi: 11.0,
      current_filter_psi: 12.0,
      filter_type: 'Cartucho',
      pump_hp: 1.5,
      daily_run_hours: 7,
      gate_code: 'MOCK-SIDE-GATE-#5005',
      service_day: 'Segunda-feira',
      latitude: 33.0378,
      longitude: -96.8124,
      created_at: now,
      target_params: {
        target_ph: 7.4,
        target_fc: 3.0,
        target_ta: 90,
        target_ch: 250,
        target_cya: 60,
        target_salt: 3100
      }
    }
  ];
}

export function getFallbackRoutes(): Route[] {
  return [
    {
      id: 'route-1',
      technician_name: 'Tyler Brooks (DFW Senior Pool Tech)',
      technician_phone: '(214) 555-7890',
      day_of_week: 'Segunda-feira',
      date: new Date().toISOString().split('T')[0],
      total_stops: 3,
      completed_stops: 1,
      total_distance_km: 18.4,
      estimated_travel_time_min: 52,
      status: 'Em Andamento',
      stops: [
        {
          stop_id: 'stop-1',
          route_id: 'route-1',
          pool_id: 'pool-1',
          pool_name: 'Residência Stonebriar Creek',
          customer_name: 'David & Sarah Miller',
          customer_phone: '(214) 555-0142',
          address: '5420 Stonebriar Dr, Frisco, TX 75034',
          latitude: 33.1507,
          longitude: -96.8236,
          order_index: 1,
          scheduled_time: '08:30',
          estimated_duration_min: 45,
          status: 'Concluído',
          water_test_summary: 'pH 7.4 • FC 3.5 ppm • Sal 3200 ppm (LSI: +0.02 Ideal)',
          photos: [
            {
              id: 'photo-1',
              photo_type: 'before',
              url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&auto=format&fit=crop&q=80',
              caption: 'Antes: Folhas acumuladas no fundo e skimmer após ventos em Frisco',
              timestamp: new Date().toISOString()
            },
            {
              id: 'photo-2',
              photo_type: 'after',
              url: 'https://images.unsplash.com/photo-1562778612-e1e0cda9915c?w=600&auto=format&fit=crop&q=80',
              caption: 'Depois: Água 100% cristalina, fundo escovado e sal calibrado',
              timestamp: new Date().toISOString()
            }
          ]
        },
        {
          stop_id: 'stop-2',
          route_id: 'route-1',
          pool_id: 'pool-5',
          pool_name: 'Villa Willow Bend',
          customer_name: 'Arthur & Patricia Pendelton',
          customer_phone: '(972) 555-0188',
          address: '2800 Willow Bend Dr, Plano, TX 75093',
          latitude: 33.0378,
          longitude: -96.8124,
          order_index: 2,
          scheduled_time: '10:00',
          estimated_duration_min: 40,
          status: 'Em Atendimento',
          photos: []
        },
        {
          stop_id: 'stop-3',
          route_id: 'route-1',
          pool_id: 'pool-2',
          pool_name: 'Mansão Preston Hollow',
          customer_name: 'Robert & Elena Vance',
          customer_phone: '(214) 555-0199',
          address: '4310 Park Ln, Dallas, TX 75220',
          latitude: 32.8801,
          longitude: -96.8152,
          order_index: 3,
          scheduled_time: '11:45',
          estimated_duration_min: 50,
          status: 'Pendente',
          photos: []
        }
      ]
    },
    {
      id: 'route-2',
      technician_name: 'Marcus Rodriguez (North DFW Tech)',
      technician_phone: '(469) 555-3211',
      day_of_week: 'Terça-feira',
      date: new Date().toISOString().split('T')[0],
      total_stops: 2,
      completed_stops: 0,
      total_distance_km: 14.2,
      estimated_travel_time_min: 40,
      status: 'Planejada',
      stops: [
        {
          stop_id: 'stop-4',
          route_id: 'route-2',
          pool_id: 'pool-3',
          pool_name: 'Condomínio Craig Ranch Club',
          customer_name: 'HOA Craig Ranch Master Association',
          customer_phone: '(972) 555-0177',
          address: '6151 Alma Rd, McKinney, TX 75070',
          latitude: 33.1524,
          longitude: -96.6853,
          order_index: 1,
          scheduled_time: '09:00',
          estimated_duration_min: 60,
          status: 'Pendente',
          photos: []
        },
        {
          stop_id: 'stop-5',
          route_id: 'route-2',
          pool_id: 'pool-4',
          pool_name: 'Residência Southlake Estates',
          customer_name: 'Dr. Michael Chen',
          customer_phone: '(817) 555-0123',
          address: '1204 Continental Ave, Southlake, TX 76092',
          latitude: 32.9412,
          longitude: -97.1342,
          order_index: 2,
          scheduled_time: '11:00',
          estimated_duration_min: 45,
          status: 'Pendente',
          photos: []
        }
      ]
    }
  ];
}

export function getFallbackTechnicians(): Technician[] {
  return [
    {
      id: 'tech-1',
      name: 'Tyler Brooks (DFW Senior Pool Tech)',
      phone: '(214) 555-7890',
      email: 'tyler@wandpool.com',
      avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      role: 'Senior Tech (Frisco & Plano)',
      assigned_routes_count: 1,
      active_stops_count: 3
    },
    {
      id: 'tech-2',
      name: 'Marcus Rodriguez (North DFW Tech)',
      phone: '(469) 555-3211',
      email: 'marcus@wandpool.com',
      avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      role: 'Route Tech (McKinney & Allen)',
      assigned_routes_count: 1,
      active_stops_count: 2
    },
    {
      id: 'tech-3',
      name: 'Jake Wilson (Dallas Tech)',
      phone: '(214) 555-6543',
      email: 'jake@wandpool.com',
      avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      role: 'Route Tech (Highland Park & Dallas)',
      assigned_routes_count: 0,
      active_stops_count: 0
    },
    {
      id: 'tech-4',
      name: 'Sarah Jenkins (West DFW Tech)',
      phone: '(817) 555-9012',
      email: 'sarah@wandpool.com',
      avatar_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      role: 'Route Tech (Southlake & Fort Worth)',
      assigned_routes_count: 0,
      active_stops_count: 0
    }
  ];
}

export function getFallbackTests(poolId: string): WaterTest[] {
  return [
    {
      id: `test-${poolId}-1`,
      pool_id: poolId,
      timestamp: new Date().toISOString(),
      ph: 7.4,
      free_chlorine: 3.5,
      combined_chlorine: 0.1,
      total_alkalinity: 90,
      calcium_hardness: 280,
      cyanuric_acid: 60,
      salt_ppm: 3200,
      temperature_c: 26.5,
      turbidity: 'Cristalina',
      lsi_score: 0.05,
      lsi_status: 'Equilibrada',
      technician_notes: 'Água em equilíbrio perfeito. LSI neutro e ideal.'
    }
  ];
}

export function getFallbackVisits(poolId: string): ServiceVisit[] {
  const now = new Date().toISOString();
  return [
    {
      id: `visit-${poolId}-1`,
      pool_id: poolId,
      visit_date: now,
      technician_name: 'Tyler Brooks (DFW Senior Pool Tech)',
      filter_pressure_psi: 16.5,
      backwash_performed: false,
      checklist_completed: [
        { id: 'c1', task_name: 'Escovação de paredes, degraus e spa', category: 'Limpeza Física', completed: true },
        { id: 'c2', task_name: 'Aspiração de fundo e recolhimento de folhas', category: 'Limpeza Física', completed: true },
        { id: 'c3', task_name: 'Limpeza de linha d’água e azulejos', category: 'Limpeza Física', completed: true },
        { id: 'c4', task_name: 'Limpeza dos cestos do skimmer e bomba', category: 'Casa de Máquinas', completed: true },
        { id: 'c5', task_name: 'Inspeção de manômetro do filtro e célula de sal', category: 'Casa de Máquinas', completed: true },
        { id: 'c6', task_name: 'Balanceamento químico e aplicação de dosagem', category: 'Química', completed: true }
      ],
      chemicals_added: [
        { chemical_name: 'Muriatic Acid 31.45%', amount: 16, unit: 'fl oz', reason: 'Ajuste de pH de 7.7 para 7.4' },
        { chemical_name: 'Sal para Piscina SWG', amount: 40, unit: 'lbs', reason: 'Manter salinidade em 3200 ppm' }
      ],
      photos: [
        {
          id: 'p1',
          photo_type: 'before',
          url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&auto=format&fit=crop&q=80',
          caption: 'Antes: Folhas acumuladas no fundo e skimmer pós-vento',
          timestamp: now
        },
        {
          id: 'p2',
          photo_type: 'after',
          url: 'https://images.unsplash.com/photo-1562778612-e1e0cda9915c?w=600&auto=format&fit=crop&q=80',
          caption: 'Depois: Água 100% cristalina, fundo aspirado e bordas limpas',
          timestamp: now
        }
      ],
      technician_notes: 'Pressão do filtro normal em 16.5 PSI. Cloro e pH balanceados.',
      customer_summary: 'Olá! A manutenção da sua piscina foi concluída com sucesso hoje. Água perfeitamente equilibrada e liberada para banho.',
      status: 'Concluído',
      door_hanger_sent: true,
      whatsapp_dispatched: true
    }
  ];
}

