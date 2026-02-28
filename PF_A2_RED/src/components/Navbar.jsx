function Navbar({ brandName = 'ModernApp', navLinks = [], showSearch = true }) {
  const defaultLinks = [
    { text: 'Home', href: '#', active: true },
    { text: 'Link', href: '#', active: false },
    { text: 'Disabled', href: '#', disabled: true }
  ];

  const links = navLinks.length > 0 ? navLinks : defaultLinks;

  const handleLinkClick = (e, link) => {
    if (link.onClick) {
      e.preventDefault();
      link.onClick();
    }
  };

  return (
    <header data-bs-theme="dark">
      <nav className="navbar navbar-expand-md navbar-dark fixed-top">
        <div className="container-fluid px-4">
          <a className="navbar-brand d-flex align-items-center gap-2" href="#">
            <span className="brand-icon">⚡</span>
            <span className="brand-text">{brandName}</span>
          </a>
          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
            aria-controls="navbarCollapse"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarCollapse">
            <ul className="navbar-nav me-auto mb-2 mb-md-0 ms-3">
              {links.map((link, index) => (
                <li className="nav-item" key={index}>
                  <a
                    className={`nav-link ${link.active ? 'active' : ''} ${link.disabled ? 'disabled' : ''}`}
                    aria-current={link.active ? 'page' : undefined}
                    aria-disabled={link.disabled ? 'true' : undefined}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link)}
                  >
                    {link.text}
                    {link.active && <span className="nav-active-dot"></span>}
                  </a>
                </li>
              ))}
            </ul>
            {showSearch && (
              <form className="d-flex align-items-center gap-2" role="search">
                <div className="search-wrapper">
                  <span className="search-icon">🔍</span>
                  <input
                    className="form-control search-input"
                    type="search"
                    placeholder="Search anything..."
                    aria-label="Search"
                  />
                </div>
                <button className="btn btn-nav-cta" type="submit">Search</button>
              </form>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
