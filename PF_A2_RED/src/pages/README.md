# Pages Documentation

This folder contains full-page components for different sections of the application.

## Available Pages

### Checkout (`Checkout.jsx`)
A complete checkout form with:
- Shopping cart summary with items and promo codes
- Billing address form with validation
- Payment method selection
- Credit card information collection
- Responsive layout

**Usage:**
```jsx
import { Checkout } from './pages';

<Checkout />
```

**Features:**
- Real-time cart total calculation
- Promo code support
- Form validation
- Payment method options (Credit Card, Debit Card, PayPal)
- Mobile responsive

---

### Dashboard (`Dashboard.jsx`)
A complete admin dashboard with:
- Responsive sidebar navigation
- Main navigation menu with icons
- Saved reports section
- Settings and sign-out
- Chart placeholder
- Data table with activity
- Status badges

**Usage:**
```jsx
import { Dashboard } from './pages';

<Dashboard />
```

**Features:**
- Collapsible sidebar for mobile
- Icon-based navigation
- Dynamic content table
- Status indicators with color coding
- Export and share buttons
- Weekly filter option

---

## Page Structure

Each page is a complete, self-contained component that:
- Manages its own data
- Includes all necessary Bootstrap classes
- Is fully responsive
- Can be used independently
- Integrates seamlessly with the existing component library

## Future Enhancements

To add routing to these pages, you can use React Router:

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Dashboard, Checkout } from './pages';
import App from './App';

function Root() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </BrowserRouter>
  );
}
```

Then install React Router:
```bash
npm install react-router-dom
```
