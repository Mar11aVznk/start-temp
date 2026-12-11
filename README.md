# Start Template

## Projektbeskrivning

Detta är en återanvändbar startmall för nya Next.js-projekt.

Projektet innehåller databaskoppling, autentisering och en enkel användardashboard. Mallen kan användas som grund för framtida projekt.

## Tekniker

- **Next.js 16** – ramverk för applikationen.
- **React 19** – bygger användargränssnittet.
- **TypeScript** – JavaScript med typer.
- **Tailwind CSS 4** – styling.
- **shadcn/ui** – UI-komponenter.
- **PostgreSQL 17** – databas.
- **Docker** – kör databasen i en container.
- **Drizzle ORM** – kommunikation med databasen.
- **Better Auth** – registrering och inloggning.

## Installation och start

### 1. Installera paket

```bash
npm install
```

### 2. Starta databasen

Kontrollera att Docker Desktop är igång.

```bash
docker compose up -d
```

Detta startar PostgreSQL i en Docker-container.

### 3. Kontrollera miljövariabler

Projektet använder en `.env`-fil för inställningar.

Viktiga variabler:

- `DATABASE_URL` – anslutning till PostgreSQL.
- `BETTER_AUTH_URL` – applikationens URL.

Exempel på databasanslutning för lokal utveckling:

```env
DATABASE_URL=postgres://app_user:app_password@localhost:5432/app_db
BETTER_AUTH_URL=http://localhost:3000
```

Använd projektets befintliga `.env`-fil och dela aldrig dess hemliga värden.

### 4. Kör databasmigreringar

```bash
npx drizzle-kit migrate
```

Detta tillämpar befintliga migreringar i databasen.

### 5. Starta applikationen

```bash
npm run dev
```

Öppna sedan:

http://localhost:3000

## Projektets funktioner

- Registrering med e-post och lösenord.
- Inloggning och utloggning.
- Skyddad Dashboard för inloggade användare.
- Visar information om den inloggade användaren.
- Databaskoppling med PostgreSQL och Drizzle ORM.
- Autentisering med Better Auth.

## Viktiga filer och mappar

| Fil / mapp | Funktion |
|---|---|
| `app/login/` | Inloggningssida |
| `app/register/` | Registreringssida |
| `app/dashboard/` | Skyddad Dashboard och Logout |
| `app/api/auth/` | Better Auth API |
| `app/api/profile/` | API för användarprofil |
| `db/schema.ts` | Databastabeller |
| `db/index.ts` | Databaskoppling |
| `lib/auth.ts` | Better Auth-konfiguration |
| `lib/auth-client.ts` | Auth-klient |
| `drizzle/` | Databasmigreringar |
| `docker-compose.yml` | PostgreSQL-konfiguration |
| `.env` | Miljövariabler |

## Viktiga kommandon

| Kommando | Beskrivning |
|---|---|
| `npm run dev` | Startar utvecklingsservern |
| `npm run build` | Bygger projektet för produktion |
| `npm run start` | Startar produktionsservern efter build |
| `npm run lint` | Kontrollerar kod med ESLint |
| `docker compose up -d` | Startar databasen |
| `docker compose down` | Stoppar och tar bort containern |
| `npx drizzle-kit generate` | Skapar nya migreringsfiler |
| `npx drizzle-kit migrate` | Kör databasmigreringar |
| `npx drizzle-kit studio` | Öppnar Drizzle Studio |

## Databas

- Databastyp: PostgreSQL 17
- Container: `start_temp_db`
- Databas: `app_db`
- Användare: `app_user`
- Port: `5432`

Databasen använder en Docker-volym (`postgres_data`) för att spara data även när containern stoppas.

## Produktionsstart

För att testa produktionsversionen lokalt:

```bash
npm run build
npm run start
```

Applikationen startar då i produktionsläge på port 3000.

---

**Kom ihåg:** Starta Docker och databasen innan du startar applikationen. Kontrollera också att `.env` innehåller rätt inställningar.