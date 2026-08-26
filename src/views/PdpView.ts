import { state, navigateTo, notify } from '../state';
import { PRODUCTS } from '../data';
import { showToast } from '../components/Toast';

export function renderPdpView(): string {
  const product = PRODUCTS.find(p => p.id === state.selectedProductId) || PRODUCTS[0];
  const isWishlisted = state.wishlist.includes(product.id);
  const activeImage = product.images[state.pdpSelectedImageIndex] || product.images[0];

  return `
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
      <!-- Breadcrumb navigation -->
      <nav class="flex items-center space-x-2 text-xs text-[#827473] mb-8">
        <button data-nav="home" class="hover:text-[#1a1a1a] transition-colors">Home</button>
        <span>/</span>
        <button data-nav="shop" class="hover:text-[#1a1a1a] transition-colors">${product.category}</button>
        <span>/</span>
        <span class="text-[#1a1a1a] font-medium">${product.name}</span>
      </nav>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <!-- LEFT: GALLERY SECTION (Vertical Thumbnails + Main View) -->
        <div class="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
          <!-- Thumbnails Column -->
          <div class="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto max-h-[640px] hide-scroll">
            ${product.images
              .map(
                (img, idx) => `
              <button 
                data-thumbnail-index="${idx}"
                class="w-16 h-20 md:w-20 md:h-24 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 bg-[#ede7e2] ${
                  state.pdpSelectedImageIndex === idx ? 'border-[#1a1a1a] shadow-sm' : 'border-transparent opacity-65 hover:opacity-100'
                }"
              >
                <img src="${img}" alt="Thumbnail ${idx + 1}" class="w-full h-full object-cover" />
              </button>
            `
              )
              .join('')}
          </div>

          <!-- Main Hero Image Stage -->
          <div class="relative flex-1 rounded-2xl overflow-hidden bg-[#ede7e2] aspect-[3/4] max-h-[680px] shadow-sm group">
            <img 
              id="pdp-main-image"
              src="${activeImage}" 
              alt="${product.name}" 
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            ${
              product.badge
                ? `<span class="absolute top-4 left-4 bg-[#1a1a1a] text-white text-[11px] uppercase tracking-wider font-semibold px-3 py-1.5 rounded-full shadow-md">${product.badge}</span>`
                : ''
            }
            <div class="absolute bottom-4 right-4 bg-black/40 backdrop-blur-md text-white text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full flex items-center gap-1.5 pointer-events-none">
              <span class="material-symbols-outlined text-xs">zoom_in</span>
              <span>Hover to inspect</span>
            </div>
          </div>
        </div>

        <!-- RIGHT: PRODUCT SPECIFICATIONS & ACTIONS -->
        <div class="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            <!-- Header -->
            <div class="pb-4 border-b border-[#e7e1dd]">
              <div class="flex items-center justify-between">
                <span class="text-xs uppercase tracking-[0.2em] text-[#7b5455] font-semibold">${product.category}</span>
                <!-- Rating -->
                <div class="flex items-center gap-1.5 text-xs text-[#504444]">
                  <div class="flex text-amber-500">
                    ${[1, 2, 3, 4, 5]
                      .map(
                        star =>
                          `<span class="material-symbols-outlined text-sm ${
                            star <= Math.floor(product.rating) ? 'fill-current' : ''
                          }">star</span>`
                      )
                      .join('')}
                  </div>
                  <span class="font-medium text-[#1a1a1a]">${product.rating}</span>
                  <span class="text-[#827473]">(${product.reviewCount} reviews)</span>
                </div>
              </div>

              <h1 class="text-3xl sm:text-4xl font-serif text-[#1a1a1a] mt-2 mb-3 leading-tight">${product.name}</h1>
              <div class="text-2xl font-serif text-[#1a1a1a] font-medium">$${product.price.toFixed(2)}</div>
            </div>

            <!-- Description -->
            <p class="text-sm text-[#504444] leading-relaxed my-6">
              ${product.description}
            </p>

            <!-- Color Palette Selector -->
            <div class="mb-6">
              <div class="flex items-center justify-between text-xs mb-2.5">
                <span class="font-semibold uppercase tracking-wider text-[#1a1a1a]">Color: <span class="font-normal text-[#7b5455]" id="selected-color-label">${state.pdpSelectedColor}</span></span>
              </div>
              <div class="flex items-center space-x-3">
                ${product.colors
                  .map(
                    c => `
                  <button 
                    data-pdp-color="${c.name}"
                    class="pdp-color-btn relative w-9 h-9 rounded-full border-2 transition-all flex items-center justify-center ${
                      state.pdpSelectedColor.toLowerCase() === c.name.toLowerCase()
                        ? 'border-[#1a1a1a] ring-2 ring-[#1a1a1a] ring-offset-2'
                        : 'border-transparent hover:border-[#827473]'
                    }"
                    title="${c.name}"
                  >
                    <span class="w-7 h-7 rounded-full border border-black/10 shadow-inner" style="background-color: ${c.hex}"></span>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>

            <!-- Size Selector & Size Guide -->
            <div class="mb-8">
              <div class="flex items-center justify-between text-xs mb-2.5">
                <span class="font-semibold uppercase tracking-wider text-[#1a1a1a]">Select Size</span>
                <button id="btn-size-guide" class="text-xs text-[#7b5455] hover:text-[#1a1a1a] font-semibold underline underline-offset-4 flex items-center gap-1">
                  <span class="material-symbols-outlined text-xs">straighten</span>
                  <span>Size Guide</span>
                </button>
              </div>
              <div class="grid grid-cols-5 gap-2.5">
                ${product.sizes
                  .map(size => {
                    const isDisabled = product.disabledSizes?.includes(size);
                    const isSelected = state.pdpSelectedSize === size;
                    return `
                    <button 
                      data-pdp-size="${size}"
                      ${isDisabled ? 'disabled' : ''}
                      class="pdp-size-btn py-3 text-xs font-semibold uppercase tracking-wider rounded-lg border transition-all ${
                        isDisabled
                          ? 'opacity-30 border-[#e7e1dd] cursor-not-allowed bg-[#f3ede8] line-through'
                          : isSelected
                          ? 'bg-[#1a1a1a] text-white border-[#1a1a1a] shadow-sm'
                          : 'bg-white text-[#1a1a1a] border-[#d4c2c2] hover:border-[#1a1a1a]'
                      }"
                    >
                      ${size}
                    </button>
                  `;
                  })
                  .join('')}
              </div>
            </div>

            <!-- Quantity & Actions CTA -->
            <div class="space-y-3 pt-2">
              <div class="flex gap-4">
                <!-- Quantity stepper -->
                <div class="flex items-center border border-[#d4c2c2] rounded-full bg-white px-2 py-1">
                  <button id="btn-qty-minus" class="w-8 h-8 rounded-full text-[#1a1a1a] hover:bg-black/5 flex items-center justify-center font-bold">
                    <span class="material-symbols-outlined text-sm">remove</span>
                  </button>
                  <span id="pdp-qty-display" class="w-8 text-center text-sm font-semibold text-[#1a1a1a]">${state.pdpQuantity}</span>
                  <button id="btn-qty-plus" class="w-8 h-8 rounded-full text-[#1a1a1a] hover:bg-black/5 flex items-center justify-center font-bold">
                    <span class="material-symbols-outlined text-sm">add</span>
                  </button>
                </div>

                <!-- Add to Cart CTA -->
                <button 
                  id="btn-add-to-cart"
                  class="flex-1 bg-[#1a1a1a] text-white py-4 rounded-full text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#333333] transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  <span class="material-symbols-outlined text-base">shopping_bag</span>
                  <span>Add to Shopping Bag &bull; $${(product.price * state.pdpQuantity).toFixed(2)}</span>
                </button>
              </div>

              <!-- Wishlist Secondary Action -->
              <button 
                id="btn-pdp-wishlist"
                class="w-full border border-[#d4c2c2] hover:border-[#1a1a1a] text-[#1a1a1a] py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-all flex items-center justify-center gap-2 bg-white"
              >
                <span class="material-symbols-outlined text-base ${isWishlisted ? 'text-[#7b5455] fill-current' : ''}">favorite</span>
                <span>${isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
              </button>
            </div>
          </div>

          <!-- Accordion Information -->
          <div class="pt-6 border-t border-[#e7e1dd] space-y-3">
            <!-- Accordion 1 -->
            <div class="border border-[#e7e1dd] rounded-xl bg-white overflow-hidden">
              <button class="accordion-header w-full px-5 py-4 flex items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-[#1a1a1a]">
                <span>Description & Atelier Details</span>
                <span class="material-symbols-outlined text-sm transform transition-transform duration-300">expand_more</span>
              </button>
              <div class="accordion-content px-5 pb-5 pt-1 text-xs text-[#504444] space-y-2 border-t border-[#f8f3ee]">
                <ul class="list-disc pl-4 space-y-1.5">
                  ${product.details.map(d => `<li>${d}</li>`).join('')}
                </ul>
              </div>
            </div>

            <!-- Accordion 2 -->
            <div class="border border-[#e7e1dd] rounded-xl bg-white overflow-hidden">
              <button class="accordion-header w-full px-5 py-4 flex items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-[#1a1a1a]">
                <span>Shipping, Carbon Offsets & Returns</span>
                <span class="material-symbols-outlined text-sm transform transition-transform duration-300">expand_more</span>
              </button>
              <div class="accordion-content px-5 pb-5 pt-1 text-xs text-[#504444] space-y-2 border-t border-[#f8f3ee] hidden">
                <p>${product.shippingInfo}</p>
                <p>Returns are accepted within 30 days of delivery. Return labels are prepaid for all domestic customers.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Size Guide Modal -->
      ${renderSizeGuideModal()}
    </main>
  `;
}

function renderSizeGuideModal(): string {
  if (!state.isSizeGuideOpen) return '';

  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div class="bg-[#fef8f3] rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-[#e7e1dd] animate-toast">
        <div class="flex items-center justify-between pb-4 border-b border-[#e7e1dd]">
          <div>
            <h3 class="font-serif text-2xl font-normal text-[#1a1a1a]">Garment Size Guide</h3>
            <p class="text-xs text-[#827473] mt-0.5">Measurements in inches (True to size bias drape)</p>
          </div>
          <button id="btn-close-size-guide" class="p-1.5 rounded-full hover:bg-black/5 text-[#1d1b19]">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>

        <div class="my-6 overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="border-b border-[#1a1a1a] text-[#1a1a1a] uppercase tracking-wider">
                <th class="py-2.5 px-3">Size</th>
                <th class="py-2.5 px-3">US/UK</th>
                <th class="py-2.5 px-3">Bust</th>
                <th class="py-2.5 px-3">Waist</th>
                <th class="py-2.5 px-3">Hips</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#ede7e2] text-[#504444]">
              <tr><td class="py-2.5 px-3 font-semibold text-[#1a1a1a]">XS</td><td class="py-2.5 px-3">0 - 2</td><td class="py-2.5 px-3">32 - 33"</td><td class="py-2.5 px-3">24 - 25"</td><td class="py-2.5 px-3">34 - 35"</td></tr>
              <tr class="bg-[#f8f3ee]"><td class="py-2.5 px-3 font-semibold text-[#1a1a1a]">S</td><td class="py-2.5 px-3">4 - 6</td><td class="py-2.5 px-3">34 - 35"</td><td class="py-2.5 px-3">26 - 27"</td><td class="py-2.5 px-3">36 - 37"</td></tr>
              <tr><td class="py-2.5 px-3 font-semibold text-[#1a1a1a]">M</td><td class="py-2.5 px-3">8 - 10</td><td class="py-2.5 px-3">36 - 37"</td><td class="py-2.5 px-3">28 - 29"</td><td class="py-2.5 px-3">38 - 39"</td></tr>
              <tr class="bg-[#f8f3ee]"><td class="py-2.5 px-3 font-semibold text-[#1a1a1a]">L</td><td class="py-2.5 px-3">12 - 14</td><td class="py-2.5 px-3">38 - 40"</td><td class="py-2.5 px-3">30 - 32"</td><td class="py-2.5 px-3">40 - 42"</td></tr>
              <tr><td class="py-2.5 px-3 font-semibold text-[#1a1a1a]">XL</td><td class="py-2.5 px-3">16</td><td class="py-2.5 px-3">41 - 43"</td><td class="py-2.5 px-3">33 - 35"</td><td class="py-2.5 px-3">43 - 45"</td></tr>
            </tbody>
          </table>
        </div>

        <div class="text-right">
          <button id="btn-size-guide-done" class="bg-[#1a1a1a] text-white px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#333333]">
            Close Guide
          </button>
        </div>
      </div>
    </div>
  `;
}

export function attachPdpEvents() {
  const product = PRODUCTS.find(p => p.id === state.selectedProductId) || PRODUCTS[0];

  // Thumbnail clicks
  document.querySelectorAll('[data-thumbnail-index]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt((btn as HTMLElement).getAttribute('data-thumbnail-index') || '0', 10);
      state.pdpSelectedImageIndex = idx;
      notify();
    });
  });

  // Color selection
  document.querySelectorAll('[data-pdp-color]').forEach(btn => {
    btn.addEventListener('click', () => {
      const color = (btn as HTMLElement).getAttribute('data-pdp-color') || 'Blush';
      state.pdpSelectedColor = color;
      notify();
    });
  });

  // Size selection
  document.querySelectorAll('.pdp-size-btn:not([disabled])').forEach(btn => {
    btn.addEventListener('click', () => {
      const size = (btn as HTMLElement).getAttribute('data-pdp-size') || 'S';
      state.pdpSelectedSize = size;
      notify();
    });
  });

  // Quantity stepper
  const qtyMinus = document.getElementById('btn-qty-minus');
  const qtyPlus = document.getElementById('btn-qty-plus');
  if (qtyMinus) {
    qtyMinus.addEventListener('click', () => {
      if (state.pdpQuantity > 1) {
        state.pdpQuantity--;
        notify();
      }
    });
  }
  if (qtyPlus) {
    qtyPlus.addEventListener('click', () => {
      if (state.pdpQuantity < 10) {
        state.pdpQuantity++;
        notify();
      }
    });
  }

  // Add to Bag action
  const addToCartBtn = document.getElementById('btn-add-to-cart');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      const existing = state.cart.find(
        item =>
          item.productId === product.id &&
          item.color === state.pdpSelectedColor &&
          item.size === state.pdpSelectedSize
      );

      if (existing) {
        existing.quantity += state.pdpQuantity;
      } else {
        state.cart.push({
          id: `cart-${Date.now()}`,
          productId: product.id,
          name: product.name,
          price: product.price,
          color: state.pdpSelectedColor,
          size: state.pdpSelectedSize,
          quantity: state.pdpQuantity,
          image: product.images[0]
        });
      }

      showToast(`Added ${state.pdpQuantity}x ${product.name} to your shopping bag!`, 'shopping_bag');
      notify();
    });
  }

  // Wishlist toggle
  const pdpWishlist = document.getElementById('btn-pdp-wishlist');
  if (pdpWishlist) {
    pdpWishlist.addEventListener('click', () => {
      const idx = state.wishlist.indexOf(product.id);
      if (idx > -1) {
        state.wishlist.splice(idx, 1);
        showToast('Removed from your Wishlist', 'heart_broken');
      } else {
        state.wishlist.push(product.id);
        showToast('Saved to your Wishlist', 'favorite');
      }
      notify();
    });
  }

  // Accordion toggles
  document.querySelectorAll('.accordion-header').forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling as HTMLElement;
      const icon = btn.querySelector('.material-symbols-outlined') as HTMLElement;
      if (content) {
        const isHidden = content.classList.contains('hidden');
        if (isHidden) {
          content.classList.remove('hidden');
          if (icon) icon.style.transform = 'rotate(180deg)';
        } else {
          content.classList.add('hidden');
          if (icon) icon.style.transform = 'rotate(0deg)';
        }
      }
    });
  });

  // Size guide modal triggers
  const sizeGuideBtn = document.getElementById('btn-size-guide');
  const closeSizeGuide = document.getElementById('btn-close-size-guide');
  const doneSizeGuide = document.getElementById('btn-size-guide-done');

  if (sizeGuideBtn) {
    sizeGuideBtn.addEventListener('click', () => {
      state.isSizeGuideOpen = true;
      notify();
    });
  }
  if (closeSizeGuide) {
    closeSizeGuide.addEventListener('click', () => {
      state.isSizeGuideOpen = false;
      notify();
    });
  }
  if (doneSizeGuide) {
    doneSizeGuide.addEventListener('click', () => {
      state.isSizeGuideOpen = false;
      notify();
    });
  }
}
