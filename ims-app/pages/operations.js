import { getState, setState, getUser } from '../js/store.js';

const OP_TITLES = {
  receipt: { title: 'Receipts', desc: 'Manage incoming goods from vendors.', addBtn: 'New Receipt', icon: 'ph-download', color: 'var(--success)' },
  delivery: { title: 'Deliveries', desc: 'Manage outgoing orders to customers.', addBtn: 'New Delivery', icon: 'ph-upload', color: 'var(--warning)' },
  transfer: { title: 'Internal Transfers', desc: 'Move stock between locations.', addBtn: 'New Transfer', icon: 'ph-arrows-left-right', color: 'var(--primary-600)' },
  adjustment: { title: 'Stock Adjustments', desc: 'Fix mismatches in recorded stock.', addBtn: 'New Adjustment', icon: 'ph-sliders', color: 'var(--info)' }
};

export function renderOperations(type) {
  const state = getState();
  const info = OP_TITLES[type];
  const movements = (state.movements || []).filter(m => m.type === type);
  const products = state.products || [];
  const locations = state.locations || [];

  const tbody = movements.length ? movements.map(m => `
    <tr>
      <td style="padding: 1rem; border-bottom: 1px solid var(--border-color); font-weight: 500;">
        ${m.id}
      </td>
      <td style="padding: 1rem; border-bottom: 1px solid var(--border-color); color: var(--text-muted);">
        ${new Date(m.date).toLocaleDateString()}
      </td>
      <td style="padding: 1rem; border-bottom: 1px solid var(--border-color);">
        ${products.find(p => p.id === parseInt(m.productId))?.name || 'Unknown'}
      </td>
      <td style="padding: 1rem; border-bottom: 1px solid var(--border-color); color: var(--text-main);">
        ${m.quantity}
      </td>
      <td style="padding: 1rem; border-bottom: 1px solid var(--border-color);">
        <span style="display: inline-block; padding: 0.25rem 0.5rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; 
          background: ${m.status === 'done' ? '#dcfce7' : '#fef3c7'}; 
          color: ${m.status === 'done' ? '#166534' : '#92400e'};">
          ${m.status.toUpperCase()}
        </span>
      </td>
      <td style="padding: 1rem; border-bottom: 1px solid var(--border-color);">
        ${m.status === 'pending' ? `<button class="btn btn-primary" style="padding: 0.4rem 0.75rem; font-size: 0.75rem;" onclick="window.validateOperation(${m.id})">Validate</button>` : `<i class="ph ph-check-circle" style="color: var(--success); font-size: 1.25rem;"></i>`}
      </td>
    </tr>
  `).join('') : `
    <tr><td colspan="6" style="padding: 2rem; text-align: center; color: var(--text-muted);">No ${info.title.toLowerCase()} found.</td></tr>
  `;

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title" style="display: flex; align-items: center; gap: 0.5rem;">
          <i class="${info.icon}" style="color: ${info.color};"></i>
          ${info.title}
        </h1>
        <p style="color: var(--text-muted); margin-top: 0.25rem;">${info.desc}</p>
      </div>
      <div>
        <button id="btnNewOp" class="btn btn-primary">
          <i class="ph ph-plus"></i> ${info.addBtn}
        </button>
      </div>
    </div>

    <!-- Operations Table -->
    <div class="glass-panel" style="overflow-x: auto;">
      <table style="width: 100%; border-collapse: collapse; text-align: left;">
        <thead>
          <tr style="background-color: var(--secondary-50);">
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">Ref ID</th>
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">Date</th>
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">Product</th>
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">Quantity</th>
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">Status</th>
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">Action</th>
          </tr>
        </thead>
        <tbody>
          ${tbody}
        </tbody>
      </table>
    </div>

    <!-- Modal Form -->
    <div id="opModal" class="hidden" style="position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 50; padding: 1rem;">
      <div class="glass-panel" style="width: 100%; max-width: 480px; padding: 2rem; background: var(--bg-surface);">
        <h2 style="margin-bottom: 1.5rem;">${info.addBtn}</h2>
        <form id="opForm" data-type="${type}">
          <div class="form-group">
            <label class="form-label">Product</label>
            <select id="opProduct" class="form-input" required>
              <option value="">Select Product...</option>
              ${products.map(p => `<option value="${p.id}">${p.name} (Stock: ${p.stock})</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Quantity</label>
            <input type="number" id="opQuantity" class="form-input" min="1" required>
          </div>
          
          ${type === 'transfer' ? `
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div class="form-group">
              <label class="form-label">From Location</label>
              <select id="opLocFrom" class="form-input" required>
                ${locations.map(l => `<option value="${l.id}">${l.name}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">To Location</label>
              <select id="opLocTo" class="form-input" required>
                ${locations.map(l => `<option value="${l.id}">${l.name}</option>`).join('')}
              </select>
            </div>
          </div>` : ''}

          <div style="display: flex; justify-content: flex-end; gap: 1rem; margin-top: 1.5rem;">
            <button type="button" id="btnCancelOp" class="btn btn-secondary">Cancel</button>
            <button type="submit" class="btn btn-primary">Create</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function handleOperationsEvents(type) {
  const btnNewOp = document.getElementById('btnNewOp');
  const modal = document.getElementById('opModal');
  const btnCancel = document.getElementById('btnCancelOp');
  const form = document.getElementById('opForm');

  const showModal = () => modal.classList.remove('hidden');
  const hideModal = () => { modal.classList.add('hidden'); form.reset(); };

  if (btnNewOp) btnNewOp.addEventListener('click', showModal);
  if (btnCancel) btnCancel.addEventListener('click', hideModal);

  window.validateOperation = (id) => {
    let state = getState();
    const movements = [...state.movements];
    const products = [...state.products];
    const user = getUser();
    
    const mIdx = movements.findIndex(m => m.id === id);
    if (mIdx === -1) return;
    const m = movements[mIdx];
    
    const pIdx = products.findIndex(p => p.id === parseInt(m.productId));
    if (pIdx === -1) return;
    const p = products[pIdx];

    const qty = parseInt(m.quantity, 10);

    if (m.type === 'receipt') {
      p.stock += qty;
    } else if (m.type === 'delivery') {
      if (p.stock < qty) return alert('Not enough stock to deliver!');
      p.stock -= qty;
    } else if (m.type === 'transfer') {
       // Simplify: Since MVP doesn't strictly track per-location stock yet, 
       // total stock remains same, just log it. 
    } else if (m.type === 'adjustment') {
      p.stock = qty; // For adjustment, the qty provided is the counted exact stock
    }

    m.status = 'done';
    m.validatedBy = user.name;
    m.validatedAt = new Date().toISOString();

    state.movements = movements;
    state.products = products;
    setState(state);
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const state = getState();
      const movements = [...(state.movements || [])];
      
      const newOp = {
        id: Math.floor(100000 + Math.random() * 900000), // Random 6 digit ref
        type: form.dataset.type,
        productId: document.getElementById('opProduct').value,
        quantity: parseInt(document.getElementById('opQuantity').value, 10),
        date: new Date().toISOString(),
        status: 'pending' // starts out as pending until Validated
      };

      if (newOp.type === 'transfer') {
        newOp.fromId = document.getElementById('opLocFrom').value;
        newOp.toId = document.getElementById('opLocTo').value;
        if (newOp.fromId === newOp.toId) {
          return alert('Source and destination locations cannot be the same');
        }
      }

      movements.push(newOp);
      setState({ movements });
      hideModal();
    });
  }
}
