# Pickfoo Food Delivery Platform

A pnpm workspace based monorepo for a full-stack food delivery application.

## 🚀 Project Structure

```
food-delivery-platform/
├── apps/
│   ├── consumer-app/        # Mobile + Web (Expo) - For Customers
│   ├── vendor-app/          # Mobile + Web (Expo) - For Restaurants
│   ├── delivery-app/        # Mobile + Web (Expo) - For Riders
│   └── admin-panel/         # Web only (Next.js) - For Admins
├── packages/
│   ├── api/                 # Express backend
│   ├── shared-ui/           # Shared React Native components
│   └── shared-types/        # Shared TypeScript types
└── pnpm-workspace.yaml
```

## 🛠 Tech Stack

- **Monorepo Management**: pnpm Workspaces
- **Mobile/Web**: Expo (React Native + React Native Web)
- **Frontend (Admin)**: Next.js + Tailwind CSS
- **Backend**: Express.js + TypeScript
- **UI Components**: React Native Paper (in mobile apps)
- **Navigation**: React Navigation

## 🚦 Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Run Development Servers

To start all apps and the backend simultaneously:

```bash
pnpm dev
```

Or run individual apps:

```bash
cd apps/consumer-app && pnpm web
cd packages/api && pnpm dev
```

## 📱 Features Implemented

- [x] Workspace Root & Structure
- [x] Shared TypeScript Types
- [x] Shared UI Component Library (React Native)
- [x] Express API with shared types
- [x] Demo Screen in Consumer App using shared UI/types
- [x] Next.js Admin Panel with shared types
- [x] Metro Monorepo Configuration
