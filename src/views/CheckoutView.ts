import { state, navigateTo, notify } from '../state';
import { showToast } from '../components/Toast';
import { Order } from '../data';

export function renderCheckoutView(): string {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * state.discountRate;
  const shippingCost = state.checkoutShippingMethod === 'express' ? 25 : subtotal > 200 ? 0 : 12;
  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + shippingCost + tax;

  return `
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
      <!-- Checkout Brand Header -->
      <div class="flex items-center justify-between pb-8 border-b border-[#e7e1dd] mb-8">
        <button data-nav="cart" class="text-xs uppercase tracking-wider text-[#827473] hover:text-[#1a1a1a] flex items-center gap-1">
          <span class="material-symbols-outlined text-sm">arrow_back</span>
          <span>Return to Bag</span>
        </button>

        <div class="text-center">
          <span class="text-2xl font-serif font-bold text-[#1a1a1a]"><span class="italic font-normal">kri</span>.clo</span>
        </div>

        <div class="flex items-center gap-1 text-xs text-[#827473]">
          <span class="material-symbols-outlined text-sm text-emerald-600">lock</span>
          <span>256-Bit Encrypted</span>
        </div>
      </div>

      <!-- Checkout Step Progress Bar -->
      <div class="max-w-2xl mx-auto mb-12">
        <div class="flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
          <!-- Step 1 -->
          <div class="flex items-center gap-2 ${state.checkoutStep >= 1 ? 'text-[#1a1a1a]' : 'text-[#827473]'}">
            <span class="w-6 h-6 rounded-full flex items-center justify-center text-[11px] ${
              state.checkoutStep > 1
                ? 'bg-emerald-600 text-white'
                : state.checkoutStep === 1
                ? 'bg-[#1a1a1a] text-white'
                : 'bg-[#ede7e2] text-[#827473]'
            }">
              ${state.checkoutStep > 1 ? '<span class="material-symbols-outlined text-xs">check</span>' : '1'}
            </span>
            <span>Shipping</span>
          </div>

          <div class="flex-1 h-0.5 mx-4 ${state.checkoutStep >= 2 ? 'bg-[#1a1a1a]' : 'bg-[#ede7e2]'}"></div>

          <!-- Step 2 -->
          <div class="flex items-center gap-2 ${state.checkoutStep >= 2 ? 'text-[#1a1a1a]' : 'text-[#827473]'}">
            <span class="w-6 h-6 rounded-full flex items-center justify-center text-[11px] ${
              state.checkoutStep > 2
                ? 'bg-emerald-600 text-white'
                : state.checkoutStep === 2
                ? 'bg-[#1a1a1a] text-white'
                : 'bg-[#ede7e2] text-[#827473]'
            }">
              ${state.checkoutStep > 2 ? '<span class="material-symbols-outlined text-xs">check</span>' : '2'}
            </span>
            <span>Payment</span>
          </div>

          <div class="flex-1 h-0.5 mx-4 ${state.checkoutStep >= 3 ? 'bg-[#1a1a1a]' : 'bg-[#ede7e2]'}"></div>

          <!-- Step 3 -->
          <div class="flex items-center gap-2 ${state.checkoutStep === 3 ? 'text-[#1a1a1a]' : 'text-[#827473]'}">
            <span class="w-6 h-6 rounded-full flex items-center justify-center text-[11px] ${
              state.checkoutStep === 3 ? 'bg-[#1a1a1a] text-white' : 'bg-[#ede7e2] text-[#827473]'
            }">3</span>
            <span>Review & Complete</span>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <!-- LEFT: STEP FORM -->
        <div class="lg:col-span-7">
          ${renderStepContent()}
        </div>

        <!-- RIGHT: LIVE ORDER SUMMARY -->
        <div class="lg:col-span-5">
          <div class="bg-white rounded-3xl border border-[#e7e1dd] p-6 sm:p-8 soft-shadow sticky top-28 space-y-6">
            <h3 class="font-serif text-lg text-[#1a1a1a] pb-4 border-b border-[#e7e1dd]">Order Summary (${state.cart.reduce((s, i) => s + i.quantity, 0)} items)</h3>

            <!-- Item Mini Thumbnails -->
            <div class="space-y-4 max-h-72 overflow-y-auto pr-2 divide-y divide-[#f8f3ee]">
              ${state.cart
                .map(
                  item => `
                <div class="pt-4 first:pt-0 flex items-center justify-between gap-3">
                  <div class="relative">
                    <img src="${item.image}" alt="${item.name}" class="w-14 h-16 object-cover rounded-lg bg-[#ede7e2]" />
                    <span class="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#1a1a1a] text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                      ${item.quantity}
                    </span>
                  </div>
                  <div class="flex-1 text-xs">
                    <div class="font-medium text-[#1a1a1a]">${item.name}</div>
                    <div class="text-[#827473]">${item.color} &bull; Size ${item.size}</div>
                  </div>
                  <div class="text-xs font-semibold text-[#1a1a1a]">$${(item.price * item.quantity).toFixed(2)}</div>
                </div>
              `
                )
                .join('')}
            </div>

            <!-- Price Breakdown -->
            <div class="space-y-2.5 text-xs text-[#504444] pt-4 border-t border-[#ede7e2]">
              <div class="flex justify-between">
                <span>Subtotal</span>
                <span class="font-medium text-[#1a1a1a]">$${subtotal.toFixed(2)}</span>
              </div>
              ${
                state.discountRate > 0
                  ? `
                <div class="flex justify-between text-[#7b5455] font-medium">
                  <span>Discount (SPRING20)</span>
                  <span>-$${discount.toFixed(2)}</span>
                </div>
              `
                  : ''
              }
              <div class="flex justify-between">
                <span>Shipping (${state.checkoutShippingMethod === 'express' ? 'Express Courier' : 'Standard Carbon-Neutral'})</span>
                <span class="font-medium text-[#1a1a1a]">${shippingCost === 0 ? 'Complimentary' : `$${shippingCost.toFixed(2)}`}</span>
              </div>
              <div class="flex justify-between">
                <span>Estimated Taxes (8%)</span>
                <span class="font-medium text-[#1a1a1a]">$${tax.toFixed(2)}</span>
              </div>
              <div class="pt-4 border-t border-[#ede7e2] flex justify-between text-base font-serif font-bold text-[#1a1a1a]">
                <span>Total Amount</span>
                <span>USD $${total.toFixed(2)}</span>
              </div>
            </div>

            <!-- Security Badges -->
            <div class="pt-4 border-t border-[#ede7e2] flex items-center justify-center space-x-6 text-[11px] text-[#827473]">
              <div class="flex items-center gap-1">
                <span class="material-symbols-outlined text-sm">lock</span>
                <span>SSL Encrypted</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="material-symbols-outlined text-sm">verified_user</span>
                <span>Fraud Protected</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="material-symbols-outlined text-sm">credit_card</span>
                <span>Instant Receipt</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  `;
}

function renderStepContent(): string {
  if (state.checkoutStep === 1) {
    return `
      <form id="checkout-step1-form" class="bg-white rounded-3xl border border-[#e7e1dd] p-6 sm:p-8 soft-shadow space-y-6">
        <div>
          <h2 class="font-serif text-xl text-[#1a1a1a]">Contact & Shipping Address</h2>
          <p class="text-xs text-[#827473] mt-1">Please provide the destination for this order</p>
        </div>

        <div class="space-y-4 text-xs">
          <div>
            <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1.5">Email Address</label>
            <input 
              type="email" 
              id="co-email" 
              value="${state.checkoutForm.email}" 
              required 
              class="w-full bg-[#fef8f3] border border-[#d4c2c2] rounded-lg p-3 focus:border-[#1a1a1a] focus:outline-none"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1.5">First Name</label>
              <input 
                type="text" 
                id="co-fname" 
                value="${state.checkoutForm.firstName}" 
                required 
                class="w-full bg-[#fef8f3] border border-[#d4c2c2] rounded-lg p-3 focus:border-[#1a1a1a] focus:outline-none"
              />
            </div>
            <div>
              <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1.5">Last Name</label>
              <input 
                type="text" 
                id="co-lname" 
                value="${state.checkoutForm.lastName}" 
                required 
                class="w-full bg-[#fef8f3] border border-[#d4c2c2] rounded-lg p-3 focus:border-[#1a1a1a] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1.5">Street Address</label>
            <input 
              type="text" 
              id="co-addr" 
              value="${state.checkoutForm.address}" 
              required 
              class="w-full bg-[#fef8f3] border border-[#d4c2c2] rounded-lg p-3 focus:border-[#1a1a1a] focus:outline-none"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1.5">Suite / Apt</label>
              <input 
                type="text" 
                id="co-suite" 
                value="${state.checkoutForm.suite}" 
                class="w-full bg-[#fef8f3] border border-[#d4c2c2] rounded-lg p-3 focus:border-[#1a1a1a] focus:outline-none"
              />
            </div>
            <div>
              <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1.5">City</label>
              <input 
                type="text" 
                id="co-city" 
                value="${state.checkoutForm.city}" 
                required 
                class="w-full bg-[#fef8f3] border border-[#d4c2c2] rounded-lg p-3 focus:border-[#1a1a1a] focus:outline-none"
              />
            </div>
            <div>
              <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1.5">Postal Code</label>
              <input 
                type="text" 
                id="co-zip" 
                value="${state.checkoutForm.zip}" 
                required 
                class="w-full bg-[#fef8f3] border border-[#d4c2c2] rounded-lg p-3 focus:border-[#1a1a1a] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <!-- Shipping Method -->
        <div class="pt-4 border-t border-[#ede7e2]">
          <h3 class="font-semibold text-xs uppercase tracking-wider text-[#1a1a1a] mb-3">Shipping Method</h3>
          <div class="space-y-3">
            <label class="flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
              state.checkoutShippingMethod === 'standard' ? 'border-[#1a1a1a] bg-[#fef8f3] ring-1 ring-[#1a1a1a]' : 'border-[#e7e1dd] hover:border-[#827473]'
            }">
              <div class="flex items-center gap-3">
                <input type="radio" name="shipping-method" value="standard" ${state.checkoutShippingMethod === 'standard' ? 'checked' : ''} class="accent-[#1a1a1a]">
                <div>
                  <div class="text-xs font-semibold text-[#1a1a1a]">Standard Carbon-Neutral Delivery</div>
                  <div class="text-[11px] text-[#827473]">3-5 Business Days &bull; 100% Offset</div>
                </div>
              </div>
              <span class="text-xs font-semibold text-[#1a1a1a]">$12.00 (Free over $200)</span>
            </label>

            <label class="flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
              state.checkoutShippingMethod === 'express' ? 'border-[#1a1a1a] bg-[#fef8f3] ring-1 ring-[#1a1a1a]' : 'border-[#e7e1dd] hover:border-[#827473]'
            }">
              <div class="flex items-center gap-3">
                <input type="radio" name="shipping-method" value="express" ${state.checkoutShippingMethod === 'express' ? 'checked' : ''} class="accent-[#1a1a1a]">
                <div>
                  <div class="text-xs font-semibold text-[#1a1a1a]">Express Atelier Courier</div>
                  <div class="text-[11px] text-[#827473]">1-2 Business Days &bull; Signature Required</div>
                </div>
              </div>
              <span class="text-xs font-semibold text-[#1a1a1a]">$25.00</span>
            </label>
          </div>
        </div>

        <button type="submit" class="w-full bg-[#1a1a1a] text-white py-4 rounded-full text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#333333] transition-all shadow-md">
          Continue to Payment Method
        </button>
      </form>
    `;
  }

  if (state.checkoutStep === 2) {
    return `
      <form id="checkout-step2-form" class="bg-white rounded-3xl border border-[#e7e1dd] p-6 sm:p-8 soft-shadow space-y-6">
        <div>
          <h2 class="font-serif text-xl text-[#1a1a1a]">Payment Information</h2>
          <p class="text-xs text-[#827473] mt-1">All transactions are encrypted and secured</p>
        </div>

        <div class="space-y-4 text-xs">
          <!-- Card info -->
          <div>
            <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1.5">Card Number</label>
            <div class="relative">
              <input 
                type="text" 
                id="co-card" 
                value="${state.checkoutForm.cardNumber}" 
                placeholder="4242 4242 4242 4242"
                required 
                class="w-full bg-[#fef8f3] border border-[#d4c2c2] rounded-lg p-3 pr-12 focus:border-[#1a1a1a] focus:outline-none font-mono"
              />
              <span class="material-symbols-outlined absolute right-3 top-3 text-[#827473]">credit_card</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1.5">Expiration Date</label>
              <input 
                type="text" 
                id="co-exp" 
                value="${state.checkoutForm.cardExp}" 
                placeholder="MM/YY" 
                required 
                class="w-full bg-[#fef8f3] border border-[#d4c2c2] rounded-lg p-3 focus:border-[#1a1a1a] focus:outline-none font-mono"
              />
            </div>
            <div>
              <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1.5">Security Code (CVC)</label>
              <input 
                type="text" 
                id="co-cvc" 
                value="${state.checkoutForm.cardCvc}" 
                placeholder="123" 
                required 
                class="w-full bg-[#fef8f3] border border-[#d4c2c2] rounded-lg p-3 focus:border-[#1a1a1a] focus:outline-none font-mono"
              />
            </div>
          </div>
        </div>

        <div class="flex gap-4 pt-4">
          <button type="button" id="btn-back-to-step1" class="border border-[#d4c2c2] text-[#1a1a1a] px-6 py-4 rounded-full text-xs font-semibold uppercase tracking-wider hover:border-[#1a1a1a]">
            Back
          </button>
          <button type="submit" class="flex-1 bg-[#1a1a1a] text-white py-4 rounded-full text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#333333] transition-all shadow-md">
            Review Order
          </button>
        </div>
      </form>
    `;
  }

  // Step 3: Review & Place Order
  return `
    <div class="bg-white rounded-3xl border border-[#e7e1dd] p-6 sm:p-8 soft-shadow space-y-6">
      <div>
        <h2 class="font-serif text-xl text-[#1a1a1a]">Review & Authorize Order</h2>
        <p class="text-xs text-[#827473] mt-1">Please confirm your shipping and billing details below</p>
      </div>

      <div class="space-y-4 text-xs">
        <!-- Shipping Summary card -->
        <div class="p-4 bg-[#f8f3ee] rounded-xl border border-[#e7e1dd] flex justify-between items-start">
          <div>
            <div class="font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1">Delivering to</div>
            <div class="text-[#504444]">${state.checkoutForm.firstName} ${state.checkoutForm.lastName}</div>
            <div class="text-[#504444]">${state.checkoutForm.address}, ${state.checkoutForm.suite}</div>
            <div class="text-[#504444]">${state.checkoutForm.city}, ${state.checkoutForm.state} ${state.checkoutForm.zip}</div>
          </div>
          <button id="btn-edit-shipping" class="text-xs font-semibold text-[#7b5455] hover:text-[#1a1a1a] underline">Edit</button>
        </div>

        <!-- Payment Summary card -->
        <div class="p-4 bg-[#f8f3ee] rounded-xl border border-[#e7e1dd] flex justify-between items-start">
          <div>
            <div class="font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1">Payment Method</div>
            <div class="text-[#504444] flex items-center gap-2">
              <span class="material-symbols-outlined text-sm">credit_card</span>
              <span>Card ending in 4242 &bull; Exp ${state.checkoutForm.cardExp}</span>
            </div>
          </div>
          <button id="btn-edit-payment" class="text-xs font-semibold text-[#7b5455] hover:text-[#1a1a1a] underline">Edit</button>
        </div>
      </div>

      <div class="pt-4 flex gap-4">
        <button type="button" id="btn-back-to-step2" class="border border-[#d4c2c2] text-[#1a1a1a] px-6 py-4 rounded-full text-xs font-semibold uppercase tracking-wider hover:border-[#1a1a1a]">
          Back
        </button>
        <button id="btn-place-order" class="flex-1 bg-[#1a1a1a] text-white py-4 rounded-full text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#7b5455] transition-all shadow-lg flex items-center justify-center gap-2">
          <span class="material-symbols-outlined text-base">check_circle</span>
          <span>Authorize & Place Order</span>
        </button>
      </div>
    </div>
  `;
}

export function attachCheckoutEvents() {
  // Step 1 Submit
  const step1Form = document.getElementById('checkout-step1-form');
  if (step1Form) {
    step1Form.addEventListener('submit', e => {
      e.preventDefault();
      const email = (document.getElementById('co-email') as HTMLInputElement)?.value;
      const fname = (document.getElementById('co-fname') as HTMLInputElement)?.value;
      const lname = (document.getElementById('co-lname') as HTMLInputElement)?.value;
      const addr = (document.getElementById('co-addr') as HTMLInputElement)?.value;
      const suite = (document.getElementById('co-suite') as HTMLInputElement)?.value;
      const city = (document.getElementById('co-city') as HTMLInputElement)?.value;
      const zip = (document.getElementById('co-zip') as HTMLInputElement)?.value;

      state.checkoutForm.email = email || state.checkoutForm.email;
      state.checkoutForm.firstName = fname || state.checkoutForm.firstName;
      state.checkoutForm.lastName = lname || state.checkoutForm.lastName;
      state.checkoutForm.address = addr || state.checkoutForm.address;
      state.checkoutForm.suite = suite || state.checkoutForm.suite;
      state.checkoutForm.city = city || state.checkoutForm.city;
      state.checkoutForm.zip = zip || state.checkoutForm.zip;

      state.checkoutStep = 2;
      notify();
    });
  }

  // Shipping Method radio
  document.querySelectorAll('input[name="shipping-method"]').forEach(r => {
    r.addEventListener('change', e => {
      state.checkoutShippingMethod = (e.target as HTMLInputElement).value as any;
      notify();
    });
  });

  // Step 2 Submit
  const step2Form = document.getElementById('checkout-step2-form');
  if (step2Form) {
    step2Form.addEventListener('submit', e => {
      e.preventDefault();
      state.checkoutStep = 3;
      notify();
    });
  }

  const backToStep1 = document.getElementById('btn-back-to-step1');
  if (backToStep1) backToStep1.addEventListener('click', () => {
    state.checkoutStep = 1;
    notify();
  });

  const backToStep2 = document.getElementById('btn-back-to-step2');
  if (backToStep2) backToStep2.addEventListener('click', () => {
    state.checkoutStep = 2;
    notify();
  });

  const editShipping = document.getElementById('btn-edit-shipping');
  if (editShipping) editShipping.addEventListener('click', () => {
    state.checkoutStep = 1;
    notify();
  });

  const editPayment = document.getElementById('btn-edit-payment');
  if (editPayment) editPayment.addEventListener('click', () => {
    state.checkoutStep = 2;
    notify();
  });

  // Place Order CTA
  const placeOrderBtn = document.getElementById('btn-place-order');
  if (placeOrderBtn) {
    placeOrderBtn.addEventListener('click', () => {
      const orderId = `#KC-${Math.floor(1000 + Math.random() * 9000)}`;
      const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const discount = subtotal * state.discountRate;
      const shippingCost = state.checkoutShippingMethod === 'express' ? 25 : subtotal > 200 ? 0 : 12;
      const tax = (subtotal - discount) * 0.08;
      const total = subtotal - discount + shippingCost + tax;

      const newOrder: Order = {
        id: orderId,
        date: 'Today, Oct 26',
        total: total,
        status: 'Processing',
        itemCount: state.cart.reduce((s, i) => s + i.quantity, 0),
        trackingNumber: `1Z${Math.floor(1000000000000000 + Math.random() * 9000000000000000)}`,
        carrier: state.checkoutShippingMethod === 'express' ? 'DHL Express Courier' : 'FedEx Carbon-Neutral',
        estimatedDelivery: 'Estimated within 3 business days',
        items: state.cart.map(i => ({
          name: i.name,
          image: i.image,
          price: i.price,
          size: i.size,
          color: i.color,
          qty: i.quantity
        }))
      };

      state.orders.unshift(newOrder);
      state.cart = [];
      state.promoCode = '';
      state.discountRate = 0;
      showToast(`Order ${orderId} confirmed! Thank you Eleanor.`, 'check_circle');

      state.dashboardTab = 'orders';
      navigateTo('dashboard');
    });
  }
}
