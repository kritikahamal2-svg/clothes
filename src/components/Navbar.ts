import { state, navigateTo, notify } from '../state';
import { PRODUCTS } from '../data';

export function renderNavbar(): string {
  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = state.wishlist.length;
  const isDashboard = state.currentView === 'dashboard';
  const isShop = state.currentView === 'shop' || state.currentView === 'pdp';
  const isHome = state.currentView === 'home';

  return `
    <header class="sticky top-0 z-40 bg-[#fef8f3]/90 backdrop-blur-md border-b border-[#e7e1dd] transition-all">
      <!-- Announcement bar -->
      <div class="bg-[#1a1a1a] text-[#fef8f3] text-[11px] uppercase tracking-[0.18em] py-2 text-center font-medium">
        Complimentary worldwide shipping on orders over $200 &mdash; Code <span class="text-[#f4c2c2] font-semibold">SPRING20</span> for 20% off
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <!-- Mobile Menu Button -->
        <button id="mobile-menu-btn" class="lg:hidden p-2 text-[#1d1b19] hover:opacity-70 focus:outline-none" aria-label="Toggle menu">
          <span class="material-symbols-outlined text-2xl">menu</span>
        </button>

        <!-- Desktop Navigation Links -->
        <nav class="hidden lg:flex items-center space-x-9">
          <button data-nav="shop" class="text-sm tracking-[0.08em] uppercase font-medium transition-colors ${
            isShop ? 'text-[#1a1a1a] font-semibold border-b border-[#1a1a1a] pb-0.5' : 'text-[#504444] hover:text-[#1a1a1a]'
          }">Shop</button>
          <button data-nav="shop" data-cat="Dresses" class="text-sm tracking-[0.08em] uppercase font-medium text-[#504444] hover:text-[#1a1a1a] transition-colors">Collections</button>
          <button data-nav="home" class="text-sm tracking-[0.08em] uppercase font-medium ${
            isHome ? 'text-[#1a1a1a] font-semibold' : 'text-[#504444] hover:text-[#1a1a1a]'
          } transition-colors">Editorial</button>
          <button id="nav-about-btn" class="text-sm tracking-[0.08em] uppercase font-medium text-[#504444] hover:text-[#1a1a1a] transition-colors">About</button>
        </nav>

        <!-- Brand Logo -->
        <div class="flex-1 lg:flex-none text-center">
          <button data-nav="home" class="text-2xl sm:text-3xl font-serif tracking-tight font-bold text-[#1a1a1a] hover:opacity-85 transition-opacity">
            <span class="italic font-normal">kri</span>.clo
          </button>
        </div>

        <!-- Utility Icons -->
        <div class="flex items-center space-x-4 sm:space-x-6">
          <!-- Search trigger -->
          <button id="btn-open-search" class="p-2 text-[#1d1b19] hover:opacity-70 transition-opacity" title="Search">
            <span class="material-symbols-outlined text-[22px]">search</span>
          </button>

          <!-- User Dashboard -->
          <button data-nav="dashboard" class="relative p-2 text-[#1d1b19] hover:opacity-70 transition-opacity ${
            isDashboard ? 'text-[#1a1a1a]' : ''
          }" title="Account">
            <span class="material-symbols-outlined text-[22px]">person</span>
            ${isDashboard ? '<span class="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#1a1a1a] rounded-full"></span>' : ''}
          </button>

          <!-- Wishlist -->
          <button id="btn-wishlist-nav" class="relative p-2 text-[#1d1b19] hover:opacity-70 transition-opacity" title="Wishlist">
            <span class="material-symbols-outlined text-[22px]">favorite</span>
            ${
              wishlistCount > 0
                ? `<span class="absolute 1 top-1 -right-0.5 w-4 h-4 bg-[#7b5455] text-white text-[10px] rounded-full flex items-center justify-center font-medium">${wishlistCount}</span>`
                : ''
            }
          </button>

          <!-- Shopping Bag -->
          <button data-nav="cart" class="relative p-2 text-[#1d1b19] hover:opacity-70 transition-opacity" title="Shopping Bag">
            <span class="material-symbols-outlined text-[22px]">shopping_bag</span>
            ${
              cartCount > 0
                ? `<span class="absolute top-1 -right-0.5 w-4 h-4 bg-[#1a1a1a] text-white text-[10px] rounded-full flex items-center justify-center font-medium">${cartCount}</span>`
                : ''
            }
          </button>
        </div>
      </div>

      <!-- Live Search Drawer / Overlay -->
      <div id="search-modal" class="${state.isSearchOpen ? 'block' : 'hidden'} absolute top-full left-0 w-full bg-[#fef8f3] border-b border-[#e7e1dd] shadow-xl px-4 py-6 z-50">
        <div class="max-w-3xl mx-auto">
          <div class="relative flex items-center">
            <span class="material-symbols-outlined absolute left-4 text-[#827473]">search</span>
            <input 
              type="text" 
              id="search-input" 
              placeholder="Search silk dresses, blazers, knitwear..." 
              value="${state.searchQuery}"
              class="w-full bg-white pl-12 pr-10 py-3.5 rounded-full border border-[#d4c2c2] text-sm focus:outline-none focus:border-[#1a1a1a] shadow-inner"
            />
            <button id="btn-close-search" class="absolute right-4 text-[#827473] hover:text-[#1a1a1a]">
              <span class="material-symbols-outlined text-lg">close</span>
            </button>
          </div>

          <!-- Quick Search Results -->
          <div id="search-results-list" class="mt-4 max-h-80 overflow-y-auto space-y-2">
            ${renderSearchResults(state.searchQuery)}
          </div>
        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      <div id="mobile-drawer" class="hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-sm">
        <div class="bg-[#fef8f3] w-4/5 max-w-sm h-full p-6 flex flex-col justify-between shadow-2xl">
          <div>
            <div class="flex items-center justify-between pb-6 border-b border-[#e7e1dd]">
              <span class="text-2xl font-serif font-bold text-[#1a1a1a]"><span class="italic font-normal">kri</span>.clo</span>
              <button id="mobile-drawer-close" class="p-2 text-[#1d1b19]">
                <span class="material-symbols-outlined">close</span>
              </button>
            </div>
            <nav class="mt-8 flex flex-col space-y-5">
              <button data-nav="home" class="mobile-nav-link text-left text-lg font-serif tracking-wide py-2 text-[#1a1a1a] border-b border-[#f3ede8]">Editorial Home</button>
              <button data-nav="shop" class="mobile-nav-link text-left text-lg font-serif tracking-wide py-2 text-[#1a1a1a] border-b border-[#f3ede8]">Shop All Clothing</button>
              <button data-nav="cart" class="mobile-nav-link text-left text-lg font-serif tracking-wide py-2 text-[#1a1a1a] border-b border-[#f3ede8]">Shopping Cart (${cartCount})</button>
              <button data-nav="dashboard" class="mobile-nav-link text-left text-lg font-serif tracking-wide py-2 text-[#1a1a1a] border-b border-[#f3ede8]">My Account & Orders</button>
            </nav>
          </div>
          <div class="text-xs text-[#827473] tracking-wider uppercase">
            &copy; 2026 kri.clo boutique. All rights reserved.
          </div>
        </div>
      </div>
    </header>
  `;
}

function renderSearchResults(query: string): string {
  if (!query.trim()) {
    return `
      <div class="text-xs text-[#827473] py-2 px-2 uppercase tracking-wider font-medium">Popular Searches</div>
      <div class="flex flex-wrap gap-2 pt-1">
        <button data-quick-search="Silk" class="px-3 py-1.5 bg-white border border-[#e7e1dd] rounded-full text-xs hover:border-[#1a1a1a] transition-colors">Silk Slip</button>
        <button data-quick-search="Trench" class="px-3 py-1.5 bg-white border border-[#e7e1dd] rounded-full text-xs hover:border-[#1a1a1a] transition-colors">Ivory Trench</button>
        <button data-quick-search="Blazer" class="px-3 py-1.5 bg-white border border-[#e7e1dd] rounded-full text-xs hover:border-[#1a1a1a] transition-colors">Noir Blazer</button>
        <button data-quick-search="Cashmere" class="px-3 py-1.5 bg-white border border-[#e7e1dd] rounded-full text-xs hover:border-[#1a1a1a] transition-colors">Cashmere Knit</button>
      </div>
    `;
  }

  const matches = PRODUCTS.filter(
    p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
  );

  if (matches.length === 0) {
    return `<div class="text-sm text-[#827473] py-6 text-center">No products found matching "${query}". Try another search term.</div>`;
  }

  return matches
    .map(
      p => `
      <div data-product-id="${p.id}" class="search-item-row flex items-center justify-between p-3 rounded-lg bg-white border border-[#f3ede8] hover:border-[#1a1a1a] cursor-pointer transition-all">
        <div class="flex items-center gap-3.5">
          <img src="${p.images[0]}" alt="${p.name}" class="w-12 h-14 object-cover rounded" />
          <div>
            <div class="font-medium text-sm text-[#1a1a1a]">${p.name}</div>
            <div class="text-xs text-[#827473]">${p.category} &bull; $${p.price.toFixed(2)}</div>
          </div>
        </div>
        <span class="material-symbols-outlined text-[#827473] text-sm">arrow_forward</span>
      </div>
    `
    )
    .join('');
}

export function attachNavbarEvents() {
  // Navigation clicks
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const target = (el as HTMLElement).getAttribute('data-nav') as any;
      const cat = (el as HTMLElement).getAttribute('data-cat');
      if (cat) {
        state.shopFilterCategory = cat;
      }
      state.isSearchOpen = false;
      navigateTo(target);
    });
  });

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileDrawerClose = document.getElementById('mobile-drawer-close');

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      mobileDrawer.classList.remove('hidden');
    });
  }

  if (mobileDrawerClose && mobileDrawer) {
    mobileDrawerClose.addEventListener('click', () => {
      mobileDrawer.classList.add('hidden');
    });
  }

  document.querySelectorAll('.mobile-nav-link').forEach(btn => {
    btn.addEventListener('click', () => {
      if (mobileDrawer) mobileDrawer.classList.add('hidden');
    });
  });

  // Search Toggle
  const openSearch = document.getElementById('btn-open-search');
  const closeSearch = document.getElementById('btn-close-search');
  const searchInput = document.getElementById('search-input') as HTMLInputElement;

  if (openSearch) {
    openSearch.addEventListener('click', () => {
      state.isSearchOpen = !state.isSearchOpen;
      notify();
      setTimeout(() => {
        const inp = document.getElementById('search-input');
        if (inp) (inp as HTMLInputElement).focus();
      }, 100);
    });
  }

  if (closeSearch) {
    closeSearch.addEventListener('click', () => {
      state.isSearchOpen = false;
      state.searchQuery = '';
      notify();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', e => {
      state.searchQuery = (e.target as HTMLInputElement).value;
      const container = document.getElementById('search-results-list');
      if (container) {
        container.innerHTML = renderSearchResults(state.searchQuery);
        attachSearchItemEvents();
      }
    });
  }

  attachSearchItemEvents();

  // Wishlist icon click in navbar -> direct to dashboard wishlist tab
  const wishlistNav = document.getElementById('btn-wishlist-nav');
  if (wishlistNav) {
    wishlistNav.addEventListener('click', () => {
      state.dashboardTab = 'wishlist';
      navigateTo('dashboard');
    });
  }

  // About button scroll or modal
  const aboutBtn = document.getElementById('nav-about-btn');
  if (aboutBtn) {
    aboutBtn.addEventListener('click', () => {
      if (state.currentView !== 'home') {
        navigateTo('home');
      }
      setTimeout(() => {
        const footer = document.querySelector('footer');
        if (footer) footer.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    });
  }
}

function attachSearchItemEvents() {
  document.querySelectorAll('.search-item-row').forEach(row => {
    row.addEventListener('click', () => {
      const pId = (row as HTMLElement).getAttribute('data-product-id');
      if (pId) {
        state.isSearchOpen = false;
        navigateTo('pdp', pId);
      }
    });
  });

  document.querySelectorAll('[data-quick-search]').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = (btn as HTMLElement).getAttribute('data-quick-search') || '';
      state.searchQuery = q;
      const inp = document.getElementById('search-input') as HTMLInputElement;
      if (inp) inp.value = q;
      const container = document.getElementById('search-results-list');
      if (container) {
        container.innerHTML = renderSearchResults(q);
        attachSearchItemEvents();
      }
    });
  });
}
