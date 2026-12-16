# Intelligent Satellites Frontend

The frontend is a React dashboard for the **Radiation-Robust Intelligent
Satellites** project. It provides the navigation and initial screens for
wildfire monitoring, radiation fault experiments, protection comparisons, and
experiment history.

The frontend is a separate Vite application in this directory. It can start
without the Python backend, but model status and image predictions require the
FastAPI service and its TensorFlow Lite model.

## Contents

- [Technology](#technology)
- [Current capabilities and limitations](#current-capabilities-and-limitations)
- [Routes](#routes)
- [Project structure](#project-structure)
- [Requirements](#requirements)
- [Install and run](#install-and-run)
- [Environment variables](#environment-variables)
- [Backend integration](#backend-integration)
- [Data contracts](#data-contracts)
- [Styling](#styling)
- [Quality checks and production build](#quality-checks-and-production-build)
- [Development conventions](#development-conventions)
- [Troubleshooting](#troubleshooting)

## Technology

| Technology                | Purpose                                        |
| ------------------------- | ---------------------------------------------- |
| React and TypeScript      | User interface and typed application code      |
| Vite                      | Development server and production bundler      |
| Tailwind CSS v4           | Utility styling and project color tokens       |
| React Router              | Client-side page navigation                    |
| Axios                     | Shared HTTP client for the API                 |
| Recharts                  | Charts for future model and experiment results |
| Leaflet and React Leaflet | Maps for future wildfire detections            |
| Lucide React              | Interface icons                                |
| ESLint and Prettier       | Linting and formatting                         |

Dependencies and runnable commands are declared in `package.json`; exact
installed dependency versions are recorded in `package-lock.json`.

## Current capabilities and limitations

The current application provides:

- A responsive dashboard layout with a collapsible desktop sidebar, mobile
  navigation drawer, grouped routes, and an active-page header.
- An overview page that reads the loaded model's metadata from the backend.
- A backend-capabilities panel describing health checks, model metadata, and
  image inference, with a shortcut to image analysis.
- Local image upload and preview, with user-triggered wildfire classification
  through the backend's TensorFlow Lite inference route.
- Prediction output showing the returned class, confidence, wildfire
  probability, and model name.
- A live backend status indicator in the dashboard header; click it to retry
  the health check.
- A local fault-configuration form for bit-flip probabilities, bit positions,
  injection mode, protection technique, and random seed.
- Clearly labeled future-layout previews for simulation results, protection
  comparisons, and experiment history. Preview rows and metrics are visual
  placeholders, not generated or measured data.
- Shared TypeScript types and Axios helpers for health, model metadata, and
  image prediction.
- A development proxy for requests under `/api`.

Wildfire predictions are computed by the backend model; the browser does not
fabricate results. Fault-injection settings remain local because the backend
does not yet expose an experiment endpoint. The frontend does not persist
experiments or display measured metrics. Recharts and Leaflet are installed
for future work; no result charts or interactive detection map are implemented.

## Routes

| URL            | Page                  | Purpose                                      |
| -------------- | --------------------- | -------------------------------------------- |
| `/`            | Overview              | Project status and backend capabilities      |
| `/monitoring`  | Wildfire Monitoring   | Upload and classify images with the AI model |
| `/simulator`   | Fault Simulator       | Fault controls and future results preview    |
| `/protection`  | Protection Comparison | Future comparison chart and metrics preview  |
| `/experiments` | Experiment History    | Future experiment log and table preview      |

Unknown routes redirect to `/`. Routes are declared in `src/app/App.tsx`; each
screen lives with its feature under `src/features/`.

## Project structure

```text
frontend/
├── public/                 Static files served as-is
├── src/
│   ├── app/                Router and application composition
│   │   └── App.tsx
│   ├── assets/             Imported images, logos, and other assets
│   ├── components/
│   │   ├── charts/         Shared chart components (reserved)
│   │   ├── common/         Reusable interface elements
│   │   ├── layout/         Dashboard shell, sidebar, and navigation model
│   │   └── maps/           Shared map components (reserved)
│   ├── features/           Route-level screens grouped by product area
│   │   ├── experiment-history/
│   │   ├── fault-simulator/
│   │   ├── overview/
│   │   ├── protection-comparison/
│   │   └── wildfire-monitoring/
│   ├── hooks/              Reusable React hooks (reserved)
│   ├── main.tsx            Vite/React entry point
│   ├── services/           API and external-service clients
│   ├── styles/             Global stylesheet and Tailwind theme
│   │   └── index.css
│   ├── types/              Shared TypeScript data contracts
│   ├── utils/              Shared formatting and calculation helpers
├── .env.example            Safe environment-variable template
├── .vscode/                Frontend workspace editor settings
├── eslint.config.js        ESLint configuration
├── index.html              Vite HTML entry point
├── package.json            Dependencies and scripts
├── package-lock.json       Reproducible dependency lockfile
├── tsconfig*.json          TypeScript project configuration
└── vite.config.ts          Vite, React, Tailwind, and API proxy setup
```

The `charts`, `maps`, `hooks`, and `utils` directories are reserved for later
implementation. Each `features/<feature>/` directory owns that product area’s
route-level screen and can contain feature-specific components or logic as it
grows. Shared components, services, and types stay outside feature folders.
Tooling configuration files stay at the frontend root because Vite, npm,
TypeScript, and ESLint discover their configuration there.

## Requirements

- Node.js and npm.
- A modern browser.
- Optional: Python and the backend dependencies to run the FastAPI service.

Run the frontend commands from this directory. In PowerShell, navigate from the
repository root with:

```powershell
Set-Location .\frontend
```

## Install and run

Install the exact dependency versions from the lockfile:

```powershell
npm ci
```

Start the development server:

```powershell
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Vite is configured to use
port `5173` with `strictPort`; if that port is occupied, the server exits
instead of silently choosing another port.

The frontend runs independently. Without the backend, its pages still load,
but the status indicator reports offline, model details are unavailable, and
image predictions display the API error.

### Optional: run the FastAPI backend

From the repository root, create and activate a virtual environment, then
install the backend requirements:

```powershell
Set-Location .\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Keep the backend running in a separate terminal. It requires the model artifact
at `AI/models/quantized/mobilenetv2_wildfire_int8.tflite`. Available routes are
`/api/health`, `/api/model/info`, and `POST /api/predict` (multipart field
`file`). The Vite proxy forwards frontend requests beginning with `/api` to
this service.

## Environment variables

Copy the example file to create a local environment file:

```powershell
Copy-Item .env.example .env
```

| Variable            | Example                                   | Purpose                                                                |
| ------------------- | ----------------------------------------- | ---------------------------------------------------------------------- |
| `VITE_API_BASE_URL` | `/api`                                    | Base URL used by the Axios client. Defaults to `/api` if unset.        |
| `VITE_APP_NAME`     | `Radiation-Robust Intelligent Satellites` | Reserved application-name setting; it is not currently read by the UI. |

Vite embeds variables prefixed with `VITE_` into browser-visible code. Do not
put passwords, private API keys, or other secrets in these variables. The local
`.env` file is ignored by Git; `.env.example` is safe to commit.

## Backend integration

`src/services/api.ts` creates the shared Axios client. It sets the API base URL,
a 30-second request timeout, and an `Accept: application/json` header. It calls
these implemented backend endpoints:

| Service key | Path              |
| ----------- | ----------------- |
| `health`    | `GET /health`     |
| `modelInfo` | `GET /model/info` |
| `predict`   | `POST /predict`   |

With the default base URL, these resolve beneath `/api`. The development proxy
in `vite.config.ts` forwards `/api` requests to `http://127.0.0.1:8000` and
preserves the path. For example, `/api/health` is sent to the backend's
`/api/health` route.

`predictWildfire(file, signal)` sends the selected image as multipart form data
and supports request cancellation. Predictions return class, confidence,
wildfire probability, and model name; confidence and probability are expressed
as percentages from 0 to 100. The model-info route returns the loaded model's
name, architecture, precision, file size, and training state.

Fault injection, experiment history, and protection comparison routes are not
implemented. The frontend keeps simulation execution disabled rather than
submitting to nonexistent routes.

The proxy is a development-server feature, not a production proxy. In
production, configure a reverse proxy or set `VITE_API_BASE_URL` to the
appropriate public API base URL and configure the backend's CORS policy as
needed. Never expose a private backend credential in frontend configuration.

## Data contracts

Shared interfaces and union types live in `src/types/index.ts`:

- `Classification`: `normal`, `smoke`, or `fire`.
- `ModelPrecision`: `FP32` or `INT8`.
- `ProtectionTechnique`: no protection, weight clipping, or redundancy.
- `FaultInjectionMode`: random or targeted injection.
- `ModelInfo`: model name, architecture, precision, size, and training state.
- `WildfirePrediction`: predicted class, confidence, wildfire probability, and
  model name, as returned by `POST /api/predict`.
- `DetectionResult`: image classification, confidence, timestamp, and optional
  coordinates.
- `ExperimentConfig`: model, bit-flip probability/positions, affected layers,
  injection mode, protection technique, and random seed.
- `PerformanceMetrics` and `ExperimentResult`: evaluation metrics and
  experiment execution state.

`WildfirePrediction` confidence and wildfire probability values are percentages
from `0` to `100`. Other metric types represent proportions from `0` to `1`.
Interfaces describe expected data shapes but do not validate API responses at
runtime.

## Styling

Tailwind CSS v4 is enabled through `@tailwindcss/vite` in `vite.config.ts`.
`src/styles/index.css` imports Tailwind and declares the project color tokens:

| Token              | Color     | Use                        |
| ------------------ | --------- | -------------------------- |
| `space-950`        | `#080d19` | Deep-space page background |
| `space-900`        | `#101827` | Main panels                |
| `space-800`        | `#1c293b` | Raised surfaces            |
| `space-700`        | `#2d3b50` | Borders                    |
| `satellite-blue`   | `#38bdf8` | Primary accent             |
| `satellite-green`  | `#34d399` | Healthy status             |
| `satellite-orange` | `#fb923c` | Warning/status             |
| `satellite-red`    | `#f87171` | Fire/critical status       |

Prefer these tokens and existing Tailwind patterns for new interface work.

## Quality checks and production build

Run the available scripts from `frontend/`:

| Command                | Purpose                                      |
| ---------------------- | -------------------------------------------- |
| `npm run typecheck`    | Type-check the TypeScript projects           |
| `npm run lint`         | Run ESLint                                   |
| `npm run format`       | Format supported project files with Prettier |
| `npm run format:check` | Check formatting without modifying files     |
| `npm run build`        | Type-check and create the production bundle  |
| `npm run preview`      | Serve the built bundle locally               |

Create and preview a production build:

```powershell
npm run build
npm run preview
```

Vite writes production assets to `dist/`. Deploy the contents of that directory
to a static host. Because the application uses `BrowserRouter`, configure the
production host to serve `index.html` for client-side routes such as
`/monitoring` and `/experiments`. Configure production API routing separately;
the Vite development proxy is not included in the build.

There is currently no automated test script in `package.json`.

## Development conventions

- Keep route screens grouped in `src/features/<feature>/` and register their
  URLs in `src/app/App.tsx`.
- Put reusable UI in `src/components/`, organizing it by purpose.
- Keep HTTP client configuration and API calls in `src/services/`.
- Reuse shared interfaces from `src/types/` rather than duplicating response
  shapes.
- Do not display invented detection results or experimental measurements.
  Until real backend/model results are available, use an explicit empty or
  unavailable state.
- Run type checking, linting, and formatting checks before considering a
  change complete.

## Troubleshooting

### Port 5173 is already in use

Stop the process using that port or change the configured port in
`vite.config.ts`. With `strictPort: true`, Vite will report the conflict rather
than switching ports.

### API requests fail

Confirm the backend is running on `127.0.0.1:8000` and that the URL includes
`/api`. Check `/api/health`, `/api/model/info`, and `/api/predict` directly.
The model-info and prediction routes require TensorFlow and the TFLite model
artifact; missing either prevents backend startup.

### A route works through navigation but not after refreshing

Development mode handles client-side routes automatically. Configure the
production web server's SPA fallback to return `index.html` for frontend routes.

### Styling does not appear

Confirm `src/styles/index.css` is imported by `src/main.tsx` and that the
Tailwind Vite plugin remains enabled in `vite.config.ts`.
