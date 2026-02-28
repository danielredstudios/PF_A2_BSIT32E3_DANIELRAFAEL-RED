function ThemeToggle({ defaultTheme = 'dark' }) {
  return (
    <div className="dropdown position-fixed bottom-0 end-0 mb-3 me-3 bd-mode-toggle">
      <button 
        className="btn btn-bd-primary py-2 dropdown-toggle d-flex align-items-center" 
        id="bd-theme" 
        type="button" 
        aria-expanded="false" 
        data-bs-toggle="dropdown" 
        aria-label={`Toggle theme (${defaultTheme})`}
      >
        <svg className="bi my-1 theme-icon-active" aria-hidden="true">
          <use href={defaultTheme === 'dark' ? '#moon-stars-fill' : defaultTheme === 'light' ? '#sun-fill' : '#circle-half'}></use>
        </svg>
        <span className="visually-hidden" id="bd-theme-text">Toggle theme</span>
      </button>
      <ul className="dropdown-menu dropdown-menu-end shadow" aria-labelledby="bd-theme-text">
        <li>
          <button 
            type="button" 
            className={`dropdown-item d-flex align-items-center ${defaultTheme === 'light' ? 'active' : ''}`}
            data-bs-theme-value="light" 
            aria-pressed={defaultTheme === 'light'}
          >
            <svg className="bi me-2 opacity-50" aria-hidden="true"><use href="#sun-fill"></use></svg>
            Light
            <svg className="bi ms-auto d-none" aria-hidden="true"><use href="#check2"></use></svg>
          </button>
        </li>
        <li>
          <button 
            type="button" 
            className={`dropdown-item d-flex align-items-center ${defaultTheme === 'dark' ? 'active' : ''}`}
            data-bs-theme-value="dark" 
            aria-pressed={defaultTheme === 'dark'}
          >
            <svg className="bi me-2 opacity-50" aria-hidden="true"><use href="#moon-stars-fill"></use></svg>
            Dark
            <svg className="bi ms-auto d-none" aria-hidden="true"><use href="#check2"></use></svg>
          </button>
        </li>
        <li>
          <button 
            type="button" 
            className={`dropdown-item d-flex align-items-center ${defaultTheme === 'auto' ? 'active' : ''}`}
            data-bs-theme-value="auto" 
            aria-pressed={defaultTheme === 'auto'}
          >
            <svg className="bi me-2 opacity-50" aria-hidden="true"><use href="#circle-half"></use></svg>
            Auto
            <svg className="bi ms-auto d-none" aria-hidden="true"><use href="#check2"></use></svg>
          </button>
        </li>
      </ul>
    </div>
  );
}

export default ThemeToggle;
