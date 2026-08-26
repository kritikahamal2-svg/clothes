import { state, navigateTo, notify } from '../state';
import { PRODUCTS, Product } from '../data';
import { showToast } from '../components/Toast';

export function renderShopView(): string {
  // Filter products
  let filtered = [...PRODUCTS];

  if (state.shopFilterCategory && state.shopFilterCategory !== 'all') {
    filtered = filtered.filter(p => p.category.toLowerCase() === state.shopFilterCategory.toLowerCase());
  }

  if (state.shopFilterColor && state.shopFilterColor !== 'all') {
    filtered = filtered.filter(p => p.colors.some(c => c.name.toLowerCase() === state.shopFilterColor.toLowerCase()));
  }

  if (state.shopFilterSize && state.shopFilterSize !== 'all') {
    filtered = filtered.filter(p => p.sizes.includes(state.shopFilterSize));
  }

  // Sort
  if (state.shopSortBy === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.shopSortBy === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.shopSortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  const isGrid = state.shopViewMode === 'grid';

  return `
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
      <!-- Breadcrumbs -->
      <nav class="flex items-center space-x-2 text-xs text-[#827473] mb-6">
        <button data-nav="home" class="hover:text-[#1a1a1a] transition-colors">Home</button>
        <span>/</span>
        <button data-nav="shop" class="hover:text-[#1a1a1a] transition-colors">Women</button>
        <span>/</span>
        <span class="text-[#1a1a1a] font-medium">Clothing</span>
      </nav>

      <!-- Header & Count -->
      <div class="flex flex-col sm:flex-row sm:items-baseline justify-between pb-6 border-b border-[#e7e1dd] mb-8 gap-4">
        <div>
          <h1 class="text-3xl sm:text-4xl font-serif text-[#1a1a1a]">Clothing</h1>
          <p class="text-xs text-[#827473] mt-1">Showing ${filtered.length} curated archival pieces</p>
        </div>

        <!-- Toolbar: Sort & Layout -->
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-2">
            <label for="shop-sort" class="text-xs font-semibold uppercase tracking-wider text-[#827473]">Sort By:</label>
            <select id="shop-sort" class="bg-white border border-[#d4c2c2] text-xs font-medium text-[#1a1a1a] rounded-lg px-3 py-2 focus:outline-none focus:border-[#1a1a1a] cursor-pointer">
              <option value="featured" ${state.shopSortBy === 'featured' ? 'selected' : ''}>Featured & Newest</option>
              <option value="price-asc" ${state.shopSortBy === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
              <option value="price-desc" ${state.shopSortBy === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
              <option value="rating" ${state.shopSortBy === 'rating' ? 'selected' : ''}>Highest Rated</option>
            </select>
          </div>

          <div class="hidden sm:flex items-center border border-[#d4c2c2] rounded-lg p-1 bg-white">
            <button id="btn-view-grid" class="p-1.5 rounded ${isGrid ? 'bg-[#1a1a1a] text-white' : 'text-[#827473] hover:text-[#1a1a1a]'}" title="Grid View">
              <span class="material-symbols-outlined text-lg">grid_view</span>
            </button>
            <button id="btn-view-list" class="p-1.5 rounded ${!isGrid ? 'bg-[#1a1a1a] text-white' : 'text-[#827473] hover:text-[#1a1a1a]'}" title="List View">
              <span class="material-symbols-outlined text-lg">view_list</span>
            </button>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-10">
        <!-- SIDEBAR FILTERS -->
        <aside class="space-y-8">
          <!-- Filter: Categories -->
          <div>
            <h3 class="text-xs font-semibold uppercase tracking-[0.15em] text-[#1a1a1a] mb-4 pb-2 border-b border-[#e7e1dd]">
              Category
            </h3>
            <div class="space-y-2 text-sm text-[#504444]">
              <label class="flex items-center justify-between cursor-pointer hover:text-[#1a1a1a]">
                <span class="flex items-center gap-2.5">
                  <input type="radio" name="filter-cat" value="all" ${state.shopFilterCategory === 'all' ? 'checked' : ''} class="accent-[#1a1a1a]">
                  <span>All Categories</span>
                </span>
                <span class="text-xs text-[#827473]">(${PRODUCTS.length})</span>
              </label>
              <label class="flex items-center justify-between cursor-pointer hover:text-[#1a1a1a]">
                <span class="flex items-center gap-2.5">
                  <input type="radio" name="filter-cat" value="Dresses" ${state.shopFilterCategory === 'Dresses' ? 'checked' : ''} class="accent-[#1a1a1a]">
                  <span>Dresses</span>
                </span>
                <span class="text-xs text-[#827473]">(2)</span>
              </label>
              <label class="flex items-center justify-between cursor-pointer hover:text-[#1a1a1a]">
                <span class="flex items-center gap-2.5">
                  <input type="radio" name="filter-cat" value="Outerwear" ${state.shopFilterCategory === 'Outerwear' ? 'checked' : ''} class="accent-[#1a1a1a]">
                  <span>Outerwear</span>
                </span>
                <span class="text-xs text-[#827473]">(2)</span>
              </label>
              <label class="flex items-center justify-between cursor-pointer hover:text-[#1a1a1a]">
                <span class="flex items-center gap-2.5">
                  <input type="radio" name="filter-cat" value="Knitwear" ${state.shopFilterCategory === 'Knitwear' ? 'checked' : ''} class="accent-[#1a1a1a]">
                  <span>Knitwear</span>
                </span>
                <span class="text-xs text-[#827473]">(1)</span>
              </label>
              <label class="flex items-center justify-between cursor-pointer hover:text-[#1a1a1a]">
                <span class="flex items-center gap-2.5">
                  <input type="radio" name="filter-cat" value="Bottoms" ${state.shopFilterCategory === 'Bottoms' ? 'checked' : ''} class="accent-[#1a1a1a]">
                  <span>Bottoms</span>
                </span>
                <span class="text-xs text-[#827473]">(1)</span>
              </label>
              <label class="flex items-center justify-between cursor-pointer hover:text-[#1a1a1a]">
                <span class="flex items-center gap-2.5">
                  <input type="radio" name="filter-cat" value="Tops" ${state.shopFilterCategory === 'Tops' ? 'checked' : ''} class="accent-[#1a1a1a]">
                  <span>Tops</span>
                </span>
                <span class="text-xs text-[#827473]">(1)</span>
              </label>
            </div>
          </div>

          <!-- Filter: Color Palette -->
          <div>
            <h3 class="text-xs font-semibold uppercase tracking-[0.15em] text-[#1a1a1a] mb-4 pb-2 border-b border-[#e7e1dd]">
              Color
            </h3>
            <div class="flex flex-wrap gap-2.5">
              ${[
                { name: 'all', label: 'All', color: '#ded9d4' },
                { name: 'Ivory', label: 'Ivory', color: '#F9F6F1' },
                { name: 'Blush', label: 'Blush', color: '#F4C2C2' },
                { name: 'Taupe', label: 'Taupe', color: '#827473' },
                { name: 'Black', label: 'Noir', color: '#1A1A1A' }
              ]
                .map(
                  c => `
                <button 
                  data-filter-color="${c.name}" 
                  class="filter-color-btn flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-all ${
                    state.shopFilterColor.toLowerCase() === c.name.toLowerCase()
                      ? 'border-[#1a1a1a] bg-white shadow-sm font-bold ring-1 ring-[#1a1a1a]'
                      : 'border-[#e7e1dd] bg-white/60 hover:border-[#827473]'
                  }"
                >
                  <span class="w-3 h-3 rounded-full border border-black/10" style="background-color: ${c.color}"></span>
                  <span>${c.label}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <!-- Filter: Size Selection -->
          <div>
            <h3 class="text-xs font-semibold uppercase tracking-[0.15em] text-[#1a1a1a] mb-4 pb-2 border-b border-[#e7e1dd]">
              Size
            </h3>
            <div class="grid grid-cols-4 gap-2">
              ${['all', 'XS', 'S', 'M', 'L', 'XL']
                .map(
                  s => `
                <button 
                  data-filter-size="${s}" 
                  class="filter-size-btn py-2 text-xs font-semibold uppercase tracking-wider rounded border transition-all ${
                    state.shopFilterSize.toLowerCase() === s.toLowerCase()
                      ? 'bg-[#1a1a1a] text-white border-[#1a1a1a]'
                      : 'bg-white text-[#1a1a1a] border-[#d4c2c2] hover:border-[#1a1a1a]'
                  }"
                >
                  ${s === 'all' ? 'All' : s}
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <!-- Reset Filter CTA -->
          <div class="pt-2">
            <button id="btn-reset-filters" class="w-full py-2.5 text-xs uppercase tracking-widest font-semibold text-[#827473] hover:text-[#1a1a1a] border border-dashed border-[#d4c2c2] hover:border-[#1a1a1a] rounded-lg transition-colors">
              Clear All Filters
            </button>
          </div>
        </aside>

        <!-- PRODUCT GRID / LIST VIEW -->
        <section class="lg:col-span-3">
          ${
            filtered.length === 0
              ? `
            <div class="text-center py-20 bg-white rounded-2xl border border-[#e7e1dd] p-8">
              <span class="material-symbols-outlined text-4xl text-[#827473] mb-3">filter_list_off</span>
              <h3 class="font-serif text-xl text-[#1a1a1a]">No matching silhouettes found</h3>
              <p class="text-xs text-[#504444] mt-2 mb-6">Try adjusting your filters or search keywords.</p>
              <button id="btn-reset-filters-empty" class="bg-[#1a1a1a] text-white px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider">
                Reset Filters
              </button>
            </div>
          `
              : isGrid
              ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              ${filtered.map(p => renderProductGridCard(p)).join('')}
            </div>
          `
              : `
            <div class="space-y-6">
              ${filtered.map(p => renderProductListCard(p)).join('')}
            </div>
          `
          }

          <!-- Pagination Bar -->
          <div class="mt-14 pt-8 border-t border-[#e7e1dd] flex items-center justify-between text-xs text-[#827473]">
            <button class="flex items-center gap-1 hover:text-[#1a1a1a] transition-colors disabled:opacity-30" disabled>
              <span class="material-symbols-outlined text-sm">chevron_left</span>
              <span>Previous</span>
            </button>
            
            <div class="flex items-center space-x-2">
              <span class="w-7 h-7 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center font-semibold">1</span>
              <button class="w-7 h-7 rounded-full hover:bg-black/5 flex items-center justify-center">2</button>
              <button class="w-7 h-7 rounded-full hover:bg-black/5 flex items-center justify-center">3</button>
              <span>...</span>
              <button class="w-7 h-7 rounded-full hover:bg-black/5 flex items-center justify-center">8</button>
            </div>

            <button class="flex items-center gap-1 hover:text-[#1a1a1a] transition-colors">
              <span>Next</span>
              <span class="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </section>
      </div>
    </main>
  `;
}

function renderProductGridCard(p: Product): string {
  const isWishlisted = state.wishlist.includes(p.id);

  return `
    <div class="group flex flex-col cursor-pointer" data-product-id="${p.id}">
      <div class="relative overflow-hidden rounded-xl bg-white aspect-[3/4] mb-4">
        <img 
          src="${p.images[0]}" 
          alt="${p.name}" 
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        ${
          p.badge
            ? `<span class="absolute top-3 left-3 bg-[#1a1a1a] text-white text-[10px] uppercase font-semibold tracking-wider px-2.5 py-1 rounded-full">${p.badge}</span>`
            : ''
        }

        <!-- Wishlist toggle -->
        <button 
          class="wishlist-toggle-btn absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center transition-all ${
            isWishlisted ? 'text-[#7b5455]' : 'text-[#827473] hover:text-[#1a1a1a]'
          }"
          data-wishlist-id="${p.id}"
          title="Save to Wishlist"
        >
          <span class="material-symbols-outlined text-lg ${isWishlisted ? 'fill-current' : ''}">favorite</span>
        </button>

        <!-- Quick View CTA -->
        <button 
          class="quick-view-btn absolute bottom-3 inset-x-3 bg-white/95 backdrop-blur-sm text-[#1a1a1a] py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-all shadow-md hover:bg-[#1a1a1a] hover:text-white"
          data-product-id="${p.id}"
        >
          View Details
        </button>
      </div>

      <div class="flex items-center justify-between">
        <h3 class="font-serif text-base text-[#1a1a1a] group-hover:text-[#7b5455] transition-colors">${p.name}</h3>
        <span class="text-sm font-medium text-[#1a1a1a]">$${p.price.toFixed(2)}</span>
      </div>
      <div class="flex items-center justify-between text-xs text-[#827473] mt-1">
        <span>${p.category}</span>
        <div class="flex items-center gap-1">
          <span class="material-symbols-outlined text-amber-500 text-xs fill-current">star</span>
          <span>${p.rating}</span>
        </div>
      </div>
    </div>
  `;
}

function renderProductListCard(p: Product): string {
  const isWishlisted = state.wishlist.includes(p.id);

  return `
    <div class="group flex flex-col sm:flex-row bg-white rounded-2xl border border-[#e7e1dd] p-4 sm:p-5 gap-6 hover-lift cursor-pointer" data-product-id="${p.id}">
      <div class="relative w-full sm:w-48 aspect-[3/4] sm:aspect-square overflow-hidden rounded-xl bg-[#ede7e2] flex-shrink-0">
        <img src="${p.images[0]}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>

      <div class="flex-1 flex flex-col justify-between py-1">
        <div>
          <div class="flex items-start justify-between">
            <div>
              <span class="text-xs uppercase tracking-wider text-[#7b5455] font-semibold">${p.category}</span>
              <h3 class="font-serif text-xl text-[#1a1a1a] mt-1">${p.name}</h3>
            </div>
            <span class="text-lg font-serif font-medium text-[#1a1a1a]">$${p.price.toFixed(2)}</span>
          </div>

          <p class="text-xs text-[#504444] line-clamp-2 mt-2 leading-relaxed">${p.description}</p>
        </div>

        <div class="flex items-center justify-between pt-4 border-t border-[#f3ede8] mt-4">
          <div class="flex items-center gap-2">
            ${p.colors
              .map(c => `<span class="w-3.5 h-3.5 rounded-full border border-black/10" style="background-color: ${c.hex}" title="${c.name}"></span>`)
              .join('')}
            <span class="text-xs text-[#827473] ml-2">Sizes: ${p.sizes.join(', ')}</span>
          </div>

          <div class="flex items-center gap-3">
            <button 
              class="wishlist-toggle-btn p-2 rounded-full border border-[#e7e1dd] hover:border-[#1a1a1a] text-xs ${
                isWishlisted ? 'text-[#7b5455]' : 'text-[#827473]'
              }" 
              data-wishlist-id="${p.id}"
            >
              <span class="material-symbols-outlined text-base">favorite</span>
            </button>
            <button class="bg-[#1a1a1a] text-white px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#7b5455] transition-colors">
              Configure
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function attachShopEvents() {
  // Sort change
  const sortSelect = document.getElementById('shop-sort') as HTMLSelectElement;
  if (sortSelect) {
    sortSelect.addEventListener('change', e => {
      state.shopSortBy = (e.target as HTMLSelectElement).value as any;
      notify();
    });
  }

  // Grid/List views
  const btnGrid = document.getElementById('btn-view-grid');
  const btnList = document.getElementById('btn-view-list');
  if (btnGrid) {
    btnGrid.addEventListener('click', () => {
      state.shopViewMode = 'grid';
      notify();
    });
  }
  if (btnList) {
    btnList.addEventListener('click', () => {
      state.shopViewMode = 'list';
      notify();
    });
  }

  // Filter Categories Radio
  document.querySelectorAll('input[name="filter-cat"]').forEach(input => {
    input.addEventListener('change', e => {
      state.shopFilterCategory = (e.target as HTMLInputElement).value;
      notify();
    });
  });

  // Filter Colors
  document.querySelectorAll('.filter-color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const color = (btn as HTMLElement).getAttribute('data-filter-color') || 'all';
      state.shopFilterColor = color;
      notify();
    });
  });

  // Filter Sizes
  document.querySelectorAll('.filter-size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const size = (btn as HTMLElement).getAttribute('data-filter-size') || 'all';
      state.shopFilterSize = size;
      notify();
    });
  });

  // Reset Filters
  const resetFilters = document.getElementById('btn-reset-filters');
  const resetFiltersEmpty = document.getElementById('btn-reset-filters-empty');
  const resetHandler = () => {
    state.shopFilterCategory = 'all';
    state.shopFilterColor = 'all';
    state.shopFilterSize = 'all';
    state.shopSortBy = 'featured';
    notify();
  };
  if (resetFilters) resetFilters.addEventListener('click', resetHandler);
  if (resetFiltersEmpty) resetFiltersEmpty.addEventListener('click', resetHandler);

  // Product card click
  document.querySelectorAll('[data-product-id]').forEach(card => {
    card.addEventListener('click', e => {
      if ((e.target as HTMLElement).closest('.wishlist-toggle-btn')) return;
      const id = (card as HTMLElement).getAttribute('data-product-id');
      if (id) navigateTo('pdp', id);
    });
  });

  // Wishlist toggle
  document.querySelectorAll('.wishlist-toggle-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = (btn as HTMLElement).getAttribute('data-wishlist-id');
      if (!id) return;
      const idx = state.wishlist.indexOf(id);
      if (idx > -1) {
        state.wishlist.splice(idx, 1);
        showToast('Removed item from Wishlist', 'heart_broken');
      } else {
        state.wishlist.push(id);
        showToast('Added item to your Wishlist', 'favorite');
      }
      notify();
    });
  });
}
