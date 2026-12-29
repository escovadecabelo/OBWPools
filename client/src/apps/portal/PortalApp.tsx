import React, { useState, useEffect, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';
import type { Pool, WaterTest, ServiceVisit, Route } from '../../types/pool';
import {
  fetchPools,
  fetchPoolTests,
  fetchPoolVisits,
  createPoolApi,
  updatePoolApi,
  fetchRoutes,
  getInitialPoolsSync,
  getInitialRoutesSync,
  getStoredAuthToken
} from '../../services';
import { LoginScreen } from '../../features/auth/LoginScreen';
import { Navbar } from '../../components/layout/Navbar';
import { BottomNav } from '../../components/layout/BottomNav';
import { WelcomeScreen } from '../../components/layout/WelcomeScreen';
import { RouteManager } from '../../features/routes/RouteManager';
import { CustomerManager } from '../../features/pools/CustomerManager';
import { EditPoolModal } from '../../features/pools/EditPoolModal';
import { Dashboard } from '../../features/pools/Dashboard';
import { WaterLab } from '../../features/chemistry/WaterLab';
import { DosageCalculator } from '../../features/chemistry/DosageCalculator';
import { VolumeCalculator } from '../../features/chemistry/VolumeCalculator';
import { EquipmentManager } from '../../features/pools/EquipmentManager';
import { ServiceChecklist } from '../../features/pools/ServiceChecklist';
import { NewPoolModal } from '../../features/pools/NewPoolModal';
import { PoolHistoryModal } from '../../features/pools/PoolHistoryModal';
import { TruckInventory } from '../../features/operations/TruckInventory';
import { WorkOrderManager } from '../../features/operations/WorkOrderManager';
import { BillingManager } from '../../features/operations/BillingManager';
import { TeamManager } from '../../features/routes/TeamManager';
import { deductChemicalsFromTruck } from '../../lib/inventory';

export const PortalApp: React.FC = () => {
  const isNativeOrStandalone =
    Capacitor.isNativePlatform() || import.meta.env.VITE_APP_TARGET === 'portal';

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => Boolean(getStoredAuthToken()));

  const [pools, setPools] = useState<Pool[]>(() => getInitialPoolsSync());
  const [routes, setRoutes] = useState<Route[]>(() => getInitialRoutesSync());
  const [selectedPool, setSelectedPool] = useState<Pool | null>(() => getInitialPoolsSync()[0] || null);
  const [editingPool, setEditingPool] = useState<Pool | null>(null);
  const [historyPool, setHistoryPool] = useState<Pool | null>(null);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [latestTest, setLatestTest] = useState<WaterTest | undefined>(undefined);
  const [latestVisit, setLatestVisit] = useState<ServiceVisit | undefined>(undefined);
  const [dosageInitialParams, setDosageInitialParams] = useState<any>(undefined);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    async function loadData() {
      try {
        const [poolsData, routesData] = await Promise.all([
          fetchPools(),
          fetchRoutes()
        ]);
        if (cancelled) return;
        if (poolsData.length > 0) {
          setPools(poolsData);
          setSelectedPool(prev => prev || poolsData[0]);
        }
        if (routesData.length > 0) {
          setRoutes(routesData);
        }
      } catch (err) {
        console.error('[PortalApp] Erro ao sincronizar dados do portal:', err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadData();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!selectedPool) return;
    async function loadPoolDetails() {
      const tests = await fetchPoolTests(selectedPool!.id);
      if (tests && tests.length > 0) {
        setLatestTest(tests[0]);
      } else {
        setLatestTest(undefined);
      }

      const visits = await fetchPoolVisits(selectedPool!.id);
      if (visits && visits.length > 0) {
        setLatestVisit(visits[0]);
      } else {
        setLatestVisit(undefined);
      }
    }
    loadPoolDetails();
  }, [selectedPool]);

  const handleCreatePool = async (newPool: Pool) => {
    setPools(prev => [newPool, ...prev]);
    setSelectedPool(newPool);
    await createPoolApi(newPool);
    setActiveTab('routes');
  };

  const handleUpdatePool = async (updated: Pool) => {
    setPools(prev => prev.map(p => p.id === updated.id ? updated : p));
    if (selectedPool && selectedPool.id === updated.id) {
      setSelectedPool(updated);
    }
    await updatePoolApi(updated);
  };

  const handleOpenEditModal = (poolToEdit: Pool) => {
    setEditingPool(poolToEdit);
    setIsEditModalOpen(true);
  };

  const handleTestSaved = (newTest: WaterTest) => {
    setLatestTest(newTest);
  };

  const handleVisitRecorded = (newVisit: ServiceVisit) => {
    setLatestVisit(newVisit);
    if (newVisit.chemicals_added && newVisit.chemicals_added.length > 0) {
      deductChemicalsFromTruck(newVisit.technician_name, newVisit.chemicals_added);
    }
  };

  const handleGoToDosage = (params: { ph: number; fc: number; ta: number; ch: number; cya: number; salt: number }) => {
    setDosageInitialParams(params);
    setActiveTab('dosage');
  };

  const returnToSite = useCallback(() => {
    window.location.assign('/');
  }, []);

  const handleApplyVolume = (liters: number, gallons: number) => {
    if (!selectedPool) return;
    const updated = { ...selectedPool, volume_liters: liters, volume_gallons: gallons };
    handleUpdatePool(updated);
  };

  const handleUpdatePsi = (newPsi: number) => {
    if (!selectedPool) return;
    const updated = { ...selectedPool, current_filter_psi: newPsi };
    handleUpdatePool(updated);
  };

  if (!isAuthenticated) {
    return <LoginScreen onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  if (loading || !selectedPool) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        color: '#00f2fe'
      }}>
        <div style={{
          width: 50,
          height: 50,
          borderRadius: '50%',
          border: '3px solid rgba(0, 242, 254, 0.2)',
          borderTopColor: '#00f2fe',
          animation: 'spin 1s linear infinite'
        }} />
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Iniciando OBW Pools Route & Chemistry Engine...</h2>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', paddingBottom: '70px' }}>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        pools={pools}
        selectedPool={selectedPool}
        onSelectPool={setSelectedPool}
        onNewPoolClick={() => setIsModalOpen(true)}
        onBackToLanding={isNativeOrStandalone ? undefined : returnToSite}
      />

      <main style={{ maxWidth: 1400, width: '100%', margin: '0 auto', padding: '16px 16px 40px', flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {activeTab === 'home' && (
          <WelcomeScreen
            pools={pools}
            routes={routes}
            onNavigate={setActiveTab}
            onSelectPool={setSelectedPool}
          />
        )}

        {activeTab === 'routes' && (
          <RouteManager
            onSelectPoolForLab={(poolId) => {
              const p = pools.find(item => item.id === poolId);
              if (p) setSelectedPool(p);
              setActiveTab('lab');
            }}
          />
        )}

        {activeTab === 'team' && (
          <TeamManager
            onNavigateToRoute={() => setActiveTab('routes')}
          />
        )}

        {activeTab === 'inventory' && <TruckInventory />}
        {activeTab === 'work_orders' && <WorkOrderManager />}
        {activeTab === 'billing' && <BillingManager />}

        {activeTab === 'clients' && (
          <CustomerManager
            pools={pools}
            onSelectPool={setSelectedPool}
            onEditPool={handleOpenEditModal}
            onViewHistory={(pool) => {
              setHistoryPool(pool);
              setIsHistoryModalOpen(true);
            }}
            onNewPoolClick={() => setIsModalOpen(true)}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'dashboard' && (
          <Dashboard
            pool={selectedPool}
            latestTest={latestTest}
            latestVisit={latestVisit}
            onNavigate={setActiveTab}
            onQuickDoorHanger={() => setActiveTab('service')}
            onViewHistory={() => {
              setHistoryPool(selectedPool);
              setIsHistoryModalOpen(true);
            }}
          />
        )}

        {activeTab === 'lab' && (
          <WaterLab
            pool={selectedPool}
            onTestSaved={handleTestSaved}
            onGoToDosage={handleGoToDosage}
          />
        )}

        {activeTab === 'dosage' && (
          <DosageCalculator
            pool={selectedPool}
            initialParams={dosageInitialParams}
          />
        )}

        {activeTab === 'volume' && (
          <VolumeCalculator
            pool={selectedPool}
            onApplyVolume={handleApplyVolume}
          />
        )}

        {activeTab === 'equipment' && (
          <EquipmentManager
            pool={selectedPool}
            onUpdatePsi={handleUpdatePsi}
          />
        )}

        {activeTab === 'service' && (
          <ServiceChecklist
            pool={selectedPool}
            onVisitRecorded={handleVisitRecorded}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onBackToLanding={isNativeOrStandalone ? undefined : returnToSite}
        pools={pools}
        selectedPool={selectedPool}
        onSelectPool={setSelectedPool}
        onNewPoolClick={() => setIsModalOpen(true)}
      />

      <NewPoolModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreatePool}
      />

      <EditPoolModal
        pool={editingPool}
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingPool(null);
        }}
        onSave={handleUpdatePool}
      />

      <PoolHistoryModal
        pool={historyPool || selectedPool}
        isOpen={isHistoryModalOpen}
        onClose={() => {
          setIsHistoryModalOpen(false);
          setHistoryPool(null);
        }}
        onNewVisitClick={(poolId) => {
          const p = pools.find(i => i.id === poolId);
          if (p) setSelectedPool(p);
          setActiveTab('service');
        }}
      />
    </div>
  );
};

export default PortalApp;
