import { getState } from '../js/store.js';

export function renderLedger() {
  const state = getState();
  const products = state.products || [];
  
  // Get all movements that are "done" to act as an immutable ledger
  const ledgerEntries = (state.movements || [])
    .filter(m => m.status === 'done')
    .sort((a, b) => new Date(b.validatedAt) - new Date(a.validatedAt));

  const tbody = ledgerEntries.length ? ledgerEntries.map(m => {
    const product = products.find(p => p.id === parseInt(m.productId));
    const qtyText = (m.type === 'receipt' || m.type === 'adjustment') ? `+${m.quantity}` : (m.type === 'delivery' ? `-${m.quantity}` : `${m.quantity} (Transfer)`);
    const color = (m.type === 'receipt' || m.type === 'adjustment') ? 'var(--success)' : (m.type === 'delivery' ? 'var(--danger)' : 'var(--primary-600)');
    
    return `
      <tr>
        <td style="padding: 1rem; border-bottom: 1px solid var(--border-color); font-size: 0.875rem; color: var(--text-muted);">
          ${new Date(m.validatedAt).toLocaleString()}
        </td>
        <td style="padding: 1rem; border-bottom: 1px solid var(--border-color); font-weight: 500;">
          ${m.id}
        </td>
        <td style="padding: 1rem; border-bottom: 1px solid var(--border-color);">
          <span style="text-transform: capitalize;">${m.type}</span>
        </td>
        <td style="padding: 1rem; border-bottom: 1px solid var(--border-color);">
          ${product?.name || 'Unknown Item'}
        </td>
        <td style="padding: 1rem; border-bottom: 1px solid var(--border-color); font-weight: 600; color: ${color};">
          ${qtyText}
        </td>
        <td style="padding: 1rem; border-bottom: 1px solid var(--border-color); font-size: 0.875rem; color: var(--text-muted);">
          ${m.validatedBy}
        </td>
      </tr>
    `;
  }).join('') : `
    <tr><td colspan="6" style="padding: 2rem; text-align: center; color: var(--text-muted);">No recorded movements in the ledger yet. Validate some operations.</td></tr>
  `;

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Stock Ledger</h1>
        <p style="color: var(--text-muted); margin-top: 0.25rem;">Immutable log of all completed operations.</p>
      </div>
      <div>
        <button class="btn btn-secondary" onclick="window.print()">
          <i class="ph ph-printer"></i> Print Report
        </button>
      </div>
    </div>

    <div class="glass-panel" style="overflow-x: auto;">
      <table style="width: 100%; border-collapse: collapse; text-align: left;">
        <thead>
          <tr style="background-color: var(--secondary-50);">
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">Date Validated</th>
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">Ref ID</th>
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">Type</th>
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">Product</th>
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">Qty Flow</th>
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">User</th>
          </tr>
        </thead>
        <tbody>
          ${tbody}
        </tbody>
      </table>
    </div>
  `;
}
