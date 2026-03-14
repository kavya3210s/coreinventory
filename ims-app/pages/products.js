import { getState, setState } from '../js/store.js';

export function renderProducts() {
  const state = getState();
  const products = state.products || [];

  const tbody = products.length ? products.map(p => `
    <tr>
      <td style="padding: 1rem; border-bottom: 1px solid var(--border-color);">
        <div style="font-weight: 500; color: var(--secondary-900);">${p.name}</div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">SKU: ${p.sku}</div>
      </td>
      <td style="padding: 1rem; border-bottom: 1px solid var(--border-color); color: var(--text-muted);">${p.category}</td>
      <td style="padding: 1rem; border-bottom: 1px solid var(--border-color); color: var(--text-muted);">${p.uom}</td>
      <td style="padding: 1rem; border-bottom: 1px solid var(--border-color);">
        <span style="display: inline-block; padding: 0.25rem 0.5rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; background: ${p.stock <= p.reorderLevel ? '#fee2e2' : 'var(--primary-100)'}; color: ${p.stock <= p.reorderLevel ? 'var(--danger)' : 'var(--primary-700)'};">
          ${p.stock}
        </span>
      </td>
      <td style="padding: 1rem; border-bottom: 1px solid var(--border-color);">
        <button class="btn btn-secondary" style="padding: 0.5rem; border: none; shadow: none;" onclick="window.editProduct(${p.id})">
          <i class="ph ph-pencil-simple"></i>
        </button>
      </td>
    </tr>
  `).join('') : `
    <tr><td colspan="5" style="padding: 2rem; text-align: center; color: var(--text-muted);">No products found. Create one.</td></tr>
  `;

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Products</h1>
        <p style="color: var(--text-muted); margin-top: 0.25rem;">Manage your master product list and stock levels.</p>
      </div>
      <div>
        <button id="btnNewProduct" class="btn btn-primary">
          <i class="ph ph-plus"></i> Add Product
        </button>
      </div>
    </div>

    <!-- Products Table -->
    <div class="glass-panel" style="overflow-x: auto;">
      <table style="width: 100%; border-collapse: collapse; text-align: left;">
        <thead>
          <tr style="background-color: var(--secondary-50);">
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">Product Info</th>
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">Category</th>
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">UoM</th>
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">On Hand</th>
            <th style="padding: 1rem; border-bottom: 2px solid var(--border-color); font-weight: 600; color: var(--secondary-900);">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${tbody}
        </tbody>
      </table>
    </div>

    <!-- Product Modal (Hidden by default) -->
    <div id="productModal" class="hidden" style="position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 50; padding: 1rem;">
      <div class="glass-panel" style="width: 100%; max-width: 500px; padding: 2rem; background: var(--bg-surface);">
        <h2 id="modalTitle" style="margin-bottom: 1.5rem;">New Product</h2>
        
        <form id="productForm">
          <input type="hidden" id="prodId">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div class="form-group" style="grid-column: span 2;">
              <label class="form-label">Product Name</label>
              <input type="text" id="prodName" class="form-input" required>
            </div>
            <div class="form-group">
              <label class="form-label">SKU / Code</label>
              <input type="text" id="prodSku" class="form-input" required>
            </div>
            <div class="form-group">
              <label class="form-label">Category</label>
              <select id="prodCategory" class="form-input" required>
                <option value="Raw Materials">Raw Materials</option>
                <option value="Finished Goods">Finished Goods</option>
                <option value="Equipment">Equipment</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Unit of Measure</label>
              <select id="prodUom" class="form-input" required>
                <option value="Units">Units</option>
                <option value="kg">kg</option>
                <option value="Liters">Liters</option>
                <option value="Pack">Pack</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Initial Stock</label>
              <input type="number" id="prodStock" class="form-input" min="0" value="0" required>
            </div>
            <div class="form-group">
              <label class="form-label">Reorder Level</label>
              <input type="number" id="prodReorder" class="form-input" min="0" value="10" required>
            </div>
          </div>
          
          <div style="display: flex; justify-content: flex-end; gap: 1rem; margin-top: 1.5rem;">
            <button type="button" id="btnCancelProduct" class="btn btn-secondary">Cancel</button>
            <button type="submit" class="btn btn-primary">Save Product</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function handleProductsEvents() {
  const btnNewProduct = document.getElementById('btnNewProduct');
  const modal = document.getElementById('productModal');
  const btnCancel = document.getElementById('btnCancelProduct');
  const form = document.getElementById('productForm');
  
  const showModal = () => modal.classList.remove('hidden');
  const hideModal = () => {
    modal.classList.add('hidden');
    form.reset();
    document.getElementById('prodId').value = '';
    document.getElementById('modalTitle').textContent = 'New Product';
    document.getElementById('prodStock').disabled = false; // can only set initial stock for new
  };

  if (btnNewProduct) btnNewProduct.addEventListener('click', showModal);
  if (btnCancel) btnCancel.addEventListener('click', hideModal);

  // Expose edit globally for onClick
  window.editProduct = (id) => {
    const state = getState();
    const product = state.products.find(p => p.id === id);
    if (!product) return;
    
    document.getElementById('prodId').value = product.id;
    document.getElementById('prodName').value = product.name;
    document.getElementById('prodSku').value = product.sku;
    document.getElementById('prodCategory').value = product.category;
    document.getElementById('prodUom').value = product.uom;
    document.getElementById('prodStock').value = product.stock;
    document.getElementById('prodStock').disabled = true; // disable editing stock here
    document.getElementById('prodReorder').value = product.reorderLevel;
    
    document.getElementById('modalTitle').textContent = 'Edit Product';
    showModal();
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const state = getState();
      const products = [...(state.products || [])];
      
      const id = document.getElementById('prodId').value;
      const productObj = {
        name: document.getElementById('prodName').value,
        sku: document.getElementById('prodSku').value,
        category: document.getElementById('prodCategory').value,
        uom: document.getElementById('prodUom').value,
        reorderLevel: parseInt(document.getElementById('prodReorder').value, 10),
      };

      if (id) {
        // Edit
        const idx = products.findIndex(p => p.id === parseInt(id, 10));
        products[idx] = { ...products[idx], ...productObj };
      } else {
        // Create
        productObj.id = Date.now();
        productObj.stock = parseInt(document.getElementById('prodStock').value, 10);
        products.push(productObj);
      }

      setState({ products });
      hideModal();
    });
  }
}
