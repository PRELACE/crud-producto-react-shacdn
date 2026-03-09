# CRUD de Gestión de Productos

Aplicación full-stack con backend Express/TypeScript, frontend React/Vite y base de datos PostgreSQL.

## Requisitos previos

- **Node.js** (v18 o superior)
- **PostgreSQL** (solo si no usas Docker)
- **Docker y Docker Compose** (solo si usas Docker)

---

## Ejecución del proyecto

### Opción 1: Con Docker (PostgreSQL + pgAdmin)

1. **Levantar PostgreSQL y pgAdmin:**
   ```bash
   docker-compose up -d
   ```

2. **Acceder a pgAdmin:**
   - URL: http://localhost:5050
   - Email: `admin@admin.com`
   - Contraseña: `admin123`

3. **Conectar pgAdmin a PostgreSQL:**
   - Crear nuevo servidor:
   - **Host:** `postgres` (o `host.docker.internal` en Windows/Mac)
   - **Puerto:** 5432
   - **Usuario:** postgres
   - **Contraseña:** 123456
   - **Base de datos:** postgres

   > Si pgAdmin corre dentro de Docker, usa `postgres` como host (nombre del servicio).
   > Si usas pgAdmin fuera de Docker, usa `localhost`.

4. **Crear la tabla `products`** (si no existe):
   - Ejecutar en Query Tool:
   ```sql
   CREATE TABLE IF NOT EXISTS products (
     id SERIAL PRIMARY KEY,
     name TEXT NOT NULL,
     description TEXT,
     price NUMERIC NOT NULL,
     image TEXT
   );
   ```
   - Si la tabla ya existía sin `image`, ejecuta: `ALTER TABLE products ADD COLUMN IF NOT EXISTS image TEXT;`

5. **Configurar el backend** para usar Docker:
   - Copiar variables en `backend/.env`:
   ```env
   DB_USER=postgres
   DB_HOST=localhost
   DB_PASSWORD=123456
   DB_NAME=postgres
   DB_PORT=5432
   ```
   - Con Docker, PostgreSQL está en `localhost` en el puerto 5432, así que la configuración es la misma.

6. **Instalar dependencias e iniciar el backend:**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   npm run dev
   ```

7. **En otra terminal, instalar dependencias e iniciar el frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

8. **Abrir la aplicación:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

---

### Opción 2: Sin Docker

1. **Instalar y ejecutar PostgreSQL** en tu máquina local (puerto 5432).

2. **Crear la base de datos y la tabla:**
   - En `psql` o cualquier cliente:
   ```sql
   CREATE TABLE products (
     id SERIAL PRIMARY KEY,
     name TEXT NOT NULL,
     description TEXT,
     price NUMERIC NOT NULL,
     image TEXT
   );
   ```

3. **Configurar el backend:**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   ```
   - Editar `backend/.env` si tu PostgreSQL usa usuario, contraseña o base de datos distintos.

4. **Iniciar el backend:**
   ```bash
   npm run dev
   ```

5. **En otra terminal, iniciar el frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

6. **Abrir la aplicación:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

---

## Ejecución en la nube (Cloud, Codespaces, GitPod, etc.)

Cuando trabajas en un entorno remoto (GitHub Codespaces, GitPod, servidor cloud), la app debe estar accesible desde Internet.

### 1. Configuración ya aplicada

- **Frontend (Vite):** `host: true` → escucha en todas las interfaces.
- **Backend (Express):** escucha en `0.0.0.0` → acepta conexiones externas.

### 2. Port forwarding (Codespaces / Cursor / VS Code)

1. Ejecuta `docker-compose up -d`, luego `npm run dev` en **backend** y **frontend**.
2. Abre el panel **Ports** (Puertos).
3. Los puertos 3000 y 5173 se mostrarán automáticamente.
4. Haz clic derecho en el puerto → **"Port Visibility"** → **"Public"**.
5. Abre el enlace que aparece (por ejemplo, `https://xxxxx-5173.preview.app.github.dev`).

### 3. Usar la URL pública del backend en el frontend

En la nube, el frontend debe llamar a la **URL pública** del backend, no a `localhost`.

**En el directorio `frontend/`, crea `.env`:**

```env
# Sustituye por la URL pública del puerto 3000 que te dé Codespaces/GitPod
VITE_API_URL=https://tu-workspace-3000.preview.app.github.dev
```

Reinicia el frontend (`npm run dev`) para que tome la variable.

### 4. Origen de la URL del backend

- **GitHub Codespaces:** Panel Ports → puerto 3000 → clic en el icono de globo o "Open in Browser". Copia esa URL.
- **GitPod:** se generan URLs como `https://3000-nombre-workspace.ws.gitpod.io`.

---

## Resumen de comandos

| Acción        | Backend       | Frontend      |
|---------------|---------------|---------------|
| Instalar      | `npm install` | `npm install` |
| Desarrollo    | `npm run dev` | `npm run dev` |
| Build         | `npm run build` | `npm run build` |
| Producción    | `npm start`   | `npm run preview` |

## Puertos

| Servicio  | Puerto |
|-----------|--------|
| Frontend  | 5173   |
| Backend   | 3000   |
| PostgreSQL| 5432   |
| pgAdmin   | 5050   |

## Estructura del proyecto

```
crud/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── db.ts
│   │   └── index.ts
│   ├── init.sql
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml
└── README.md
```
