/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sidebar, Header, ViewType } from './components/Layout';
import { DashboardView } from './views/DashboardView';
import { OrderEntryView } from './views/OrderEntryView';
import { CustomersView } from './views/CustomersView';
import { InventoryView } from './views/InventoryView';
import { ReportsView } from './views/ReportsView';
import { SettingsView } from './views/SettingsView';
import { ServicesView } from './views/ServicesView';

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'orders':
        return <OrderEntryView />;
      case 'customers':
        return <CustomersView />;
      case 'inventory':
        return <InventoryView />;
      case 'services' as any:
        return <ServicesView />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  const getTitle = () => {
    return activeView.charAt(0).toUpperCase() + activeView.slice(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      
      <main className="pl-64 flex flex-col min-h-screen">
        <Header viewTitle={getTitle()} />
        
        <div className="flex-1 mt-16 p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </div>
      </main>
    </div>
  );
}
