# Project Structure - Complete Overview

## 📁 Folder Organization

```
src/
├── components/
│   ├── SVGIcons.jsx          # Bootstrap SVG icon definitions
│   ├── ThemeToggle.jsx        # Theme switcher component
│   ├── Navbar.jsx             # Navigation bar with page routing support
│   ├── Carousel.jsx           # Image carousel component
│   ├── MarketingColumn.jsx    # Marketing feature card component
│   ├── Featurette.jsx         # Feature section component
│   ├── Footer.jsx             # Footer component
│   ├── index.js               # Component exports
│   ├── COMPONENTS.md          # Component documentation
│
├── pages/
│   ├── Checkout.jsx           # Complete checkout form page
│   ├── Dashboard.jsx          # Admin dashboard page
│   ├── index.js               # Page exports
│   └── README.md              # Pages documentation
│
├── App.jsx                    # Main app with page routing
├── App.css                    # App layout styles
├── custom.css                 # Custom Bootstrap enhancements
├── index.css                  # Global styles
├── main.jsx                   # React entry point
```

## 🎯 Features Overview

### Components
- **SVGIcons**: Bootstrap icon symbols for consistent iconography
- **ThemeToggle**: Dark/Light/Auto theme switcher (fixed position)
- **Navbar**: Responsive navigation with dynamic page routing
- **Carousel**: Bootstrap carousel with customizable slides
- **MarketingColumn**: 3-column feature showcase with icons
- **Featurette**: Feature sections with alternating image placement
- **Footer**: Footer with links and copyright info

### Pages
1. **Home (Default)**
   - Carousel showcase
   - Marketing features section
   - Feature highlights
   - Full responsive design

2. **Dashboard**
   - Responsive sidebar navigation
   - Main menu with icon navigation
   - Saved reports section
   - Data table with status indicators
   - Chart placeholder
   - Export/Share buttons

3. **Checkout**
   - Shopping cart summary
   - Billing address form with validation
   - Payment method selection
   - Credit card details input
   - Promo code support
   - Responsive layout

## 🎨 Styling Features

### Bootstrap 5.3.3 CDN
- Complete Bootstrap CSS framework
- Bootstrap JavaScript bundle for interactive components

### Custom Styles (`custom.css`)
- Navbar with blur effect and animated underlines
- Hover effects on cards and buttons
- Enhanced form controls with focus states
- Dropdown menu styling
- Dark mode support
- Responsive adjustments

### Global Styles (`index.css`)
- System font stack for better typography
- Custom scrollbar styling
- Color scheme support
- Form enhancements

### Layout Styles (`App.css`)
- Flexbox-based layout
- Responsive carousel height
- Marketing section hover effects
- Featurette typography
- Footer styling
- Mobile breakpoints (768px, 576px)

## 🔄 Navigation

The app uses React state-based navigation between pages:
- **Home**: Landing page with carousel and features
- **Dashboard**: Navigate via navbar "Dashboard" link
- **Checkout**: Navigate via navbar "Checkout" link

Active page indicator shows in the navbar navigation.

## 📱 Responsive Design

All components and pages are fully responsive with breakpoints for:
- **Desktop**: Full feature set
- **Tablet** (768px): Optimized layouts
- **Mobile** (576px): Simplified, touch-friendly interfaces

## 🚀 Getting Started

The app is ready to use! Simply run:
```bash
npm install
npm run dev
```

The home page will load by default, and you can navigate using the navbar:
- 🏠 **Home** - Main landing page
- 📊 **Dashboard** - Admin dashboard
- 🛒 **Checkout** - Checkout process

## 🎓 Component Parameters

All components accept customizable parameters. See individual component documentation in `src/components/COMPONENTS.md` and `src/pages/README.md` for detailed prop specifications.

## 🔮 Future Enhancements

To add proper routing with React Router:
```bash
npm install react-router-dom
```

Then implement routes as documented in `src/pages/README.md`.
