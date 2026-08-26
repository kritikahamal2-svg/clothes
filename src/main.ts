import './index.css';
import { state, subscribe } from './state';
import { renderNavbar, attachNavbarEvents } from './components/Navbar';
import { renderFooter, attachFooterEvents } from './components/Footer';
import { renderHomeView, attachHomeEvents } from './views/HomeView';
import { renderShopView, attachShopEvents } from './views/ShopView';
import { renderPdpView, attachPdpEvents } from './views/PdpView';
import { renderCartView, attachCartEvents } from './views/CartView';
import { renderCheckoutView, attachCheckoutEvents } from './views/CheckoutView';
import { renderDashboardView, attachDashboardEvents } from './views/DashboardView';

function renderApp() {
  const root = document.getElementById('app') || document.getElementById('root');
  if (!root) return;

  const isCheckout = state.currentView === 'checkout';

  let viewHtml = '';
  switch (state.currentView) {
    case 'home':
      viewHtml = renderHomeView();
      break;
    case 'shop':
      viewHtml = renderShopView();
      break;
    case 'pdp':
      viewHtml = renderPdpView();
      break;
    case 'cart':
      viewHtml = renderCartView();
      break;
    case 'checkout':
      viewHtml = renderCheckoutView();
      break;
    case 'dashboard':
      viewHtml = renderDashboardView();
      break;
    default:
      viewHtml = renderHomeView();
  }

  root.innerHTML = `
    <div class="min-h-screen flex flex-col bg-[#f9f6f1] text-[#1d1b19] selection:bg-[#f4c2c2] selection:text-[#1a1a1a]">
      ${!isCheckout ? renderNavbar() : ''}
      <div class="flex-1">
        ${viewHtml}
      </div>
      ${!isCheckout ? renderFooter() : ''}
      <div id="toast-container" class="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none"></div>
    </div>
  `;

  // Attach dynamic event listeners based on the rendered view
  if (!isCheckout) {
    attachNavbarEvents();
    attachFooterEvents();
  }

  switch (state.currentView) {
    case 'home':
      attachHomeEvents();
      break;
    case 'shop':
      attachShopEvents();
      break;
    case 'pdp':
      attachPdpEvents();
      break;
    case 'cart':
      attachCartEvents();
      break;
    case 'checkout':
      attachCheckoutEvents();
      break;
    case 'dashboard':
      attachDashboardEvents();
      break;
  }
}

// Subscribe to state updates
subscribe(renderApp);

// Initial boot
document.addEventListener('DOMContentLoaded', () => {
  renderApp();
});

// Fallback in case DOM is already ready
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  renderApp();
}
