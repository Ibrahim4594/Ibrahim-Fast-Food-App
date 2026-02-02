# IbrahimKhana Design Guidelines

## Brand Identity

**Purpose**: A fast, friendly food ordering platform that simplifies restaurant discovery and meal customization for local delivery and pickup.

**Aesthetic Direction**: Fresh & Approachable — Think vibrant green markets and local eateries. The design should feel energetic, trustworthy, and appetizing. High-quality food photography is the hero; the UI stays clean and supportive.

**Memorable Element**: Bold green accent color combined with generous white space and mouthwatering food imagery that makes users hungry.

## Navigation Architecture

**Root Navigation**: Bottom Tab Bar (4 tabs)
- **Delivery** (Home) - Restaurant browsing and discovery
- **Pickup** - Same as Delivery but filtered for pickup-only restaurants
- **Orders** - Order history and tracking
- **Account** - User profile and settings

**No Authentication Required** (local-only app with profile screen for settings)

## Screen-by-Screen Specifications

### 1. Delivery Screen (Home)
**Purpose**: Browse restaurants and discover food

**Layout**:
- Header: Transparent, with location display ("Delivering to [location]" with small down arrow icon) left-aligned, no buttons
- Main content: Vertical scroll
- Search bar below header with placeholder "Search cuisine or dish..."
- Horizontal scrolling category chips (Burgers, Healthy, Fast Food, Indian, Pizza, etc.)
- Restaurant card grid (2 columns)
- Safe area insets: top = headerHeight + Spacing.xl, bottom = tabBarHeight + Spacing.xl

**Components**:
- Location button (tappable)
- Search input with magnifying glass icon
- Category chips (rounded, green when selected, outline when not)
- Restaurant cards with:
  - Full-width image (16:9 ratio)
  - Restaurant name (Typography.h3)
  - Rating (star icon + number)
  - Delivery time estimate
  - Subtle card shadow

**Empty State**: "No restaurants found" with empty-restaurants.png illustration

### 2. Food Detail Screen
**Purpose**: View food details, customize options, add to cart

**Layout**:
- Header: Default navigation header with back button (left), heart icon for favorite (right)
- Main content: Vertical scroll
- Hero image (full width, 300px height)
- Food name and description
- Customization sections (radio buttons for single-select, checkboxes for multi-select)
- Safe area insets: top = Spacing.xl, bottom = 100px (floating button height + spacing)

**Components**:
- Large food image
- Food name (Typography.h1)
- Description text (Typography.body)
- "Choose your option" section headers (Typography.h3)
- Radio buttons for bun type/size
- Checkboxes for add-ons with prices
- Price display (Typography.h2, updates dynamically)
- Floating "Add to Cart" button at bottom with quantity stepper

### 3. Cart Screen
**Purpose**: Review order, adjust quantities, proceed to checkout

**Layout**:
- Header: Default navigation with title "Cart", clear all button (right, text only)
- Main content: Vertical scroll
- Cart items list
- "People also ordered" section with horizontal scroll
- Safe area insets: top = Spacing.xl, bottom = 140px (checkout button section + spacing)

**Components**:
- Cart item rows with:
  - Small thumbnail image (left)
  - Name and customization details
  - Price
  - Quantity stepper (- / number / +)
  - Remove icon (trash)
- Subtotal, delivery fee, total rows
- "People also ordered" horizontal scrolling cards (smaller restaurant cards)
- Floating checkout button section with total and "Checkout" button

**Empty State**: "Your cart is empty" with empty-cart.png illustration

### 4. Orders Screen
**Purpose**: View past and active orders

**Layout**:
- Header: Default navigation with title "Orders", no buttons
- Main content: Vertical scroll list of order cards
- Safe area insets: top = Spacing.xl, bottom = tabBarHeight + Spacing.xl

**Components**:
- Order cards showing:
  - Order date and order number
  - Restaurant name
  - Items count
  - Total price
  - Status badge (delivered, in progress, cancelled)

**Empty State**: "No orders yet" with empty-orders.png illustration

### 5. Account Screen
**Purpose**: User settings and preferences

**Layout**:
- Header: Default navigation with title "Account", no buttons
- Main content: Vertical scroll
- Avatar section at top
- Settings list below
- Safe area insets: top = Spacing.xl, bottom = tabBarHeight + Spacing.xl

**Components**:
- User avatar (circular, tappable to change)
- Display name field
- Settings rows: Delivery addresses, Payment methods, Notifications, Theme, About
- Log out button at bottom (text only, red color)

## Color Palette

**Primary**: #2ECC71 (vibrant green) - buttons, selected states, accents
**Primary Dark**: #27AE60 (darker green) - pressed states
**Background**: #FFFFFF (white)
**Surface**: #F8F9FA (light gray) - cards, input backgrounds
**Border**: #E8ECEF (very light gray)
**Text Primary**: #1A1A1A (near black)
**Text Secondary**: #6C757D (medium gray)
**Text Tertiary**: #ADB5BD (light gray)
**Success**: #2ECC71 (green, same as primary)
**Warning**: #FFC107 (amber)
**Error**: #DC3545 (red)
**Rating Star**: #FFB800 (gold)

## Typography

**Font**: System default (SF Pro for iOS, Roboto for Android) with optional Google Font "Inter" for modern, clean look

**Type Scale**:
- h1: 28px Bold (Food names, screen titles)
- h2: 22px Bold (Prices, section headers)
- h3: 16px SemiBold (Card titles, labels)
- body: 15px Regular (Descriptions, body text)
- caption: 13px Regular (Metadata, timestamps)
- button: 16px SemiBold (All caps)

## Visual Design

- All touchable elements have subtle scale animation (0.95) on press
- Buttons have 12px border radius
- Cards have 16px border radius with shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.08, shadowRadius: 8
- Floating buttons have shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2
- Use Feather icons from @expo/vector-icons (no emojis)
- Category chips have 24px border radius (pill shape)
- Input fields have 8px border radius with 1px border

## Assets to Generate

1. **icon.png** - App icon with green food/utensil motif - WHERE USED: Device home screen
2. **splash-icon.png** - Simple logo mark for splash - WHERE USED: App launch screen
3. **empty-restaurants.png** - Friendly illustration of empty plate/location pin - WHERE USED: Delivery screen when no results
4. **empty-cart.png** - Shopping bag with smile - WHERE USED: Cart screen when empty
5. **empty-orders.png** - Receipt/clipboard illustration - WHERE USED: Orders screen when no orders
6. **user-avatar-1.png** - Default avatar option 1 - WHERE USED: Account screen
7. **burger-hero.png** - Sample burger food photo - WHERE USED: Mock food detail screen
8. **pizza-restaurant.png** - Sample restaurant storefront - WHERE USED: Mock restaurant card
9. **salad-recommendation.png** - Sample healthy food - WHERE USED: "People also ordered" section

All illustrations should use green accent colors (#2ECC71) and maintain a friendly, minimal style.