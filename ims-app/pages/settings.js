import { getState, setState, getUser, logout } from '../js/store.js';

export function renderSettings() {
  const state = getState();
  const user = getUser();
  const locations = state.locations || [];

  const locList = locations.map(l => `
    <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; border-bottom: 1px solid var(--border-color);">
      <div>
        <div style="font-weight: 500;">${l.name}</div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">ID: ${l.id}</div>
      </div>
    </div>
  `).join('');

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Settings & Profile</h1>
        <p style="color: var(--text-muted); margin-top: 0.25rem;">Manage your system configuration and personal account.</p>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
      <!-- Profile Section -->
      <div class="glass-panel" style="padding: 2rem;">
        <h2 style="margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem;"><i class="ph ph-user" style="color: var(--primary-600);"></i> My Profile</h2>
        
        <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem;">
          <div style="width: 64px; height: 64px; border-radius: 50%; background: var(--primary-100); color: var(--primary-700); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.5rem;">
            ${user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div>
            <h3 style="font-weight: 600;">${user?.name || 'Administrator'}</h3>
            <p style="color: var(--text-muted); font-size: 0.875rem;">${user?.email}</p>
            <span style="display: inline-block; padding: 0.2rem 0.5rem; background: var(--secondary-100); color: var(--secondary-800); border-radius: 4px; font-size: 0.75rem; margin-top: 0.5rem;">Role: ${user?.role}</span>
          </div>
        </div>
        
        <button id="btnSignOutFull" class="btn btn-secondary btn-block" style="color: var(--danger);">Sign Out of IMS</button>
      </div>

      <!-- Warehouse Locations -->
      <div class="glass-panel" style="padding: 2rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
          <h2 style="display: flex; align-items: center; gap: 0.5rem;"><i class="ph ph-buildings" style="color: var(--primary-600);"></i> Locations</h2>
        </div>
        
        <form id="addLocationForm" style="display: flex; gap: 0.5rem; margin-bottom: 1.5rem;">
          <input type="text" id="newLocName" class="form-input" placeholder="New Warehouse / Rack Name" required>
          <button type="submit" class="btn btn-primary">Add</button>
        </form>

        <div style="border: 1px solid var(--border-color); border-radius: var(--radius-sm); max-height: 250px; overflow-y: auto;">
          ${locList.length ? locList : '<div style="padding: 1rem; text-align: center; color: var(--text-muted);">No locations configured.</div>'}
        </div>
      </div>
    </div>
  `;
}

export function handleSettingsEvents() {
  const form = document.getElementById('addLocationForm');
  const btnSignOut = document.getElementById('btnSignOutFull');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('newLocName').value;
      if (!name) return;

      const state = getState();
      const locations = [...(state.locations || [])];
      locations.push({
        id: Date.now(),
        name
      });
      setState({ locations });
    });
  }

  if (btnSignOut) {
    btnSignOut.addEventListener('click', () => {
      logout();
      window.location.hash = '#login';
    });
  }
}
