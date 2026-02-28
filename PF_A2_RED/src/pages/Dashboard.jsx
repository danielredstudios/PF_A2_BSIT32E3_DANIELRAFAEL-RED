function Dashboard() {
  const dashboardItems = [
    { id: 1, header1: 'Item-001', header2: 'Active', header3: 'Feature', header4: 'Premium' },
    { id: 2, header1: 'Item-002', header2: 'Pending', header3: 'Standard', header4: 'Basic' },
    { id: 3, header1: 'Item-003', header2: 'Active', header3: 'Advanced', header4: 'Premium' },
    { id: 4, header1: 'Item-004', header2: 'Inactive', header3: 'Standard', header4: 'Basic' },
    { id: 5, header1: 'Item-005', header2: 'Active', header3: 'Premium', header4: 'Enterprise' },
    { id: 6, header1: 'Item-006', header2: 'Active', header3: 'Standard', header4: 'Premium' },
    { id: 7, header1: 'Item-007', header2: 'Pending', header3: 'Advanced', header4: 'Enterprise' },
    { id: 8, header1: 'Item-008', header2: 'Active', header3: 'Feature', header4: 'Basic' },
  ];

  const recentActivity = [
    { id: 1, action: 'New Order Received', description: 'Order from John Doe', time: '2 minutes ago', icon: 'cart', color: 'primary' },
    { id: 2, action: 'User Registration', description: 'Jane Smith registered', time: '25 minutes ago', icon: 'person-plus', color: 'success' },
    { id: 3, action: 'Payment Processed', description: 'Invoice #2024-001 paid', time: '1 hour ago', icon: 'credit-card', color: 'info' },
    { id: 4, action: 'System Update', description: 'Database backup completed', time: '3 hours ago', icon: 'cloud-check', color: 'secondary' },
    { id: 5, action: 'Alert Triggered', description: 'High server load detected', time: '5 hours ago', icon: 'exclamation-circle', color: 'warning' },
  ];

  const statCards = [
    { title: 'Total Orders', value: '2,540', change: '+12.5%', icon: 'cart', color: 'primary' },
    { title: 'Revenue', value: '$12,450', change: '+8.2%', icon: 'credit-card', color: 'success' },
    { title: 'Active Users', value: '1,234', change: '+5.3%', icon: 'people', color: 'info' },
    { title: 'Conversion Rate', value: '3.8%', change: '+2.1%', icon: 'graph-up', color: 'warning' },
  ];

  const sidebarMenuItems = [
    { icon: 'house-fill', label: 'Dashboard', active: true },
    { icon: 'file-earmark', label: 'Orders', active: false },
    { icon: 'cart', label: 'Products', active: false },
    { icon: 'people', label: 'Customers', active: false },
    { icon: 'graph-up', label: 'Reports', active: false },
    { icon: 'puzzle', label: 'Integrations', active: false },
  ];

  const savedReports = [
    { icon: 'file-earmark-text', label: 'Current Month' },
    { icon: 'file-earmark-text', label: 'Last Quarter' },
    { icon: 'file-earmark-text', label: 'Social Engagement' },
    { icon: 'file-earmark-text', label: 'Year-end Sale' },
  ];

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="dash-sidebar">
        <div className="dash-sidebar-inner">
          <div className="dash-sidebar-brand">
            <span className="dash-brand-icon">⚡</span>
            <span className="dash-brand-name">ModernApp</span>
          </div>

          <nav className="dash-nav">
            <p className="dash-nav-label">Main Menu</p>
            <ul className="dash-nav-list">
              {sidebarMenuItems.map((item, index) => (
                <li key={index}>
                  <a
                    className={`dash-nav-link ${item.active ? 'active' : ''}`}
                    href="#"
                    aria-current={item.active ? 'page' : undefined}
                  >
                    <svg className="bi dash-nav-icon" aria-hidden="true" width="18" height="18">
                      <use xlinkHref={`#${item.icon}`}></use>
                    </svg>
                    <span>{item.label}</span>
                    {item.active && <span className="dash-nav-active-dot"></span>}
                  </a>
                </li>
              ))}
            </ul>

            <p className="dash-nav-label mt-4">Saved Reports</p>
            <ul className="dash-nav-list">
              {savedReports.map((report, index) => (
                <li key={index}>
                  <a className="dash-nav-link" href="#">
                    <svg className="bi dash-nav-icon" aria-hidden="true" width="16" height="16">
                      <use xlinkHref={`#${report.icon}`}></use>
                    </svg>
                    <span>{report.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="dash-sidebar-footer">
            <a className="dash-nav-link" href="#">
              <svg className="bi dash-nav-icon" aria-hidden="true" width="16" height="16">
                <use xlinkHref="#gear-wide-connected"></use>
              </svg>
              <span>Settings</span>
            </a>
            <a className="dash-nav-link text-danger-soft" href="#">
              <svg className="bi dash-nav-icon" aria-hidden="true" width="16" height="16">
                <use xlinkHref="#door-closed"></use>
              </svg>
              <span>Sign Out</span>
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dash-main px-4">
          {/* Header */}
          <div className="dashboard-header pt-4 pb-3 mb-4">
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center">
              <div>
                <h1 className="h2 mb-1">Welcome Back! 👋</h1>
                <p className="text-muted small">Here's what's happening with your business today.</p>
              </div>
              <div className="btn-toolbar mb-2 mb-md-0">
                <div className="btn-group me-2">
                  <button type="button" className="btn btn-sm btn-primary d-flex align-items-center gap-2">
                    <svg className="bi" aria-hidden="true" width="16" height="16">
                      <use xlinkHref="#download"></use>
                    </svg>
                    Download
                  </button>
                  <button type="button" className="btn btn-sm btn-outline-secondary">
                    Share
                  </button>
                </div>
                <button type="button" className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-2">
                  <svg className="bi" aria-hidden="true" width="16" height="16">
                    <use xlinkHref="#calendar3"></use>
                  </svg>
                  This Week
                </button>
              </div>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="row g-3 mb-4">
            {statCards.map((stat, index) => (
              <div key={index} className="col-md-6 col-lg-3">
                <div className={`stat-card stat-${stat.color}`}>
                  <div className="stat-icon">
                    <svg className="bi" aria-hidden="true" width="28" height="28">
                      <use xlinkHref={`#${stat.icon}`}></use>
                    </svg>
                  </div>
                  <div className="stat-content">
                    <h6 className="stat-title">{stat.title}</h6>
                    <p className="stat-value mb-2">{stat.value}</p>
                    <span className="stat-change">
                      <svg className="bi" aria-hidden="true" width="14" height="14">
                        <use xlinkHref="#arrow-up-short"></use>
                      </svg>
                      {stat.change}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Chart Section */}
          <div className="chart-section mb-4">
            <div className="chart-header mb-3">
              <h5 className="mb-0">Sales Overview</h5>
            </div>
            <div className="chart-placeholder">
              <svg
                aria-hidden="true"
                width="100%"
                height="300"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 0.3 }} />
                    <stop offset="100%" style={{ stopColor: '#667eea', stopOpacity: 0 }} />
                  </linearGradient>
                </defs>
                <rect width="100%" height="100%" fill="#fff"></rect>
                <polyline
                  points="0,200 50,150 100,180 150,100 200,120 250,80 300,110 350,60 400,90"
                  fill="none"
                  stroke="#667eea"
                  strokeWidth="3"
                />
                <polygon
                  points="0,200 50,150 100,180 150,100 200,120 250,80 300,110 350,60 400,90 400,300 0,300"
                  fill="url(#chartGradient)"
                />
                <text x="50%" y="50%" fill="#999" textAnchor="middle" dy=".3em" fontSize="16">
                  Sales Chart - Last 30 Days
                </text>
              </svg>
            </div>
          </div>

          {/* Recent Activity Timeline */}
          <div className="row mb-4">
            <div className="col-lg-8">
              <div className="activity-section">
                <h5 className="mb-3 d-flex align-items-center gap-2">
                  <svg className="bi" aria-hidden="true" width="20" height="20">
                    <use xlinkHref="#clock-history"></use>
                  </svg>
                  Recent Activity
                </h5>
                <div className="activity-feed">
                  {recentActivity.map((activity, index) => (
                    <div key={activity.id} className="activity-item">
                      <div className="activity-timeline">
                        <div className={`activity-badge bg-${activity.color}`}>
                          <svg className="bi" aria-hidden="true" width="16" height="16">
                            <use xlinkHref={`#${activity.icon}`}></use>
                          </svg>
                        </div>
                        {index < recentActivity.length - 1 && <div className="activity-line"></div>}
                      </div>
                      <div className="activity-content">
                        <h6 className="mb-1">{activity.action}</h6>
                        <p className="text-muted small mb-1">{activity.description}</p>
                        <span className="text-muted smaller">{activity.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="quick-stats">
                <h5 className="mb-3">Quick Stats</h5>
                <div className="stat-item">
                  <span className="stat-label">Avg Order Value</span>
                  <span className="stat-number">$489.20</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Total Customers</span>
                  <span className="stat-number">5,284</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Pending Orders</span>
                  <span className="stat-number">24</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Inventory Items</span>
                  <span className="stat-number">1,842</span>
                </div>
              </div>
            </div>
          </div>

          {/* Table Section */}
          <div className="table-section">
            <div className="table-header mb-3">
              <h5 className="mb-0">All Items</h5>
              <span className="badge bg-primary">{dashboardItems.length} Total</span>
            </div>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th scope="col">Item ID</th>
                    <th scope="col">Status</th>
                    <th scope="col">Type</th>
                    <th scope="col">Plan</th>
                    <th scope="col">Date</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardItems.map((item) => (
                    <tr key={item.id}>
                      <td className="fw-medium">{item.header1}</td>
                      <td>
                        <span
                          className={`badge ${
                            item.header2 === 'Active'
                              ? 'bg-success'
                              : item.header2 === 'Pending'
                              ? 'bg-warning'
                              : 'bg-secondary'
                          }`}
                        >
                          {item.header2}
                        </span>
                      </td>
                      <td>{item.header3}</td>
                      <td>{item.header4}</td>
                      <td className="text-muted">{new Date().toLocaleDateString()}</td>
                      <td>
                        <button className="btn btn-xs btn-ghost">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
      </main>
    </div>
  );
}

export default Dashboard;
