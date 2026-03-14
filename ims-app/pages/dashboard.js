import { getState } from '../js/store.js';

export function renderDashboard() {
  const state = getState();
  const products = state.products || [];
  const movements = state.movements || [];

  // Calculate KPIs
  const totalProducts = products.reduce((sum, p) => sum + (p.stock || 0), 0);
  const lowStockItems = products.filter(p => p.stock > 0 && p.stock <= (p.reorderLevel || 10)).length;
  const outOfStockItems = products.filter(p => p.stock === 0).length;

  const pendingReceipts = movements.filter(m => m.type === 'receipt' && m.status === 'pending').length;
  const pendingDeliveries = movements.filter(m => m.type === 'delivery' && m.status === 'pending').length;
  const pendingTransfers = movements.filter(m => m.type === 'transfer' && m.status === 'pending').length;

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Dashboard Snapshot</h1>
        <p style="color: var(--text-muted); margin-top: 0.25rem;">Overview of your inventory operations today.</p>
      </div>
      <div>
        <button class="btn btn-primary">
          <i class="ph ph-plus"></i> New Operation
        </button>
      </div>
    </div>

    <!-- Filters Section -->
    <div class="glass-panel" style="padding: 1rem; margin-bottom: 2rem; display: flex; gap: 1rem; flex-wrap: wrap;">
      <select class="form-input" style="width: auto; flex: 1; min-width: 150px;">
        <option value="">All Document Types</option>
        <option value="receipt">Receipts</option>
        <option value="delivery">Deliveries</option>
        <option value="transfer">Transfers</option>
        <option value="adjustment">Adjustments</option>
      </select>
      <select class="form-input" style="width: auto; flex: 1; min-width: 150px;">
        <option value="">All Statuses</option>
        <option value="draft">Draft</option>
        <option value="waiting">Waiting</option>
        <option value="ready">Ready</option>
        <option value="done">Done</option>
        <option value="canceled">Canceled</option>
      </select>
      <select class="form-input" style="width: auto; flex: 1; min-width: 150px;">
        <option value="">All Locations</option>
        ${state.locations.map(l => `<option value="${l.id}">${l.name}</option>`).join('')}
      </select>
      <select class="form-input" style="width: auto; flex: 1; min-width: 150px;">
        <option value="">All Categories</option>
        <option value="raw">Raw Materials</option>
        <option value="finished">Finished Goods</option>
      </select>
    </div>

    <!-- KPI Grid -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
      <div class="glass-panel" style="padding: 1.5rem; display: flex; align-items: center; gap: 1rem;">
        <div style="background: var(--primary-100); color: var(--primary-600); width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
          <i class="ph ph-package"></i>
        </div>
        <div>
          <p style="color: var(--text-muted); font-size: 0.875rem; font-weight: 500;">Total Products in Stock</p>
          <h2 style="font-size: 1.75rem; font-weight: 700; color: var(--secondary-900);">${totalProducts}</h2>
        </div>
      </div>

      <div class="glass-panel" style="padding: 1.5rem; display: flex; align-items: center; gap: 1rem;">
        <div style="background: #fee2e2; color: var(--danger); width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
          <i class="ph ph-warning-circle"></i>
        </div>
        <div>
          <p style="color: var(--text-muted); font-size: 0.875rem; font-weight: 500;">Low / Out of Stock</p>
          <h2 style="font-size: 1.75rem; font-weight: 700; color: var(--secondary-900);">${lowStockItems} / ${outOfStockItems}</h2>
        </div>
      </div>

      <div class="glass-panel" style="padding: 1.5rem; display: flex; align-items: center; gap: 1rem;">
        <div style="background: #e0e7ff; color: #4f46e5; width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
          <i class="ph ph-download"></i>
        </div>
        <div>
          <p style="color: var(--text-muted); font-size: 0.875rem; font-weight: 500;">Pending Receipts</p>
          <h2 style="font-size: 1.75rem; font-weight: 700; color: var(--secondary-900);">${pendingReceipts}</h2>
        </div>
      </div>

      <div class="glass-panel" style="padding: 1.5rem; display: flex; align-items: center; gap: 1rem;">
        <div style="background: #fef3c7; color: var(--warning); width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
          <i class="ph ph-upload"></i>
        </div>
        <div>
          <p style="color: var(--text-muted); font-size: 0.875rem; font-weight: 500;">Pending Deliveries</p>
          <h2 style="font-size: 1.75rem; font-weight: 700; color: var(--secondary-900);">${pendingDeliveries}</h2>
        </div>
      </div>

      <div class="glass-panel" style="padding: 1.5rem; display: flex; align-items: center; gap: 1rem;">
        <div style="background: var(--primary-100); color: var(--primary-600); width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
          <i class="ph ph-arrows-left-right"></i>
        </div>
        <div>
          <p style="color: var(--text-muted); font-size: 0.875rem; font-weight: 500;">Scheduled Transfers</p>
          <h2 style="font-size: 1.75rem; font-weight: 700; color: var(--secondary-900);">${pendingTransfers}</h2>
        </div>
      </div>
    </div>
    
    <!-- Placeholder for charts or recent activity -->
    <div class="glass-panel" style="padding: 1.5rem; min-height: 300px; display: flex; align-items: center; justify-content: center; flex-direction: column;">
      <i class="ph ph-chart-line-up" style="font-size: 3rem; color: var(--primary-100); margin-bottom: 1rem;"></i>
      <h3 style="color: var(--text-muted); font-weight: 500;">Activity Chart (Mock)</h3>
      <p style="color: var(--text-light); font-size: 0.875rem;">Interactive charts will appear here</p>
    </div>
  `;
}
