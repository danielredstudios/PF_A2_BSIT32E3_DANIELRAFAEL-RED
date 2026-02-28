# Components Documentation

This document describes all the parameterized components created from the HTML template.

## SVGIcons

A component that provides SVG symbol definitions for icons used throughout the application.

**Parameters:** None

**Usage:**
```jsx
import SVGIcons from './components/SVGIcons';

<SVGIcons />
```

---

## ThemeToggle

A dropdown component for toggling between light, dark, and auto themes.

**Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `defaultTheme` | string | `'dark'` | Initial theme ('light', 'dark', or 'auto') |

**Usage:**
```jsx
import ThemeToggle from './components/ThemeToggle';

<ThemeToggle defaultTheme="dark" />
<ThemeToggle defaultTheme="light" />
<ThemeToggle defaultTheme="auto" />
```

---

## Navbar

A responsive navigation bar with brand name, links, and optional search.

**Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `brandName` | string | `'Carousel'` | The brand/logo text |
| `navLinks` | array | Default links | Array of link objects |
| `showSearch` | boolean | `true` | Show/hide search form |

**Link Object Structure:**
```javascript
{
  text: 'Home',      // Link text
  href: '#',         // Link URL
  active: true,      // Is this the active page?
  disabled: false    // Is this link disabled?
}
```

**Usage:**
```jsx
import Navbar from './components/Navbar';

// Basic usage
<Navbar brandName="My Site" showSearch={true} />

// Custom links
<Navbar 
  brandName="My Site"
  navLinks={[
    { text: 'Home', href: '/', active: true },
    { text: 'About', href: '/about', active: false },
    { text: 'Contact', href: '/contact', active: false }
  ]}
  showSearch={false}
/>
```

---

## Carousel

A Bootstrap carousel component with customizable slides.

**Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `slides` | array | Default slides | Array of slide objects |
| `carouselId` | string | `'myCarousel'` | Unique ID for the carousel |

**Slide Object Structure:**
```javascript
{
  headline: 'Slide Title',
  description: 'Slide description text',
  buttonText: 'Button Text',
  buttonHref: '#',
  alignment: 'text-start' // '', 'text-start', or 'text-end'
}
```

**Usage:**
```jsx
import Carousel from './components/Carousel';

// Basic usage with default slides
<Carousel carouselId="myCarousel" />

// Custom slides
<Carousel 
  carouselId="homeCarousel"
  slides={[
    {
      headline: 'Welcome!',
      description: 'Get started today',
      buttonText: 'Learn More',
      buttonHref: '/learn',
      alignment: 'text-start'
    },
    {
      headline: 'Features',
      description: 'Discover what we offer',
      buttonText: 'Explore',
      buttonHref: '/features',
      alignment: ''
    }
  ]}
/>
```

---

## MarketingColumn

A component for displaying a circular icon with heading, description, and button.

**Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `heading` | string | `'Heading'` | Column heading text |
| `description` | string | Default text | Column description |
| `buttonText` | string | `'View details »'` | Button text |
| `buttonHref` | string | `'#'` | Button link URL |

**Usage:**
```jsx
import MarketingColumn from './components/MarketingColumn';

<div className="row">
  <MarketingColumn 
    heading="Feature One"
    description="This is an amazing feature that you'll love."
    buttonText="Learn More"
    buttonHref="/feature-one"
  />
  <MarketingColumn 
    heading="Feature Two"
    description="Another great feature to check out."
    buttonText="Discover"
    buttonHref="/feature-two"
  />
  <MarketingColumn 
    heading="Feature Three"
    description="The final feature in this section."
    buttonText="Explore"
    buttonHref="/feature-three"
  />
</div>
```

---

## Featurette

A component for displaying feature sections with heading, subheading, description, and image.

**Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `heading` | string | Required | Main heading text |
| `subheading` | string | Required | Subheading text (muted) |
| `description` | string | Required | Feature description |
| `imageText` | string | `'500x500'` | Text displayed in placeholder image |
| `imagePosition` | string | `'right'` | Image position ('left' or 'right') |

**Usage:**
```jsx
import Featurette from './components/Featurette';

<Featurette 
  heading="Amazing Feature"
  subheading="You'll love it."
  description="This feature provides incredible functionality that will transform your workflow."
  imagePosition="right"
/>

<Featurette 
  heading="Another Feature"
  subheading="Even better."
  description="More amazing content about this feature."
  imagePosition="left"
  imageText="Custom Text"
/>
```

---

## Footer

A footer component with company info and links.

**Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `companyName` | string | `'Company, Inc.'` | Company name |
| `startYear` | string | `'2017'` | Copyright start year |
| `endYear` | string | `'2025'` | Copyright end year |
| `links` | array | Default links | Array of footer link objects |

**Link Object Structure:**
```javascript
{
  text: 'Privacy',
  href: '/privacy'
}
```

**Usage:**
```jsx
import Footer from './components/Footer';

// Basic usage
<Footer 
  companyName="My Company"
  startYear="2020"
  endYear="2026"
/>

// Custom links
<Footer 
  companyName="My Company"
  startYear="2020"
  endYear="2026"
  links={[
    { text: 'Privacy Policy', href: '/privacy' },
    { text: 'Terms of Service', href: '/terms' },
    { text: 'Contact Us', href: '/contact' }
  ]}
/>
```

---

## Complete Example

Here's how to use all components together:

```jsx
import {
  SVGIcons,
  ThemeToggle,
  Navbar,
  Carousel,
  MarketingColumn,
  Featurette,
  Footer
} from './components';

function App() {
  return (
    <>
      <SVGIcons />
      <ThemeToggle defaultTheme="dark" />
      <Navbar brandName="My Site" showSearch={true} />
      
      <main>
        <Carousel carouselId="homeCarousel" />
        
        <div className="container marketing">
          <div className="row">
            <MarketingColumn heading="Feature 1" description="..." />
            <MarketingColumn heading="Feature 2" description="..." />
            <MarketingColumn heading="Feature 3" description="..." />
          </div>

          <Featurette 
            heading="Feature A"
            subheading="Amazing!"
            description="..."
            imagePosition="right"
          />
          <Featurette 
            heading="Feature B"
            subheading="Great!"
            description="..."
            imagePosition="left"
          />
        </div>

        <Footer companyName="My Company" startYear="2020" endYear="2026" />
      </main>
    </>
  );
}
```
