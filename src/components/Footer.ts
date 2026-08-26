import { navigateTo } from '../state';
import { showToast } from './Toast';

export function renderFooter(): string {
  return `
    <footer class="bg-[#1a1a1a] text-[#fef8f3] pt-16 pb-12 border-t border-[#333333]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <!-- Brand Column -->
          <div class="md:col-span-1 space-y-4">
            <span class="text-3xl font-serif font-bold text-white tracking-tight">
              <span class="italic font-normal">kri</span>.clo
            </span>
            <p class="text-xs text-[#ded9d4] leading-relaxed max-w-xs">
              Conscious luxury created for intentional living. Silhouettes sculpted in pure mulberry silk, organic cashmere, and double-faced virgin wool.
            </p>
            <div class="pt-2 flex items-center space-x-4 text-sm text-[#ded9d4]">
              <a href="#" class="hover:text-white transition-colors" title="Instagram">Instagram</a>
              <span>&bull;</span>
              <a href="#" class="hover:text-white transition-colors" title="Pinterest">Pinterest</a>
              <span>&bull;</span>
              <a href="#" class="hover:text-white transition-colors" title="Editorial">Journal</a>
            </div>
          </div>

          <!-- Collection Links -->
          <div>
            <h4 class="text-xs font-semibold uppercase tracking-[0.15em] text-[#f4c2c2] mb-4">Collections</h4>
            <ul class="space-y-2.5 text-xs text-[#ded9d4]">
              <li><button data-footer-filter="Dresses" class="hover:text-white transition-colors">Silk Slip Dresses</button></li>
              <li><button data-footer-filter="Outerwear" class="hover:text-white transition-colors">Tailored Outerwear</button></li>
              <li><button data-footer-filter="Knitwear" class="hover:text-white transition-colors">Cashmere Knitwear</button></li>
              <li><button data-footer-filter="Bottoms" class="hover:text-white transition-colors">Pleated Trousers</button></li>
              <li><button data-footer-filter="Tops" class="hover:text-white transition-colors">Organza Blouses</button></li>
            </ul>
          </div>

          <!-- Client Service -->
          <div>
            <h4 class="text-xs font-semibold uppercase tracking-[0.15em] text-[#f4c2c2] mb-4">Client Care</h4>
            <ul class="space-y-2.5 text-xs text-[#ded9d4]">
              <li><button id="footer-link-account" class="hover:text-white transition-colors">My Account & Orders</button></li>
              <li><button class="footer-modal-link hover:text-white transition-colors" data-modal-title="Shipping & Returns" data-modal-body="We provide carbon-neutral delivery globally. Standard 3-5 business days delivery is complimentary on orders above $200. Express shipping is calculated at checkout. Items can be returned within 30 days of delivery in pristine condition with tags attached.">Shipping & Returns</button></li>
              <li><button class="footer-modal-link hover:text-white transition-colors" data-modal-title="Care & Fabric Maintenance" data-modal-body="Our grade 6A mulberry silk and organic cashmere are delicate. We recommend dry cleaning or cool hand washing with pH-neutral silk detergent. Lay flat to dry out of direct sunlight.">Care & Sustainability</button></li>
              <li><button class="footer-modal-link hover:text-white transition-colors" data-modal-title="Concierge & Contact" data-modal-body="Our atelier concierge is available Monday through Friday, 9:00 AM - 6:00 PM EST. Contact concierge@kriclo.com or call +1 (212) 555-0198.">Concierge & Contact</button></li>
            </ul>
          </div>

          <!-- Newsletter Signup -->
          <div>
            <h4 class="text-xs font-semibold uppercase tracking-[0.15em] text-[#f4c2c2] mb-4">The Atelier Dispatch</h4>
            <p class="text-xs text-[#ded9d4] leading-relaxed mb-4">
              Receive private preview invitations, seasonal lookbooks, and invitations to intimate atelier trunk shows.
            </p>
            <form id="newsletter-form" class="space-y-2">
              <div class="flex">
                <input 
                  type="email" 
                  id="newsletter-email"
                  placeholder="Enter your email" 
                  required
                  class="w-full bg-[#2a2a2a] border border-[#444444] text-xs text-white px-3 py-2.5 rounded-l focus:outline-none focus:border-[#f4c2c2]"
                />
                <button type="submit" class="bg-[#fef8f3] text-[#1a1a1a] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-r hover:bg-[#f4c2c2] transition-colors">
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#827473] space-y-4 sm:space-y-0">
          <div>&copy; 2026 kri.clo boutique. All rights reserved. Slow fashion, crafted intentionally.</div>
          <div class="flex space-x-6">
            <span class="hover:text-[#ded9d4] cursor-pointer">Privacy Policy</span>
            <span class="hover:text-[#ded9d4] cursor-pointer">Terms of Service</span>
            <span class="hover:text-[#ded9d4] cursor-pointer">Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  `;
}

export function attachFooterEvents() {
  document.querySelectorAll('[data-footer-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = (btn as HTMLElement).getAttribute('data-footer-filter');
      if (cat) {
        navigateTo('shop');
      }
    });
  });

  const accountBtn = document.getElementById('footer-link-account');
  if (accountBtn) {
    accountBtn.addEventListener('click', () => {
      navigateTo('dashboard');
    });
  }

  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const input = document.getElementById('newsletter-email') as HTMLInputElement;
      if (input && input.value) {
        showToast(`Thank you for subscribing to The Atelier Dispatch.`, 'mail');
        input.value = '';
      }
    });
  }

  document.querySelectorAll('.footer-modal-link').forEach(btn => {
    btn.addEventListener('click', () => {
      const title = (btn as HTMLElement).getAttribute('data-modal-title') || 'Information';
      const body = (btn as HTMLElement).getAttribute('data-modal-body') || '';
      showInfoModal(title, body);
    });
  });
}

function showInfoModal(title: string, body: string) {
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm';
  modal.innerHTML = `
    <div class="bg-[#fef8f3] rounded-xl max-w-md w-full p-6 shadow-2xl border border-[#e7e1dd] animate-toast">
      <div class="flex items-center justify-between pb-3 border-b border-[#e7e1dd]">
        <h3 class="font-serif text-lg font-semibold text-[#1a1a1a]">${title}</h3>
        <button class="modal-close-btn p-1 text-[#827473] hover:text-[#1a1a1a]">
          <span class="material-symbols-outlined text-lg">close</span>
        </button>
      </div>
      <p class="text-sm text-[#504444] leading-relaxed pt-4 pb-6">${body}</p>
      <div class="text-right">
        <button class="modal-close-btn bg-[#1a1a1a] text-white px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#333333]">
          Understood
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  modal.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', () => modal.remove());
  });
}
