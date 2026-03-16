# METRIC Sportify

Plataforma full-stack para gestion de jugadores, equipos, rendimiento deportivo, nutricion y salud fisica.

## Stack

- Backend: Ruby on Rails 7 API, PostgreSQL, JWT, Active Storage, Rack::Attack, RSpec
- Frontend: React 18, TypeScript, Vite, React Router, TailwindCSS, React Query, Zustand, Recharts

## Estructura

- [backend](/Users/emilianojofrevasquez/Projects/Alquemix/Sportify/backend)
- [frontend](/Users/emilianojofrevasquez/Projects/Alquemix/Sportify/frontend)

## Desarrollo local recomendado

El proyecto ahora usa un PostgreSQL aislado por Docker en `localhost:54329`, para que no se mezcle con otras bases locales.

### Primer arranque

```bash
./bin/setup
```

Este comando:

- crea `backend/.env` y `frontend/.env` si faltan
- levanta PostgreSQL del proyecto con Docker
- prepara y siembra la base de datos
- deja listas las dependencias necesarias

### Arranque diario

```bash
./bin/dev
```

Esto levanta:

- backend Rails en `http://localhost:3000`
- frontend Vite en `http://localhost:5173`

### Solo base de datos

```bash
./bin/start-db
```

### Credenciales demo

- `admin@metric.local` / `Password123!`
- `nutrition@metric.local` / `Password123!`
- `medical@metric.local` / `Password123!`
- `coach1@metric.local` / `Password123!`
- `player1@metric.local` / `Password123!`

### Conexion a PostgreSQL

- Host: `localhost`
- Port: `54329`
- User: `postgres`
- Password: `postgres`
- Database: `sportify_development`

Tambien puedes entrar al contenedor con:

```bash
docker compose exec postgres psql -U postgres -d sportify_development
```

## MVP incluido

- Autenticacion JWT con refresh token
- Roles base: admin, coach, player, nutritionist, medical_staff
- CRUD/API para usuarios, jugadores, equipos, partidos, evaluaciones, planes, entrenamientos y lesiones
- Dashboard, login, perfil, resultados, estado fisico, nutricion, reportes, usuarios y ajustes
- Seeds realistas para equipos, jugadores, partidos, evaluaciones y lesiones
- Base de RSpec y workflow de CI

## Notas

- El backend usa `json` en snake_case; el frontend consume esa forma nativamente.
- La exportacion PDF/Excel no esta implementada aun; los reportes del MVP se exponen como vistas JSON listas para evolucionar.
- Para Active Storage en desarrollo se usa almacenamiento local.
- Si quieres reiniciar todo desde cero, puedes borrar el volumen con `docker compose down -v` y luego correr `./bin/setup`.
