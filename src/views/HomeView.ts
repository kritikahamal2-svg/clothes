import { navigateTo } from '../state';
import { PRODUCTS } from '../data';
import { showToast } from '../components/Toast';

export function renderHomeView(): string {
  const featured = PRODUCTS.slice(0, 4);

  return `
    <main class="animate-fadeIn">
      <!-- HERO SECTION -->
      <section class="relative bg-[#f3ede8] overflow-hidden min-h-[580px] lg:min-h-[660px] flex items-center">
        <div class="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0DNAiCHcFhmXPuthMEJ7XS8UXA_8DiWRglVym9INKCsaI8sYfeJwW8B-fgF78LxHlMCr7kOMWpE1je2tlWrFMGuHaNSG0k2xc7S1TVEEnJ8fuzoXMRh9ha89zAa9utIJwacjGh_jNOiGxlw53n6h_4XotptkldoLNN3Kn0i7k48iNQzAEL0eklx75uCO2qwGq-0Iv5sLB2T9WWOYmBKsIK8qctTDskZVxH41t7KhEui8xwhSo2Y0zBg" 
            alt="The Spring Edit" 
            class="w-full h-full object-cover object-center filter brightness-[0.92]"
          />
          <div class="absolute inset-0 bg-gradient-to-r from-[#1a1a1a]/60 via-[#1a1a1a]/30 to-transparent"></div>
        </div>

        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-white">
          <div class="max-w-xl space-y-6">
            <span class="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-[#f4c2c2] bg-black/30 backdrop-blur-sm px-3.5 py-1.5 rounded-full">
              The Spring Edit &bull; Collection 2026
            </span>
            <h1 class="text-4xl sm:text-6xl font-serif font-light tracking-tight leading-[1.1]">
              Effortless Grace for the <span class="italic font-normal">Modern Woman</span>
            </h1>
            <p class="text-base sm:text-lg text-[#ded9d4] font-light leading-relaxed">
              Quiet luxury tailored in organic silks, fluid cashmere knitwear, and architectural outwear.
            </p>
            <div class="pt-4 flex flex-wrap gap-4">
              <button id="btn-hero-shop" class="bg-[#fef8f3] text-[#1a1a1a] px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] rounded-full hover:bg-[#f4c2c2] transition-all shadow-lg hover:scale-105">
                Shop New Arrivals
              </button>
              <button id="btn-hero-story" class="border border-white/40 text-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] rounded-full hover:bg-white/10 transition-all backdrop-blur-sm">
                Explore Editorial
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- CURATED COLLECTIONS BENTO SECTION -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span class="text-xs uppercase tracking-[0.2em] text-[#7b5455] font-semibold">Curated Silhouettes</span>
            <h2 class="text-3xl sm:text-4xl font-serif text-[#1a1a1a] mt-2 font-normal">Discover the Capsule</h2>
          </div>
          <button id="btn-view-all-collections" class="mt-4 md:mt-0 text-xs uppercase tracking-[0.15em] font-semibold text-[#1a1a1a] hover:text-[#7b5455] flex items-center gap-1 transition-colors">
            <span>View All Categories</span>
            <span class="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
          <!-- Large Tailoring Card (Col 7) -->
          <div class="md:col-span-7 group relative overflow-hidden rounded-2xl bg-[#ede7e2] aspect-[4/3] md:aspect-auto md:min-h-[480px] cursor-pointer" data-category-card="Outerwear">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDa2n4ywjMIbLOGEeMCNh9gJHQHYCg9q4GVXZ7OZe1FWs9xj8OsyDm_WHoA6PmtkNn_wZyoip0hwEnjJUlRwGM8aUP3SPJ_q36vkD74yN110VYSDBuLNxXBdBCZRZUR2d0COzgfFTqAfq0P9Ll6hjIecVhaPY7-rnzlp7XsC9DKqNFr2KhQ3JmG39OXFCnozK3M5Zdzk904aC6UoWNX6VVFS5CiLpk43JTfnEC5ulHZsU8hmlauQP8ZSA" 
              alt="Tailoring"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-8 text-white">
              <span class="text-xs uppercase tracking-[0.2em] text-[#f4c2c2] font-semibold">Structured Elegance</span>
              <h3 class="text-2xl sm:text-3xl font-serif mt-1 mb-2">Modern Tailoring</h3>
              <p class="text-xs text-[#ded9d4] max-w-sm mb-4">Italian wool suiting, double-breasted blazers, and trench coats.</p>
              <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#fef8f3] group-hover:text-[#f4c2c2] transition-colors">
                <span>Explore Silhouettes</span>
                <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </div>
            </div>
          </div>

          <!-- Medium Bags Card (Col 5) -->
          <div class="md:col-span-5 group relative overflow-hidden rounded-2xl bg-[#ede7e2] aspect-[4/3] md:aspect-auto md:min-h-[480px] cursor-pointer" data-category-card="Accessories">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBI6C7HEhUF-NHQwa9rmPLnAEa64wUUNzBId6tG8SjA_jLI_uFhYJ1JkB1MZ0WGX0uvbqRRxo3nhQocitjNkHN1xMkQVRqjbHUGANLSsWdN-wFQPshbhsXgDX-sGUPzqJWNXHU9hBxdRKLY7jS7XP6eeDwIiX05VW-ZD9GJQqCd3b-JsrvgR0br1t9juDKAYyAxsUG89pBME6FOriPBQtD8e7plcJUGcNnYgaMkT8eMgnXC3_k82S-qKw" 
              alt="Leather Goods"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-8 text-white">
              <span class="text-xs uppercase tracking-[0.2em] text-[#f4c2c2] font-semibold">Sculptural Leather</span>
              <h3 class="text-2xl font-serif mt-1 mb-2">Handcrafted Bags</h3>
              <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#fef8f3] group-hover:text-[#f4c2c2] transition-colors">
                <span>Discover Totes</span>
                <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </div>
            </div>
          </div>

          <!-- Footwear Card (Col 5) -->
          <div class="md:col-span-5 group relative overflow-hidden rounded-2xl bg-[#ede7e2] aspect-[4/3] min-h-[320px] cursor-pointer" data-category-card="Accessories">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2juG41gHItSPXXAhM8ITXdcMQEEtZUiC4hpPUuXMSNZk5I_blA3iETQ8ETaSny1-xKJJjYR5UBWWiYeXZuaJZbnrc7JCmlWBJj6rMeYxXhGQTQWzIRKv7OLjhStUmmgtacThmNZ6dTsagAIUwAaaxoSeqToIIcltdxMCIpSwPmwK2sa1TCOXLd-sA7ue4WEUKKADiIwrpao3rlF5Nf_3RcbZ3sHhvIaA2jjUnekzcBvTwYHjeIGOnJQ" 
              alt="Footwear"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
              <span class="text-xs uppercase tracking-[0.2em] text-[#f4c2c2] font-semibold">Understated Movement</span>
              <h3 class="text-xl font-serif mt-1">Footwear & Mules</h3>
            </div>
          </div>

          <!-- Wide Silk & Accessories Banner (Col 7) -->
          <div class="md:col-span-7 group relative overflow-hidden rounded-2xl bg-[#ede7e2] aspect-[4/3] min-h-[320px] cursor-pointer" data-category-card="Dresses">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrzxgKU81AUjRPyQNUmi0xh89BCdkE_F8ZEyjnlZgoCPGDAMCHc0diliXPSvNmzwlZ0CiarRk6rzQBy9KsPS3TiMA3T3AgSBUfM1xF4YLDdp4OfWjwnsQuP8kSgaPU2wk0_9F6J4Pvil7uHQpgY0bqwpItwz2cEsNQ5S-LmFTkmpCp0OuWZr8yUga4Fsdvyo5j0FjnQ9raGEfDUVdOrIshEpHjoGgYkKc8TuHF75CXBzwzP247FfPKXA" 
              alt="Silk Slip Collection"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
              <span class="text-xs uppercase tracking-[0.2em] text-[#f4c2c2] font-semibold">Mulberry Silk</span>
              <h3 class="text-xl sm:text-2xl font-serif mt-1 mb-1">Liquid Silk Dresses</h3>
              <p class="text-xs text-[#ded9d4]">Bias-cut gowns and slips designed to drape seamlessly.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- FEATURED SPOTLIGHT GRID -->
      <section class="bg-[#f8f3ee] py-20 border-y border-[#ede7e2]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-2xl mx-auto mb-14">
            <span class="text-xs uppercase tracking-[0.2em] text-[#7b5455] font-semibold">Iconic Pieces</span>
            <h2 class="text-3xl font-serif text-[#1a1a1a] mt-2">The Permanent Collection</h2>
            <p class="text-sm text-[#504444] mt-2">Uncompromising quality designed for seasons, not cycles.</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            ${featured
              .map(
                p => `
              <div class="group flex flex-col cursor-pointer" data-product-id="${p.id}">
                <div class="relative overflow-hidden rounded-xl bg-white aspect-[3/4] mb-4">
                  <img 
                    src="${p.images[0]}" 
                    alt="${p.name}" 
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  ${
                    p.badge
                      ? `<span class="absolute top-3 left-3 bg-[#1a1a1a] text-white text-[10px] uppercase font-semibold tracking-wider px-2.5 py-1 rounded-full">${p.badge}</span>`
                      : ''
                  }
                  <button 
                    class="quick-add-btn absolute bottom-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-[#1a1a1a] opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-[#1a1a1a] hover:text-white" 
                    title="Quick Add to Bag"
                    data-product-id="${p.id}"
                  >
                    <span class="material-symbols-outlined text-lg">add</span>
                  </button>
                </div>
                <div class="flex items-center justify-between">
                  <h3 class="font-serif text-base text-[#1a1a1a] group-hover:text-[#7b5455] transition-colors">${p.name}</h3>
                  <span class="text-sm font-medium text-[#1a1a1a]">$${p.price.toFixed(2)}</span>
                </div>
                <div class="text-xs text-[#827473] mt-1">${p.category} &bull; ${p.colors.map(c => c.name).join(', ')}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- BRAND ETHOS PROMISE BANNER -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div class="p-8 rounded-2xl bg-white border border-[#e7e1dd] space-y-3 soft-shadow">
            <span class="material-symbols-outlined text-3xl text-[#7b5455]">eco</span>
            <h3 class="font-serif text-lg text-[#1a1a1a]">Certified Sustainable Materials</h3>
            <p class="text-xs text-[#504444] leading-relaxed">
              We exclusively partner with heritage mills in Italy and Japan committed to Oeko-Tex certified organic fibers.
            </p>
          </div>

          <div class="p-8 rounded-2xl bg-white border border-[#e7e1dd] space-y-3 soft-shadow">
            <span class="material-symbols-outlined text-3xl text-[#7b5455]">local_shipping</span>
            <h3 class="font-serif text-lg text-[#1a1a1a]">Carbon-Neutral Global Shipping</h3>
            <p class="text-xs text-[#504444] leading-relaxed">
              Every shipment is 100% carbon-offset and packaged in recyclable luxury paper and compostable garment covers.
            </p>
          </div>

          <div class="p-8 rounded-2xl bg-white border border-[#e7e1dd] space-y-3 soft-shadow">
            <span class="material-symbols-outlined text-3xl text-[#7b5455]">verified</span>
            <h3 class="font-serif text-lg text-[#1a1a1a]">Lifetime Repair Guarantee</h3>
            <p class="text-xs text-[#504444] leading-relaxed">
              We stand by our craftsmanship. Complimentary stitch repairs and button replacements for the lifetime of each garment.
            </p>
          </div>
        </div>
      </section>
    </main>
  `;
}

export function attachHomeEvents() {
  const heroShop = document.getElementById('btn-hero-shop');
  if (heroShop) {
    heroShop.addEventListener('click', () => {
      navigateTo('shop');
    });
  }

  const heroStory = document.getElementById('btn-hero-story');
  if (heroStory) {
    heroStory.addEventListener('click', () => {
      navigateTo('shop');
    });
  }

  const viewAll = document.getElementById('btn-view-all-collections');
  if (viewAll) {
    viewAll.addEventListener('click', () => {
      navigateTo('shop');
    });
  }

  document.querySelectorAll('[data-category-card]').forEach(card => {
    card.addEventListener('click', () => {
      navigateTo('shop');
    });
  });

  document.querySelectorAll('[data-product-id]').forEach(card => {
    card.addEventListener('click', e => {
      if ((e.target as HTMLElement).closest('.quick-add-btn')) return;
      const id = (card as HTMLElement).getAttribute('data-product-id');
      if (id) navigateTo('pdp', id);
    });
  });

  document.querySelectorAll('.quick-add-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = (btn as HTMLElement).getAttribute('data-product-id');
      const prod = PRODUCTS.find(p => p.id === id);
      if (prod) {
        navigateTo('pdp', id);
      }
    });
  });
}
