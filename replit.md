# IbrahimKhana - Food Ordering Mobile App

## Overview

IbrahimKhana is a React Native/Expo food ordering and delivery mobile application. The app allows users to browse restaurants, customize meals, manage a cart, and place orders for delivery or pickup. It's designed as a simplified, portfolio-ready version of apps like Uber Eats or DoorDash, targeting local food delivery in Pakistan (using PKR currency).

The project uses a monorepo structure with three main directories:
- `client/` - React Native/Expo mobile application
- `server/` - Express.js backend API
- `shared/` - Shared types and database schemas

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (React Native/Expo)

**Framework**: Expo SDK 54 with React Native 0.81, targeting iOS, Android, and web platforms.

**Navigation**: React Navigation v7 with a nested navigator pattern:
- Root Stack Navigator (modal screens like FoodDetail)
- Main Tab Navigator (5 tabs: Delivery, Pickup, Cart, Orders, Account)
- Each tab has its own Stack Navigator for screen hierarchy

**State Management**:
- React Context for cart state (`CartContext`) - manages items, orders, quantities
- TanStack Query for server state (configured but minimally used with current mock data)
- Local component state with React hooks

**Styling Approach**:
- StyleSheet API with a centralized theme system (`constants/theme.ts`)
- Light/dark mode support via `useTheme` hook
- Design tokens: Colors, Spacing, BorderRadius, Typography, Shadows
- Brand colors: Deep green (#1B5E20) primary, gold (#FFC107) premium accent
- Currency: PKR (Rs.) - exported as `Currency` constant from theme

**Image Handling**:
- Uses React Native's built-in `Image` component (not expo-image) for reliable cross-platform support
- Images imported as module-level constants in `mockData.ts`
- Placeholder background color (#E8ECEF) while images load

**Animations**: React Native Reanimated for micro-interactions (press scaling, fade-ins)

**Key Components**:
- `RestaurantCard`, `FoodCard`, `CategoryChip` - browsing UI with PRO badges
- `CartItemRow`, `QuantityStepper` - cart management
- `ThemedText`, `ThemedView` - theme-aware primitives
- `EmptyState` - empty cart/orders/restaurants display
- `ErrorBoundary`, `ErrorFallback` - error handling

**Pakistani Localization**:
- Restaurants: Savour Foods, Hot N Spicy, Bundu Khan, Student Biryani
- Food Categories: Biryani, Desi, Roll Paratha, Karahi, Pizza, Burgers, Desserts
- IbrahimKhana Pro membership banner (Foodpanda-style)

### Backend (Express.js)

**Framework**: Express 5 with TypeScript, compiled via tsx/esbuild.

**Architecture**: Simple REST API structure with:
- CORS configured for Replit deployment domains
- Static file serving for production builds
- Route registration pattern in `server/routes.ts`

**Storage**: Currently uses in-memory storage (`MemStorage` class) with interface abstraction (`IStorage`) to allow future database integration.

### Database Schema

**ORM**: Drizzle ORM with PostgreSQL dialect (schema defined, database not yet provisioned).

**Current Schema** (`shared/schema.ts`):
- `users` table: id (UUID), username (unique), password
- Uses `drizzle-zod` for schema validation

The storage layer is abstracted, so switching from memory to PostgreSQL requires implementing the `IStorage` interface with Drizzle queries.

### Data Flow

Currently, the app uses mock data (`client/data/mockData.ts`) for:
- Restaurants, food items, categories
- Cart operations (in-memory via Context)
- Order history (in-memory via Context)

The API client infrastructure exists (`client/lib/query-client.ts`) with `apiRequest` helper and TanStack Query configuration, ready for backend integration.

## External Dependencies

### Core Mobile Framework
- **Expo SDK 54**: Managed workflow with native module support
- **React Native 0.81**: Cross-platform mobile framework

### Navigation & UI
- **React Navigation 7**: Native stack and bottom tabs
- **expo-blur, expo-haptics**: Platform-specific enhancements
- **react-native-reanimated**: Animation library
- **react-native-gesture-handler**: Touch handling

### Backend & Data
- **Express 5**: HTTP server
- **Drizzle ORM**: Database toolkit (PostgreSQL configured)
- **Zod**: Runtime validation
- **TanStack Query**: Async state management

### Development & Build
- **TypeScript**: Type safety across client/server/shared
- **tsx**: TypeScript execution for development
- **esbuild**: Production server bundling

### Fonts & Assets
- **@expo-google-fonts/nunito**: Typography
- Local images in `assets/images/` for food, restaurants, empty states