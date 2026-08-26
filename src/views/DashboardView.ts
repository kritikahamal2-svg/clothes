import { state, navigateTo, notify } from '../state';
import { PRODUCTS, Order } from '../data';
import { showToast } from '../components/Toast';

export function renderDashboardView(): string {
  const activeTab = state.dashboardTab;

  return `
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
      <!-- DASHBOARD PROFILE BANNER -->
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-8 border-b border-[#e7e1dd] mb-10 gap-6">
        <div class="flex items-center gap-5">
          <div class="relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrYyIc9rvZBL8jOodHvyEyuEhZVvmDi_N55WyaST2HscyiXtHdz6LvzpzxjB4gkqHtU7adskpevZMoUWOqtDig1mbGEdhfuldfGhH33qM2pnXVbpwXRD4sKpI74wh8fmIRhneBi7kcajFBqE6eKjPLjSd_9aWSJiLq8ZuvhPOl5GtGAA0kgRGtfD12zHY6t6z9mtCiWXCwspsaRZHH50Dx--ZfV4xJxkLIWDUTzDK9rYLYdv86sdjf9g" 
              alt="Eleanor Vance" 
              class="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-white shadow-md ring-2 ring-[#e7e1dd]"
            />
            <span class="absolute bottom-0 right-0 w-4 h-4 bg-emerald-600 border-2 border-white rounded-full"></span>
          </div>

          <div>
            <h1 class="text-2xl sm:text-3xl font-serif text-[#1a1a1a]">Hello, ${state.address.name.split(' ')[0]}</h1>
            <p class="text-xs text-[#827473] mt-0.5">VIP Tier Member &bull; Manage your orders, profile, and preferences.</p>
          </div>
        </div>

        <button id="btn-logout" class="text-xs uppercase tracking-wider font-semibold text-[#827473] hover:text-[#1a1a1a] flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#e7e1dd] bg-white transition-colors">
          <span class="material-symbols-outlined text-sm">logout</span>
          <span>Sign Out</span>
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <!-- LEFT: DASHBOARD NAVIGATION TABS -->
        <aside class="lg:col-span-3 space-y-1">
          <nav class="space-y-1">
            ${[
              { id: 'overview', label: 'Overview', icon: 'dashboard' },
              { id: 'orders', label: 'Order History', icon: 'receipt_long' },
              { id: 'addresses', label: 'Saved Addresses', icon: 'location_on' },
              { id: 'wishlist', label: 'Wishlist', icon: 'favorite' },
              { id: 'payment', label: 'Payment Methods', icon: 'credit_card' },
              { id: 'profile', label: 'Profile Settings', icon: 'tune' }
            ]
              .map(
                tab => `
              <button 
                data-dash-tab="${tab.id}"
                class="w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#1a1a1a] text-white shadow-sm'
                    : 'text-[#504444] hover:bg-[#f8f3ee] hover:text-[#1a1a1a]'
                }"
              >
                <div class="flex items-center gap-3">
                  <span class="material-symbols-outlined text-base">${tab.icon}</span>
                  <span>${tab.label}</span>
                </div>
                ${
                  tab.id === 'wishlist' && state.wishlist.length > 0
                    ? `<span class="px-2 py-0.5 rounded-full text-[10px] ${
                        activeTab === tab.id ? 'bg-[#7b5455] text-white' : 'bg-[#e7e1dd] text-[#1a1a1a]'
                      }">${state.wishlist.length}</span>`
                    : ''
                }
              </button>
            `
              )
              .join('')}
          </nav>
        </aside>

        <!-- RIGHT: TAB CONTENTS -->
        <section class="lg:col-span-9">
          ${renderTabContent(activeTab)}
        </section>
      </div>

      <!-- Modals -->
      ${renderTrackingModal()}
      ${renderAddressModal()}
    </main>
  `;
}

function renderTabContent(tab: string): string {
  if (tab === 'overview') {
    const recentOrder = state.orders[0];
    return `
      <div class="space-y-8 animate-fadeIn">
        <!-- BENTO STATS / QUICK CARDS -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
          <!-- Recent Order Card (Col 6) -->
          <div class="md:col-span-6 bg-white rounded-3xl border border-[#e7e1dd] p-6 soft-shadow flex flex-col justify-between">
            <div class="flex items-center justify-between pb-4 border-b border-[#f3ede8]">
              <div>
                <span class="text-xs uppercase tracking-wider text-[#7b5455] font-semibold">Latest Shipment</span>
                <h3 class="font-serif text-lg text-[#1a1a1a] mt-0.5">${recentOrder ? recentOrder.id : 'No active orders'}</h3>
              </div>
              ${
                recentOrder
                  ? `<span class="bg-[#e8f5e9] text-[#2e7d32] text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#c8e6c9]">
                      ${recentOrder.status}
                    </span>`
                  : ''
              }
            </div>

            ${
              recentOrder && recentOrder.items[0]
                ? `
              <div class="my-5 flex gap-4 items-center">
                <img 
                  src="${recentOrder.items[0].image}" 
                  alt="${recentOrder.items[0].name}" 
                  class="w-16 h-20 object-cover rounded-xl bg-[#ede7e2] flex-shrink-0"
                />
                <div>
                  <div class="font-serif text-base text-[#1a1a1a]">${recentOrder.items[0].name}</div>
                  <div class="text-xs text-[#827473] mt-1">${recentOrder.items[0].color} &bull; Size ${recentOrder.items[0].size} &bull; Qty ${recentOrder.items[0].qty}</div>
                  <div class="text-xs font-semibold text-[#1a1a1a] mt-1">$${recentOrder.total.toFixed(2)}</div>
                </div>
              </div>

              <div class="flex items-center justify-between pt-3 border-t border-[#f3ede8]">
                <span class="text-xs text-[#827473]">${recentOrder.carrier}</span>
                <button data-track-order="${recentOrder.id}" class="text-xs font-semibold text-[#1a1a1a] hover:text-[#7b5455] flex items-center gap-1">
                  <span>Track Package</span>
                  <span class="material-symbols-outlined text-xs">arrow_forward</span>
                </button>
              </div>
            `
                : `<div class="py-6 text-xs text-[#827473]">You have placed no prior orders.</div>`
            }
          </div>

          <!-- Wishlist Snapshot Card (Col 3) -->
          <div class="md:col-span-3 bg-white rounded-3xl border border-[#e7e1dd] p-6 soft-shadow flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 rounded-full bg-[#f4c2c2]/30 flex items-center justify-center text-[#7b5455] mb-4">
                <span class="material-symbols-outlined text-xl">favorite</span>
              </div>
              <h3 class="font-serif text-lg text-[#1a1a1a]">Wishlist</h3>
              <p class="text-xs text-[#504444] mt-1 leading-relaxed">${state.wishlist.length} saved archival items waiting for you.</p>
            </div>
            <button data-switch-tab="wishlist" class="mt-4 text-xs font-semibold uppercase tracking-wider text-[#7b5455] hover:text-[#1a1a1a] text-left">
              View Collection &rarr;
            </button>
          </div>

          <!-- Default Address Card (Col 3) -->
          <div class="md:col-span-3 bg-white rounded-3xl border border-[#e7e1dd] p-6 soft-shadow flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-semibold uppercase tracking-wider text-[#827473]">Default Address</span>
                <button id="btn-edit-address-quick" class="text-xs font-semibold text-[#7b5455] hover:text-[#1a1a1a] uppercase">Edit</button>
              </div>
              <div class="text-xs text-[#1a1a1a] font-semibold">${state.address.name}</div>
              <div class="text-xs text-[#504444] mt-1 leading-relaxed">
                ${state.address.street}, ${state.address.suite}<br>
                ${state.address.city}, ${state.address.state} ${state.address.zip}
              </div>
            </div>
            <span class="text-[10px] text-emerald-700 font-semibold uppercase tracking-wider mt-4">Verified Destination</span>
          </div>
        </div>

        <!-- ORDER HISTORY TABLE -->
        <div class="bg-white rounded-3xl border border-[#e7e1dd] p-6 sm:p-8 soft-shadow">
          <div class="flex items-center justify-between pb-4 border-b border-[#e7e1dd] mb-6">
            <div>
              <h3 class="font-serif text-xl text-[#1a1a1a]">Recent Orders</h3>
              <p class="text-xs text-[#827473] mt-0.5">Historical order archive and package trackings</p>
            </div>
            <button data-switch-tab="orders" class="text-xs uppercase tracking-wider font-semibold text-[#7b5455] hover:text-[#1a1a1a]">
              View All (${state.orders.length})
            </button>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="border-b border-[#ede7e2] text-[#827473] uppercase tracking-wider font-semibold">
                  <th class="py-3 px-4">Order ID</th>
                  <th class="py-3 px-4">Date</th>
                  <th class="py-3 px-4">Total</th>
                  <th class="py-3 px-4">Status</th>
                  <th class="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#f8f3ee] text-[#1a1a1a]">
                ${state.orders
                  .slice(0, 3)
                  .map(
                    order => `
                  <tr class="hover:bg-[#fef8f3] transition-colors">
                    <td class="py-4 px-4 font-semibold font-mono">${order.id}</td>
                    <td class="py-4 px-4 text-[#504444]">${order.date}</td>
                    <td class="py-4 px-4 font-semibold">$${order.total.toFixed(2)}</td>
                    <td class="py-4 px-4">
                      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                        order.status === 'Delivered'
                          ? 'bg-[#e8f5e9] text-[#2e7d32]'
                          : order.status === 'Shipped' || order.status === 'In Transit'
                          ? 'bg-[#e3f2fd] text-[#1565c0]'
                          : 'bg-[#fff3e0] text-[#e65100]'
                      }">
                        <span class="w-1.5 h-1.5 rounded-full bg-current"></span>
                        <span>${order.status}</span>
                      </span>
                    </td>
                    <td class="py-4 px-4 text-right">
                      <button data-track-order="${order.id}" class="text-xs font-semibold text-[#7b5455] hover:text-[#1a1a1a] underline underline-offset-2">
                        Details
                      </button>
                    </td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  if (tab === 'orders') {
    return `
      <div class="bg-white rounded-3xl border border-[#e7e1dd] p-6 sm:p-8 soft-shadow animate-fadeIn space-y-6">
        <div>
          <h2 class="font-serif text-2xl text-[#1a1a1a]">Order History</h2>
          <p class="text-xs text-[#827473] mt-1">Review receipts, invoices, and shipment progress</p>
        </div>

        <div class="space-y-6">
          ${state.orders
            .map(
              order => `
            <div class="border border-[#e7e1dd] rounded-2xl p-5 bg-[#fef8f3]">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#e7e1dd] gap-2">
                <div class="flex items-center gap-3">
                  <span class="font-serif font-bold text-base text-[#1a1a1a]">${order.id}</span>
                  <span class="text-xs text-[#827473]">&bull; Placed on ${order.date}</span>
                </div>
                <div class="flex items-center gap-3">
                  <span class="text-sm font-semibold text-[#1a1a1a]">$${order.total.toFixed(2)}</span>
                  <span class="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-black text-white">
                    ${order.status}
                  </span>
                </div>
              </div>

              <!-- Order Items Preview -->
              <div class="py-4 space-y-3">
                ${order.items
                  .map(
                    item => `
                  <div class="flex items-center justify-between text-xs">
                    <div class="flex items-center gap-3">
                      <img src="${item.image}" alt="${item.name}" class="w-12 h-14 object-cover rounded-lg bg-white" />
                      <div>
                        <div class="font-medium text-[#1a1a1a]">${item.name}</div>
                        <div class="text-[#827473]">${item.color} &bull; Size ${item.size} &bull; Qty ${item.qty}</div>
                      </div>
                    </div>
                    <div class="font-semibold text-[#1a1a1a]">$${(item.price * item.qty).toFixed(2)}</div>
                  </div>
                `
                  )
                  .join('')}
              </div>

              <div class="pt-4 border-t border-[#e7e1dd] flex items-center justify-between text-xs">
                <span class="text-[#827473]">Carrier: ${order.carrier} (${order.trackingNumber})</span>
                <button data-track-order="${order.id}" class="bg-[#1a1a1a] text-white px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#333333]">
                  Track Live Shipment
                </button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  if (tab === 'wishlist') {
    const wishlistedProducts = PRODUCTS.filter(p => state.wishlist.includes(p.id));

    return `
      <div class="bg-white rounded-3xl border border-[#e7e1dd] p-6 sm:p-8 soft-shadow animate-fadeIn space-y-6">
        <div>
          <h2 class="font-serif text-2xl text-[#1a1a1a]">Saved Wishlist (${wishlistedProducts.length})</h2>
          <p class="text-xs text-[#827473] mt-1">Curated pieces saved for future acquisitions</p>
        </div>

        ${
          wishlistedProducts.length === 0
            ? `
          <div class="text-center py-16 text-[#827473] text-xs">
            No pieces saved in your wishlist yet.
            <div class="mt-4">
              <button data-nav="shop" class="bg-[#1a1a1a] text-white px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider">
                Explore Catalog
              </button>
            </div>
          </div>
        `
            : `
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${wishlistedProducts
              .map(
                p => `
              <div class="border border-[#e7e1dd] rounded-2xl p-4 bg-[#fef8f3] flex flex-col justify-between">
                <div>
                  <div class="relative rounded-xl overflow-hidden aspect-[3/4] mb-3 bg-white">
                    <img src="${p.images[0]}" alt="${p.name}" class="w-full h-full object-cover" />
                    <button 
                      class="wishlist-remove-btn absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center text-[#7b5455] hover:bg-white"
                      data-wishlist-id="${p.id}"
                      title="Remove"
                    >
                      <span class="material-symbols-outlined text-sm">close</span>
                    </button>
                  </div>
                  <h4 class="font-serif text-sm text-[#1a1a1a] font-medium">${p.name}</h4>
                  <div class="text-xs font-semibold text-[#1a1a1a] mt-0.5">$${p.price.toFixed(2)}</div>
                </div>

                <div class="pt-3 mt-3 border-t border-[#ede7e2] flex gap-2">
                  <button 
                    data-product-id="${p.id}"
                    class="flex-1 bg-[#1a1a1a] text-white py-2 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#7b5455] transition-colors"
                  >
                    Configure
                  </button>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        `
        }
      </div>
    `;
  }

  if (tab === 'addresses') {
    return `
      <div class="bg-white rounded-3xl border border-[#e7e1dd] p-6 sm:p-8 soft-shadow animate-fadeIn space-y-6">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="font-serif text-2xl text-[#1a1a1a]">Saved Addresses</h2>
            <p class="text-xs text-[#827473] mt-1">Manage delivery locations and primary preferences</p>
          </div>
          <button id="btn-add-address" class="bg-[#1a1a1a] text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#333333]">
            Add Address
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div class="border-2 border-[#1a1a1a] rounded-2xl p-6 bg-[#fef8f3] relative">
            <span class="absolute top-4 right-4 bg-[#1a1a1a] text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
              Default Destination
            </span>
            <div class="font-serif font-bold text-base text-[#1a1a1a]">${state.address.name}</div>
            <div class="text-xs text-[#504444] mt-2 space-y-1">
              <div>${state.address.street}, ${state.address.suite}</div>
              <div>${state.address.city}, ${state.address.state} ${state.address.zip}</div>
              <div>${state.address.country}</div>
              <div class="pt-2 text-[#827473]">${state.address.phone}</div>
            </div>

            <div class="pt-4 mt-4 border-t border-[#e7e1dd] flex gap-3 text-xs">
              <button id="btn-edit-address-modal" class="font-semibold text-[#7b5455] hover:text-[#1a1a1a] underline">Edit Details</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (tab === 'payment') {
    return `
      <div class="bg-white rounded-3xl border border-[#e7e1dd] p-6 sm:p-8 soft-shadow animate-fadeIn space-y-6">
        <div>
          <h2 class="font-serif text-2xl text-[#1a1a1a]">Payment Methods</h2>
          <p class="text-xs text-[#827473] mt-1">Securely stored card tokens & billing profiles</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div class="border border-[#e7e1dd] rounded-2xl p-6 bg-[#1a1a1a] text-white shadow-lg relative">
            <span class="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
              Default
            </span>
            <div class="flex items-center gap-2 mb-6">
              <span class="material-symbols-outlined text-2xl text-[#f4c2c2]">credit_card</span>
              <span class="font-serif italic text-lg">kri.clo atelier card</span>
            </div>
            <div class="font-mono text-base tracking-widest mb-4">•••• •••• •••• 4242</div>
            <div class="flex justify-between text-xs text-[#ded9d4]">
              <span>ELEANOR VANCE</span>
              <span>EXP 12/28</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Profile Settings
  return `
    <div class="bg-white rounded-3xl border border-[#e7e1dd] p-6 sm:p-8 soft-shadow animate-fadeIn space-y-6">
      <div>
        <h2 class="font-serif text-2xl text-[#1a1a1a]">Profile Settings</h2>
        <p class="text-xs text-[#827473] mt-1">Manage personal contact details and bespoke atelier styling alerts</p>
      </div>

      <form id="profile-form" class="space-y-4 max-w-xl text-xs">
        <div>
          <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1.5">Full Name</label>
          <input 
            type="text" 
            id="profile-name" 
            value="${state.address.name}" 
            required 
            class="w-full bg-[#fef8f3] border border-[#d4c2c2] rounded-lg p-3 focus:border-[#1a1a1a] focus:outline-none"
          />
        </div>

        <div>
          <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1.5">Email Address</label>
          <input 
            type="email" 
            id="profile-email" 
            value="${state.checkoutForm.email}" 
            required 
            class="w-full bg-[#fef8f3] border border-[#d4c2c2] rounded-lg p-3 focus:border-[#1a1a1a] focus:outline-none"
          />
        </div>

        <div>
          <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1.5">Phone Number</label>
          <input 
            type="tel" 
            id="profile-phone" 
            value="${state.address.phone}" 
            required 
            class="w-full bg-[#fef8f3] border border-[#d4c2c2] rounded-lg p-3 focus:border-[#1a1a1a] focus:outline-none"
          />
        </div>

        <div class="pt-4">
          <button type="submit" class="bg-[#1a1a1a] text-white px-8 py-3 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#333333] transition-colors shadow-md">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  `;
}

function renderTrackingModal(): string {
  if (!state.trackingOrder) return '';
  const order = state.trackingOrder;

  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div class="bg-[#fef8f3] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#e7e1dd] animate-toast">
        <div class="flex items-center justify-between pb-4 border-b border-[#e7e1dd]">
          <div>
            <span class="text-xs uppercase tracking-wider text-[#7b5455] font-semibold">Shipment Tracking</span>
            <h3 class="font-serif text-2xl font-normal text-[#1a1a1a] mt-0.5">${order.id}</h3>
          </div>
          <button id="btn-close-tracking" class="p-1.5 rounded-full hover:bg-black/5 text-[#1d1b19]">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>

        <!-- Tracking Stepper -->
        <div class="my-6 space-y-6">
          <div class="flex items-start gap-4">
            <span class="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm flex-shrink-0">
              <span class="material-symbols-outlined text-base">check</span>
            </span>
            <div>
              <div class="text-xs font-semibold text-[#1a1a1a]">Order Confirmed & Atelier Tailored</div>
              <div class="text-[11px] text-[#827473]">${order.date} &bull; Verified inspection complete</div>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <span class="w-8 h-8 rounded-full ${
              order.status === 'Delivered' || order.status === 'Shipped' || order.status === 'In Transit'
                ? 'bg-emerald-600 text-white'
                : 'bg-[#ede7e2] text-[#827473]'
            } flex items-center justify-center text-sm flex-shrink-0">
              <span class="material-symbols-outlined text-base">local_shipping</span>
            </span>
            <div>
              <div class="text-xs font-semibold text-[#1a1a1a]">Dispatched via ${order.carrier}</div>
              <div class="text-[11px] text-[#827473]">Tracking: <code class="font-mono">${order.trackingNumber}</code></div>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <span class="w-8 h-8 rounded-full ${
              order.status === 'Delivered' ? 'bg-emerald-600 text-white' : 'bg-[#1a1a1a] text-white animate-pulse'
            } flex items-center justify-center text-sm flex-shrink-0">
              <span class="material-symbols-outlined text-base">home</span>
            </span>
            <div>
              <div class="text-xs font-semibold text-[#1a1a1a]">${order.status === 'Delivered' ? 'Delivered' : 'In Transit to Destination'}</div>
              <div class="text-[11px] text-[#827473]">${order.estimatedDelivery}</div>
            </div>
          </div>
        </div>

        <div class="pt-4 border-t border-[#e7e1dd] text-right">
          <button id="btn-done-tracking" class="bg-[#1a1a1a] text-white px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#333333]">
            Close Tracking
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderAddressModal(): string {
  if (!state.isEditingAddress) return '';

  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div class="bg-[#fef8f3] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#e7e1dd] animate-toast">
        <div class="flex items-center justify-between pb-4 border-b border-[#e7e1dd]">
          <h3 class="font-serif text-2xl font-normal text-[#1a1a1a]">Edit Saved Address</h3>
          <button id="btn-close-address-modal" class="p-1.5 rounded-full hover:bg-black/5 text-[#1d1b19]">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>

        <form id="address-edit-form" class="space-y-4 my-6 text-xs">
          <div>
            <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1">Full Name</label>
            <input type="text" id="edit-addr-name" value="${state.address.name}" required class="w-full bg-white border border-[#d4c2c2] rounded-lg p-2.5" />
          </div>
          <div>
            <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1">Street Address</label>
            <input type="text" id="edit-addr-street" value="${state.address.street}" required class="w-full bg-white border border-[#d4c2c2] rounded-lg p-2.5" />
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1">Suite / Apt</label>
              <input type="text" id="edit-addr-suite" value="${state.address.suite}" class="w-full bg-white border border-[#d4c2c2] rounded-lg p-2.5" />
            </div>
            <div>
              <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1">City</label>
              <input type="text" id="edit-addr-city" value="${state.address.city}" required class="w-full bg-white border border-[#d4c2c2] rounded-lg p-2.5" />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1">State / Region</label>
              <input type="text" id="edit-addr-state" value="${state.address.state}" required class="w-full bg-white border border-[#d4c2c2] rounded-lg p-2.5" />
            </div>
            <div>
              <label class="block font-semibold uppercase tracking-wider text-[#1a1a1a] mb-1">Postal Code</label>
              <input type="text" id="edit-addr-zip" value="${state.address.zip}" required class="w-full bg-white border border-[#d4c2c2] rounded-lg p-2.5" />
            </div>
          </div>

          <div class="pt-4 flex justify-end gap-3">
            <button type="button" id="btn-cancel-address" class="border border-[#d4c2c2] text-[#1a1a1a] px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider">
              Cancel
            </button>
            <button type="submit" class="bg-[#1a1a1a] text-white px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#333333]">
              Update Address
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function attachDashboardEvents() {
  // Tab switching
  document.querySelectorAll('[data-dash-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = (btn as HTMLElement).getAttribute('data-dash-tab') as any;
      state.dashboardTab = tab;
      notify();
    });
  });

  document.querySelectorAll('[data-switch-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = (btn as HTMLElement).getAttribute('data-switch-tab') as any;
      state.dashboardTab = tab;
      notify();
    });
  });

  // Track order modal trigger
  document.querySelectorAll('[data-track-order]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = (btn as HTMLElement).getAttribute('data-track-order');
      const order = state.orders.find(o => o.id === id);
      if (order) {
        state.trackingOrder = order;
        notify();
      }
    });
  });

  // Close tracking
  const closeTracking = document.getElementById('btn-close-tracking');
  const doneTracking = document.getElementById('btn-done-tracking');
  if (closeTracking) closeTracking.addEventListener('click', () => {
    state.trackingOrder = null;
    notify();
  });
  if (doneTracking) doneTracking.addEventListener('click', () => {
    state.trackingOrder = null;
    notify();
  });

  // Edit Address modals
  const quickEditAddr = document.getElementById('btn-edit-address-quick');
  const modalEditAddr = document.getElementById('btn-edit-address-modal');
  const addAddr = document.getElementById('btn-add-address');
  const openAddrModal = () => {
    state.isEditingAddress = true;
    notify();
  };
  if (quickEditAddr) quickEditAddr.addEventListener('click', openAddrModal);
  if (modalEditAddr) modalEditAddr.addEventListener('click', openAddrModal);
  if (addAddr) addAddr.addEventListener('click', openAddrModal);

  const closeAddr = document.getElementById('btn-close-address-modal');
  const cancelAddr = document.getElementById('btn-cancel-address');
  if (closeAddr) closeAddr.addEventListener('click', () => {
    state.isEditingAddress = false;
    notify();
  });
  if (cancelAddr) cancelAddr.addEventListener('click', () => {
    state.isEditingAddress = false;
    notify();
  });

  // Address form submit
  const addrForm = document.getElementById('address-edit-form');
  if (addrForm) {
    addrForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = (document.getElementById('edit-addr-name') as HTMLInputElement)?.value;
      const street = (document.getElementById('edit-addr-street') as HTMLInputElement)?.value;
      const suite = (document.getElementById('edit-addr-suite') as HTMLInputElement)?.value;
      const city = (document.getElementById('edit-addr-city') as HTMLInputElement)?.value;
      const st = (document.getElementById('edit-addr-state') as HTMLInputElement)?.value;
      const zip = (document.getElementById('edit-addr-zip') as HTMLInputElement)?.value;

      state.address.name = name || state.address.name;
      state.address.street = street || state.address.street;
      state.address.suite = suite || state.address.suite;
      state.address.city = city || state.address.city;
      state.address.state = st || state.address.state;
      state.address.zip = zip || state.address.zip;

      state.isEditingAddress = false;
      showToast('Address preferences updated successfully', 'home');
      notify();
    });
  }

  // Profile form submit
  const profileForm = document.getElementById('profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = (document.getElementById('profile-name') as HTMLInputElement)?.value;
      const email = (document.getElementById('profile-email') as HTMLInputElement)?.value;
      const phone = (document.getElementById('profile-phone') as HTMLInputElement)?.value;

      state.address.name = name || state.address.name;
      state.checkoutForm.email = email || state.checkoutForm.email;
      state.address.phone = phone || state.address.phone;

      showToast('Profile information saved', 'person');
      notify();
    });
  }

  // Wishlist item remove
  document.querySelectorAll('.wishlist-remove-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = (btn as HTMLElement).getAttribute('data-wishlist-id');
      if (id) {
        state.wishlist = state.wishlist.filter(wId => wId !== id);
        showToast('Removed item from Wishlist', 'heart_broken');
        notify();
      }
    });
  });

  // Logout CTA
  const logoutBtn = document.getElementById('btn-logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      showToast('Signed out of Eleanor Vance account', 'lock');
      setTimeout(() => navigateTo('home'), 400);
    });
  }
}
