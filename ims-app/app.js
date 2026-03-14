import { initStore, getUser, logout } from './js/store.js';
import { renderLogin, handleLoginEvents, renderSignup, handleSignupEvents, renderForgot, handleForgotEvents } from './js/auth.js';
import { renderLayout, handleLayoutEvents } from './js/layout.js';

// Import Pages
import { renderDashboard } from './pages/dashboard.js';
import { renderProducts, handleProductsEvents } from './pages/products.js';
import { renderOperations, handleOperationsEvents } from './pages/operations.js';
import { renderLedger } from './pages/ledger.js';
import { renderSettings, handleSettingsEvents } from './pages/settings.js';
// ...

const app = document.getElementById('app');

function router() {
  const hash = window.location.hash || '#dashboard';
  const user = getUser();
  
  // Public routes
  if (hash === '#login') {
    app.innerHTML = renderLogin();
    handleLoginEvents();
    return;
  }
  if (hash === '#signup') {
    app.innerHTML = renderSignup();
    handleSignupEvents();
    return;
  }
  if (hash === '#forgot') {
    app.innerHTML = renderForgot();
    handleForgotEvents();
    return;
  }

  // Protected routes fallback
  if (!user) {
    window.location.hash = '#login';
    return;
  }

  // Main App Shell
  app.innerHTML = renderLayout(user);
  handleLayoutEvents();
  
  const pageContainer = document.getElementById('page-content');
  
  // Basic Switch
  switch(hash) {
    case '#dashboard':
      pageContainer.innerHTML = renderDashboard();
      break;
    case '#products':
      pageContainer.innerHTML = renderProducts();
      handleProductsEvents();
      break;
    case '#receipts':
      pageContainer.innerHTML = renderOperations('receipt');
      handleOperationsEvents('receipt');
      break;
    case '#deliveries':
      pageContainer.innerHTML = renderOperations('delivery');
      handleOperationsEvents('delivery');
      break;
    case '#transfers':
      pageContainer.innerHTML = renderOperations('transfer');
      handleOperationsEvents('transfer');
      break;
    case '#adjustments':
      pageContainer.innerHTML = renderOperations('adjustment');
      handleOperationsEvents('adjustment');
      break;
    case '#ledger':
      pageContainer.innerHTML = renderLedger();
      break;
    case '#settings':
      pageContainer.innerHTML = renderSettings();
      handleSettingsEvents();
      break;
    default:
      pageContainer.innerHTML = '<h2>404 Not Found</h2>';
  }
}

// Global initialization
window.addEventListener('hashchange', router);
window.addEventListener('ims_state_changed', router); // Re-render on state changes

document.addEventListener('DOMContentLoaded', () => {
  initStore();
  router();
});
