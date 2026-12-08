# 🎨 Resttematic — Van Gogh Et Fusion

Sistema web para un **restaurante temático inspirado en Vincent van Gogh**: página pública con carta y reservas en línea, y paneles internos para cada rol del equipo (administración, mozos, cocina y caja).

**🔗 Demo:** [resttematic.vercel.app](https://resttematic.vercel.app)

![Astro](https://img.shields.io/badge/Astro-5-BC52EE?logo=astro&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Express-Node.js-339933?logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

---

## 📸 Capturas

| Inicio | Carta |
| :---: | :---: |
| ![Página de inicio](docs/screenshots/inicio.jpg) | ![Carta del restaurante](docs/screenshots/carta.jpg) |
| **Reservas en línea** | **Acceso del personal** |
| ![Formulario de reservas](docs/screenshots/reservas.jpg) | ![Inicio de sesión](docs/screenshots/login.jpg) |

---

## 💡 El problema y la solución

En un restaurante, caja, cocina y mozos suelen coordinarse con papeles: se pierden comandas, las mesas se asignan dos veces y nadie sabe cuánto se vendió hasta cerrar el día.

**Resttematic** conecta a todo el equipo en una sola aplicación: el cliente reserva desde la web, el mozo crea el pedido, la cocina lo ve al instante, la caja cobra y emite la boleta, y el administrador sigue las ventas en gráficos.

```
Cliente ──reserva──▶ Web pública
                          │
Mozo ──crea pedido──▶  API REST (Express + JWT) ──▶ MongoDB
                          │
        Cocina ◀── comandas actualizadas automáticamente
        Caja   ◀── cobro, boleta y confirmación de reservas
        Admin  ◀── ventas, usuarios y menú
```

---

## ✨ Funcionalidades

### Sitio público
- Página temática con obras de Van Gogh, carrusel de pinturas y **modelo 3D** interactivo (Three.js).
- **Cartas** por categoría (desayunos, almuerzos, cenas, bebidas y postres) con visor de PDF.
- **Reservas en línea**: fecha, hora, número de personas y elección de mesa disponible.

### Paneles internos (por rol)
| Rol | Qué puede hacer |
| --- | --- |
| **Dueño / Administrador** | Resumen del día, reporte de ventas por rango de fechas con gráficos (Chart.js), gestión de usuarios y del menú. |
| **Mesero** | Estado de las mesas, reservas confirmadas del día, crear y seguir sus pedidos. |
| **Cocinero** | Comandas pendientes y en preparación, actualizadas automáticamente. |
| **Caja** | Pedidos por cobrar y pagados, boleta, métodos de pago (efectivo, Yape, Plin, tarjeta) y confirmación de pagos de reservas. |

### Seguridad
- Autenticación con **JWT** (8 h) y contraseñas cifradas con **bcrypt**.
- Autorización por rol en cada ruta protegida de la API.
- **Límite de intentos** (express-rate-limit): 5 inicios de sesión fallidos cada 15 minutos y 10 reservas por hora por IP, contra fuerza bruta y spam.

---

## 🛠️ Stack

| Capa | Tecnología |
| --- | --- |
| Frontend | Astro 5 · React 19 (islas) · Tailwind CSS · Three.js / React Three Fiber · Chart.js · Swiper |
| Backend | Node.js · Express (función serverless en Vercel) · JWT · bcrypt |
| Base de datos | MongoDB con Mongoose |
| Despliegue | Vercel |

---

## 📂 Estructura

```text
├── api/                     # Backend: API REST (Express) como función serverless
│   ├── [...catchall].js     # Rutas: login, usuarios, menú, mesas, pedidos, reservas, ventas
│   ├── auth.js              # Middleware JWT + control de roles
│   ├── mongoose.js          # Conexión a MongoDB
│   └── models/              # User, MenuItem, Table, Order, Reservation
├── src/
│   ├── pages/               # Inicio, carta, login y dashboards por rol
│   ├── components/          # Dashboards (React), formularios, modales, modelo 3D
│   ├── layouts/             # Layout general, layout de dashboard y AuthGuard
│   └── data/                # Datos de la carta, pinturas y reseñas
├── public/                  # Imágenes y PDFs de las cartas
└── docs/screenshots/        # Capturas usadas en este README
```

---

## 🚀 Cómo ejecutarlo

**Requisitos:** Node.js 18+ y una base de datos MongoDB (local o [MongoDB Atlas](https://www.mongodb.com/atlas)).

```bash
git clone https://github.com/CARLOS-FATE/Resttematic.git
cd Resttematic
npm install
cp .env.example .env   # y completa los valores
npm run dev            # http://localhost:4321
```

### Variables de entorno

| Variable | Descripción |
| --- | --- |
| `MONGODB_URI` | Cadena de conexión de MongoDB |
| `JWT_SECRET` | Clave para firmar los tokens de sesión (usa una cadena larga y aleatoria) |

### Scripts

| Comando | Acción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compila el sitio para producción |
| `npm run preview` | Previsualiza la compilación |

---

## 🔌 API (resumen)

| Recurso | Endpoints |
| --- | --- |
| Autenticación | `POST /api/login` |
| Usuarios | `GET/POST /api/users` · `PUT/DELETE /api/users/:id` |
| Menú | `GET/POST /api/menu` · `PUT/DELETE /api/menu/:id` |
| Mesas | `GET/POST /api/tables` · `PUT/DELETE /api/tables/:id` · `PUT /api/tables/:id/status` · `GET /api/tables/available` · `GET /api/tables/public` |
| Pedidos | `POST /api/orders` · `PUT/DELETE /api/orders/:id` · `GET /api/orders/my-orders` · `GET /api/orders/all` · `PUT /api/orders/:id/status` · `PUT /api/orders/:id/paid` |
| Reservas | `POST /api/reservations` · `GET /api/reservations/confirmed-for-today` · `GET /api/reservations/pending-payment` · `GET /api/reservations/all-active` · `PUT /api/reservations/:id/confirm-payment-with-details` |
| Ventas | `GET /api/sales/daily` · `GET /api/sales/daily-range` |
| Mantenimiento | `GET /api/maintenance/fix-indexes` (solo dueño o administrador) |

Las rutas protegidas esperan el token en la cabecera `x-auth-token`.

---

## 👤 Autor

**Carlos Ramirez** — Full Stack Developer

[Portafolio](https://carlos-ramirez.vercel.app) · [LinkedIn](https://www.linkedin.com/in/carlos-ramirez-otiniano/) · [GitHub](https://github.com/CARLOS-FATE)
