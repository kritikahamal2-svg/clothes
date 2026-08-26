import { state, navigateTo, notify } from '../state';
import { showToast } from '../components/Toast';

export function renderCartView(): string {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * state.discountRate;
  const shipping = subtotal > 200 || subtotal === 0 ? 0 : 12;
  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + shipping + tax;
  const itemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);

  return `
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn">
      <!-- Top header -->
      <div class="flex flex-col sm:flex-row sm:items-baseline justify-between pb-6 border-b border-[#e7e1dd] mb-10 gap-4">
        <div>
          <h1 class="text-3xl sm:text-4xl font-serif text-[#1a1a1a]">Your Shopping Bag</h1>
          <p class="text-xs text-[#827473] mt-1">
            ${itemCount} ${itemCount === 1 ? 'item' : 'items'} in your curated selection. 
            <button id="btn-continue-shopping-top" class="text-[#7b5455] hover:text-[#1a1a1a] underline underline-offset-4 ml-1">Continue Shopping</button>
          </p>
        </div>
        ${
          subtotal > 0 && subtotal < 200
            ? `
          <div class="text-xs bg-[#f4c2c2]/40 text-[#734e4e] px-4 py-2 rounded-full font-medium border border-[#f4c2c2]">
            Add <strong>$${(200 - subtotal).toFixed(2)}</strong> more to unlock complimentary carbon-neutral shipping!
          </div>
        `
            : subtotal >= 200
            ? `
          <div class="text-xs bg-[#e7f5ea] text-[#1b5e20] px-4 py-2 rounded-full font-medium flex items-center gap-1.5 border border-[#c8e6c9]">
            <span class="material-symbols-outlined text-sm">verified</span>
            <span>You unlocked complimentary carbon-neutral delivery</span>
          </div>
        `
            : ''
        }
      </div>

      ${
        state.cart.length === 0
          ? `
        <div class="text-center py-24 bg-white rounded-3xl border border-[#e7e1dd] p-8 max-w-2xl mx-auto shadow-sm">
          <span class="material-symbols-outlined text-5xl text-[#827473] mb-4">shopping_bag</span>
          <h2 class="font-serif text-2xl text-[#1a1a1a]">Your shopping bag is empty</h2>
          <p class="text-xs text-[#504444] mt-2 mb-8 max-w-sm mx-auto leading-relaxed">
            Explore our new arrivals and permanent capsule collections crafted with pure mulberry silk and tailored wool.
          </p>
          <button id="btn-empty-shop-now" class="bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#333333] transition-all shadow-md">
            Discover New Arrivals
          </button>
        </div>
      `
          : `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <!-- LEFT: CART ITEMS LIST -->
          <div class="lg:col-span-7 space-y-6">
            <div class="divide-y divide-[#ede7e2] bg-white rounded-3xl border border-[#e7e1dd] p-6 sm:p-8 soft-shadow">
              ${state.cart
                .map(
                  (item, idx) => `
                <div class="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
                  <div class="flex gap-4 items-center">
                    <img 
                      src="${item.image}" 
                      alt="${item.name}" 
                      class="w-20 h-24 object-cover rounded-xl bg-[#ede7e2] flex-shrink-0"
                    />
                    <div>
                      <h3 class="font-serif text-base text-[#1a1a1a]">${item.name}</h3>
                      <div class="text-xs text-[#827473] mt-1 space-x-3">
                        <span>Color: <strong class="text-[#1a1a1a]">${item.color}</strong></span>
                        <span>Size: <strong class="text-[#1a1a1a]">${item.size}</strong></span>
                      </div>
                      <div class="text-sm font-semibold text-[#1a1a1a] mt-2">$${item.price.toFixed(2)}</div>
                    </div>
                  </div>

                  <!-- Quantity & Remove Action -->
                  <div class="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                    <!-- Stepper -->
                    <div class="flex items-center border border-[#d4c2c2] rounded-full bg-[#fef8f3] px-2 py-1">
                      <button data-cart-minus="${item.id}" class="w-7 h-7 rounded-full text-[#1a1a1a] hover:bg-black/5 flex items-center justify-center">
                        <span class="material-symbols-outlined text-xs">remove</span>
                      </button>
                      <span class="w-7 text-center text-xs font-semibold text-[#1a1a1a]">${item.quantity}</span>
                      <button data-cart-plus="${item.id}" class="w-7 h-7 rounded-full text-[#1a1a1a] hover:bg-black/5 flex items-center justify-center">
                        <span class="material-symbols-outlined text-xs">add</span>
                      </button>
                    </div>

                    <!-- Total for this line -->
                    <div class="text-sm font-serif font-bold text-[#1a1a1a] min-w-[70px] text-right">
                      $${(item.price * item.quantity).toFixed(2)}
                    </div>

                    <!-- Remove -->
                    <button data-cart-remove="${item.id}" class="text-[#827473] hover:text-[#7b5455] p-1.5 transition-colors" title="Remove item">
                      <span class="material-symbols-outlined text-base">delete</span>
                    </button>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>

            <!-- Atelier Guarantees -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#504444]">
              <div class="flex items-center gap-3 p-4 bg-[#f8f3ee] rounded-xl border border-[#e7e1dd]">
                <span class="material-symbols-outlined text-[#7b5455]">shield</span>
                <span>Complimentary luxury garment bags included</span>
              </div>
              <div class="flex items-center gap-3 p-4 bg-[#f8f3ee] rounded-xl border border-[#e7e1dd]">
                <span class="material-symbols-outlined text-[#7b5455]">autorenew</span>
                <span>30-Day effortless worldwide return window</span>
              </div>
            </div>
          </div>

          <!-- RIGHT: ORDER SUMMARY -->
          <div class="lg:col-span-5">
            <div class="bg-white rounded-3xl border border-[#e7e1dd] p-6 sm:p-8 soft-shadow sticky top-28 space-y-6">
              <h2 class="font-serif text-xl text-[#1a1a1a] pb-4 border-b border-[#e7e1dd]">Order Summary</h2>

              <!-- Price breakdown -->
              <div class="space-y-3 text-xs text-[#504444]">
                <div class="flex justify-between">
                  <span>Subtotal</span>
                  <span class="font-medium text-[#1a1a1a]">$${subtotal.toFixed(2)}</span>
                </div>

                ${
                  state.discountRate > 0
                    ? `
                  <div class="flex justify-between text-[#7b5455] font-medium">
                    <span>Discount (SPRING20 20% Off)</span>
                    <span>-$${discount.toFixed(2)}</span>
                  </div>
                `
                    : ''
                }

                <div class="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span class="font-medium text-[#1a1a1a]">${shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}</span>
                </div>

                <div class="flex justify-between">
                  <span>Estimated Sales Tax (8%)</span>
                  <span class="font-medium text-[#1a1a1a]">$${tax.toFixed(2)}</span>
                </div>

                <div class="pt-4 border-t border-[#ede7e2] flex justify-between text-base font-serif font-bold text-[#1a1a1a]">
                  <span>Estimated Total</span>
                  <span>USD $${total.toFixed(2)}</span>
                </div>
              </div>

              <!-- Promo Code Input -->
              <form id="promo-code-form" class="pt-2">
                <label for="promo-input" class="block text-xs font-semibold uppercase tracking-wider text-[#1a1a1a] mb-2">Promotion Code</label>
                <div class="flex gap-2">
                  <input 
                    type="text" 
                    id="promo-input" 
                    placeholder="Try 'SPRING20'" 
                    value="${state.promoCode}"
                    class="w-full bg-[#fef8f3] border border-[#d4c2c2] text-xs px-3.5 py-2.5 rounded-lg focus:outline-none focus:border-[#1a1a1a] uppercase font-mono"
                  />
                  <button type="submit" class="bg-[#1a1a1a] text-white px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-[#333333] transition-colors">
                    Apply
                  </button>
                </div>
                ${
                  state.promoCode && state.discountRate > 0
                    ? `<div class="text-[11px] text-emerald-700 font-medium mt-1.5 flex items-center gap-1">
                        <span class="material-symbols-outlined text-xs">check_circle</span>
                        <span>Coupon code "${state.promoCode}" applied!</span>
                      </div>`
                    : ''
                }
              </form>

              <!-- Checkout CTA -->
              <div class="pt-2 space-y-3">
                <button 
                  id="btn-proceed-checkout"
                  class="w-full bg-[#1a1a1a] text-white py-4 rounded-full text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#7b5455] transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  <span class="material-symbols-outlined text-base">lock</span>
                  <span>Proceed to Secure Checkout</span>
                </button>

                <div class="text-center text-[11px] text-[#827473] flex items-center justify-center gap-2">
                  <span class="material-symbols-outlined text-sm">verified_user</span>
                  <span>Secure 256-bit encrypted checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `
      }
    </main>
  `;
}

export function attachCartEvents() {
  const contShopTop = document.getElementById('btn-continue-shopping-top');
  const emptyShopNow = document.getElementById('btn-empty-shop-now');
  if (contShopTop) contShopTop.addEventListener('click', () => navigateTo('shop'));
  if (emptyShopNow) emptyShopNow.addEventListener('click', () => navigateTo('shop'));

  // Plus / Minus / Remove
  document.querySelectorAll('[data-cart-minus]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = (btn as HTMLElement).getAttribute('data-cart-minus');
      const item = state.cart.find(i => i.id === id);
      if (item) {
        if (item.quantity > 1) {
          item.quantity--;
        } else {
          state.cart = state.cart.filter(i => i.id !== id);
          showToast('Removed item from bag', 'delete');
        }
        notify();
      }
    });
  });

  document.querySelectorAll('[data-cart-plus]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = (btn as HTMLElement).getAttribute('data-cart-plus');
      const item = state.cart.find(i => i.id === id);
      if (item && item.quantity < 10) {
        item.quantity++;
        notify();
      }
    });
  });

  document.querySelectorAll('[data-cart-remove]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = (btn as HTMLElement).getAttribute('data-cart-remove');
      state.cart = state.cart.filter(i => i.id !== id);
      showToast('Removed item from bag', 'delete');
      notify();
    });
  });

  // Promo form
  const promoForm = document.getElementById('promo-code-form');
  if (promoForm) {
    promoForm.addEventListener('submit', e => {
      e.preventDefault();
      const inp = document.getElementById('promo-input') as HTMLInputElement;
      if (inp) {
        const val = inp.value.trim().toUpperCase();
        if (val === 'SPRING20' || val === 'KRICLO20') {
          state.promoCode = val;
          state.discountRate = 0.2;
          showToast('20% Spring Discount Applied!', 'local_offer');
        } else if (val) {
          showToast('Invalid coupon code. Try SPRING20', 'error');
        }
        notify();
      }
    });
  }

  // Proceed checkout
  const proceedBtn = document.getElementById('btn-proceed-checkout');
  if (proceedBtn) {
    proceedBtn.addEventListener('click', () => {
      state.checkoutStep = 1;
      navigateTo('checkout');
    });
  }
}
