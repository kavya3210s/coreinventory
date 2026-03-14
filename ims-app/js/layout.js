import { logout } from './store.js';

export function renderLayout(user) {
  const currentHash = window.location.hash || '#dashboard';
  
  const navItems = [
    { hash: '#dashboard', icon: 'ph-squares-four', label: 'Dashboard' },
    { hash: '#products', icon: 'ph-package', label: 'Products' },
    { hash: '#receipts', icon: 'ph-download', label: 'Receipts (In)' },
    { hash: '#deliveries', icon: 'ph-upload', label: 'Deliveries (Out)' },
    { hash: '#transfers', icon: 'ph-arrows-left-right', label: 'Transfers' },
    { hash: '#adjustments', icon: 'ph-sliders', label: 'Adjustments' },
    { hash: '#ledger', icon: 'ph-list-checks', label: 'Stock Ledger' },
    { hash: '#settings', icon: 'ph-gear', label: 'Settings' }
  ];

  const renderNavLinks = () => navItems.map(item => `
    <a href="${item.hash}" class="nav-link ${currentHash === item.hash ? 'active' : ''}">
      <i class="nav-icon ${item.icon}"></i>
      ${item.label}
    </a>
  `).join('');

  return `
    <div class="app-layout">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div style="padding: 1.5rem; border-bottom: 1px solid var(--border-color); display: flex; align-items: center; gap: 0.75rem;">
          <div style="background: var(--primary-600); color: white; border-radius: 8px; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.25rem;">
            <i class="ph-bold ph-cube"></i>
          </div>
          <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--primary-700)">IMS Pro</h2>
        </div>
        
        <nav style="flex: 1; padding: 1rem 0; overflow-y: auto;">
          ${renderNavLinks()}
        </nav>
        
        <div style="padding: 1rem; border-top: 1px solid var(--border-color);">
          <div style="display: flex; align-items: center; gap: 0.75rem; padding: 0.5rem; margin-bottom: 1rem;">
            <div style="width: 36px; height: 36px; border-radius: 50%; background: var(--primary-100); color: var(--primary-700); display: flex; align-items: center; justify-content: center; font-weight: bold;">
              ${user.name.charAt(0).toUpperCase()}
            </div>
            <div style="overflow: hidden;">
              <p style="font-weight: 600; font-size: 0.875rem; white-space: nowrap; text-overflow: ellipsis; overflow: hidden;">${user.name}</p>
              <p style="font-size: 0.75rem; color: var(--text-muted);">${user.role}</p>
            </div>
          </div>
          <button id="logoutBtn" class="btn btn-secondary btn-block" style="color: var(--danger); justify-content: center;">
            <i class="ph ph-sign-out"></i> Logout
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="main-content">
        <header class="top-navbar">
          <div style="display: flex; align-items: center; gap: 1rem; width: 100%;">
            <div style="flex: 1; position: relative;">
              <i class="ph ph-magnifying-glass" style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: var(--text-muted);"></i>
              <input type="text" placeholder="Search SKU, Products, Documents..." style="width: 100%; max-width: 400px; padding: 0.6rem 1rem 0.6rem 2.5rem; border: 1px solid var(--border-color); border-radius: var(--radius-full); background: var(--bg-body); outline: none;">
            </div>
            
            <div style="display: flex; align-items: center; gap: 1rem;">
              <button style="position: relative; padding: 0.5rem; color: var(--text-muted);">
                <i class="ph ph-bell" style="font-size: 1.25rem;"></i>
                <span style="position: absolute; top: 0.25rem; right: 0.25rem; width: 8px; height: 8px; background: var(--danger); border-radius: 50%;"></span>
              </button>
            </div>
          </div>
        </header>

        <!-- Dynamic Page Content -->
        <div id="page-content" class="page-content">
          <!-- Handled by app.js router -->
        </div>
      </main>
    </div>
  `;
}

export function handleLayoutEvents() {
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      logout();
      window.location.hash = '#login';
    });
  }
}
