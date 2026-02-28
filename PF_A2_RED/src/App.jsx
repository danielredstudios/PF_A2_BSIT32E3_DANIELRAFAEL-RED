import { useState } from 'react'
import SVGIcons from './components/SVGIcons'
import ThemeToggle from './components/ThemeToggle'
import Navbar from './components/Navbar'
import Carousel from './components/Carousel'
import MarketingColumn from './components/MarketingColumn'
import Featurette from './components/Featurette'
import Footer from './components/Footer'
import Checkout from './pages/Checkout'
import Dashboard from './pages/Dashboard'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const navLinks = [
    { text: 'Home', href: '#', active: currentPage === 'home', onClick: () => setCurrentPage('home') },
    { text: 'Dashboard', href: '#', active: currentPage === 'dashboard', onClick: () => setCurrentPage('dashboard') },
    { text: 'Checkout', href: '#', active: currentPage === 'checkout', onClick: () => setCurrentPage('checkout') }
  ];

  // Marketing columns data
  const marketingColumns = [
    {
      heading: 'Fast & Reliable',
      description: 'Blazingly fast performance with rock-solid reliability. Built for scale and optimized for your success.',
      buttonText: 'Learn More',
      buttonHref: '#'
    },
    {
      heading: 'User Friendly',
      description: 'Intuitive interface designed with user experience at its core. No learning curve, just pure productivity.',
      buttonText: 'Explore',
      buttonHref: '#'
    },
    {
      heading: 'Always Secure',
      description: 'Enterprise-grade security with modern encryption. Your data is protected with industry best practices.',
      buttonText: 'Details',
      buttonHref: '#'
    }
  ];

  // Featurettes data
  const featurettes = [
    {
      heading: 'Powerful Performance',
      subheading: 'Lightning fast and efficient.',
      description: 'Experience blazing-fast load times and smooth interactions. Our optimized architecture ensures your application stays responsive even under heavy load.',
      imagePosition: 'right'
    },
    {
      heading: 'Built for Scale',
      subheading: 'Grow without limits.',
      description: 'Whether you\'re serving thousands or millions of users, our infrastructure scales seamlessly to meet your needs without compromising performance.',
      imagePosition: 'left'
    },
    {
      heading: 'Developer Friendly',
      subheading: 'Code with confidence.',
      description: 'Clean APIs, comprehensive documentation, and helpful error messages. Building amazing things has never been easier.',
      imagePosition: 'right'
    }
  ];

  return (
    <>
      <SVGIcons />
      <ThemeToggle defaultTheme="dark" />
      <Navbar 
        brandName="🚀 Modern App"
        navLinks={navLinks}
        showSearch={currentPage === 'home'}
      />
      
      {currentPage === 'home' && (
        <main>
          <Carousel carouselId="myCarousel" />
          
          <div className="container marketing">
            <div className="text-center mb-2">
              <p className="marketing-section-title">Why Choose Us</p>
              <h2 className="marketing-section-heading">Everything you need to succeed</h2>
              <p className="marketing-section-sub">Powerful features, seamless integrations, and enterprise-grade security — all in one platform.</p>
            </div>
            <div className="row g-4 mb-5">
              {marketingColumns.map((column, index) => (
                <MarketingColumn
                  key={index}
                  heading={column.heading}
                  description={column.description}
                  buttonText={column.buttonText}
                  buttonHref={column.buttonHref}
                  iconIndex={index}
                />
              ))}
            </div>

            {featurettes.map((featurette, index) => (
              <Featurette
                key={index}
                heading={featurette.heading}
                subheading={featurette.subheading}
                description={featurette.description}
                imagePosition={featurette.imagePosition}
                iconIndex={index}
              />
            ))}

            <hr className="featurette-divider" />
          </div>

          <Footer
            companyName="ModernApp"
            startYear="2017"
            endYear="2026"
          />
        </main>
      )}

      {currentPage === 'dashboard' && <Dashboard />}
      {currentPage === 'checkout' && <Checkout />}
    </>
  )
}

export default App
