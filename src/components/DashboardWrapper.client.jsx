// src/components/DashboardWrapper.client.jsx

import React from 'react';
import { AuthProvider } from './AuthContext.client.jsx';

import AdminDashboard from './AdminDashboard.jsx';
import CookDashboard from './CookDashboard.jsx';
import CashierDashboard from './CashierDashboard.jsx';
import WaiterDashboard from './WaiterDashboard.jsx';

// Cada página dice qué panel muestra; el rol solo decide si puede entrar
// (eso lo valida la página .astro). Así un dueño o administrador que abre
// /dashboard/cook ve la cocina y no el panel de administración.
const dashboards = {
  admin: AdminDashboard,
  cashier: CashierDashboard,
  cook: CookDashboard,
  waiter: WaiterDashboard,
};

const DashboardWrapper = ({ view, userRole }) => {
  const DashboardComponent = dashboards[view];

  if (!DashboardComponent) {
    return <p>Error: el panel '{view}' no existe.</p>;
  }

  return (
    <AuthProvider>
      <DashboardComponent userRole={userRole} />
    </AuthProvider>
  );
};

export default DashboardWrapper;
