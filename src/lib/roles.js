// Página de inicio de cada rol después de iniciar sesión
const HOME_BY_ROLE = {
  dueno: '/dashboard/admin',
  administrador: '/dashboard/admin',
  mesero: '/dashboard/waiter',
  caja: '/dashboard/cashier',
  cocinero: '/dashboard/cook',
};

export const normalizeRole = (role = '') =>
  role.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// Si el rol es desconocido, vuelve al login para evitar errores
export const dashboardFor = (role) => HOME_BY_ROLE[normalizeRole(role)] ?? '/login';
