function Footer({
  companyName = 'ModernApp',
  startYear = '2017',
  endYear = '2026',
  links = []
}) {
  const sections = [
    {
      title: 'Product',
      links: [
        { text: 'Features', href: '#' },
        { text: 'Pricing', href: '#' },
        { text: 'Changelog', href: '#' },
        { text: 'Roadmap', href: '#' },
      ]
    },
    {
      title: 'Company',
      links: [
        { text: 'About', href: '#' },
        { text: 'Blog', href: '#' },
        { text: 'Careers', href: '#' },
        { text: 'Press', href: '#' },
      ]
    },
    {
      title: 'Support',
      links: [
        { text: 'Documentation', href: '#' },
        { text: 'Help Center', href: '#' },
        { text: 'Privacy', href: '#' },
        { text: 'Terms', href: '#' },
      ]
    },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top row g-4">
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand">
              <span className="brand-icon">⚡</span>
              <span className="brand-name">{companyName}</span>
            </div>
            <p className="footer-tagline">Building the future, one feature at a time. Join thousands of teams who love what we do.</p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Twitter">𝕏</a>
              <a href="#" className="social-link" aria-label="GitHub">⌥</a>
              <a href="#" className="social-link" aria-label="LinkedIn">in</a>
            </div>
          </div>
          {sections.map((section, i) => (
            <div key={i} className="col-lg-2 col-md-6 col-6">
              <h6 className="footer-section-title">{section.title}</h6>
              <ul className="footer-links">
                {section.links.map((link, j) => (
                  <li key={j}><a href={link.href}>{link.text}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {startYear}–{endYear} {companyName}, Inc. All rights reserved.</p>
          <a href="#" className="back-to-top">↑ Back to top</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
