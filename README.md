# Rentora — Client

Rentora is an equipment-rental platform that connects customers who need equipment with owners who want to list and rent out their equipment. This repository contains the customer-facing website and role-based dashboard built with Next.js.

## Live Application

- **Frontend:** https://equipment-rental-platform-client-eight.vercel.app
- **Backend API:** https://equipment-rental-platform-server-eight.vercel.app

> These are the deployment URLs provided for the project. If the Vercel project uses a different production domain, update the links above and the OAuth callback configuration to match the canonical domain.

## Key Features

- Responsive landing page and equipment discovery experience.
- Browse equipment listings and view equipment details.
- Customer, Owner, and Admin role-based experiences.
- Customer registration, sign-in, session handling, and social sign-in through Better Auth.
- Google and GitHub social authentication when configured in the backend and OAuth provider consoles.
- Customer favorites: add, view, check, and remove saved equipment.
- Equipment rental requests with rental dates, quantity, and pricing information.
- Customer dashboard for viewing rentals and account information.
- Owner dashboard for managing equipment, rental requests, and owner profile information.
- Admin dashboard for managing users, equipment, and rental bookings.
- Booking and payment status displays.
- Stripe checkout integration when the required backend and Stripe environment variables are configured.
- Toast notifications and responsive loading, empty, and error states.

## Main Technologies

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Better Auth client
- Express API integration through the project's `apiFetch` utility

## Main npm Packages Used

The following packages are used by the client code and project configuration shared during development. Check `package.json` for the exact installed versions and the complete dependency list.

### Application dependencies

- `next` — Next.js framework and application routing.
- `react` — UI component library.
- `react-dom` — React DOM renderer.
- `better-auth` — authentication client and React integration.
- `lucide-react` — icons used throughout the interface.
- `sonner` — toast notifications.

### Styling and build tooling

- `tailwindcss` — utility-first CSS styling.
- `@tailwindcss/turbopack` — Tailwind CSS integration used in the Turbopack configuration.
- `typescript` — static type checking.

> The project also uses shadcn/ui-style components in the source tree. These components are maintained in the application rather than necessarily being imported as one npm package. Additional packages may be present in `package.json`.

## Getting Started

### Prerequisites

- Node.js compatible with the Next.js version in `package.json`.
- npm.
- The Rentora backend running locally or a deployed backend URL.

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the client project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

For production, set the following variable in the frontend Vercel project:

```env
NEXT_PUBLIC_API_URL=https://equipment-rental-platform-server-eight.vercel.app
```

Add any other public variables required by the features enabled in your current source code (for example, an image-upload public key or Stripe publishable key, if those integrations are used). Never put private API secrets in variables prefixed with `NEXT_PUBLIC_`.

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Create a production build

```bash
npm run build
```

### 5. Run the production server locally

```bash
npm run start
```

## Authentication and API Configuration

- The client uses Better Auth through `src/lib/auth-client.ts`.
- The client communicates with the backend using the shared `apiFetch` utility for authenticated API requests.
- Better Auth requests are proxied through the frontend `/api/auth/*` path using the Next.js rewrite configuration.
- Configure the backend's `BETTER_AUTH_URL`, trusted origins, OAuth credentials, and provider callback URLs to match the deployed domains.
- Do not commit `.env.local`, OAuth secrets, Stripe secrets, or other credentials.

## Project Structure

The exact structure may change as the project develops. Main areas include:

```text
src/
├── app/                 # Next.js routes and dashboards
├── components/          # Shared UI and feature components
├── lib/
│   ├── api/             # API helpers and feature API modules
│   └── auth-client.ts   # Better Auth client configuration
└── ...
```

## Related Repository

The backend repository contains the Express API, MongoDB integration, authentication configuration, and payment webhook handling.
