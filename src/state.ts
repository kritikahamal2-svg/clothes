import { Product, CartItem, Order, UserAddress, PRODUCTS, INITIAL_CART_ITEMS, INITIAL_ORDERS, INITIAL_ADDRESS } from './data';

export interface AppState {
  currentView: 'home' | 'shop' | 'pdp' | 'cart' | 'checkout' | 'dashboard';
  selectedProductId: string;
  pdpSelectedColor: string;
  pdpSelectedSize: string;
  pdpSelectedImageIndex: number;
  pdpQuantity: number;
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  address: UserAddress;
  dashboardTab: 'overview' | 'orders' | 'addresses' | 'wishlist' | 'payment' | 'profile';
  shopFilterCategory: string;
  shopFilterColor: string;
  shopFilterSize: string;
  shopSortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating';
  shopViewMode: 'grid' | 'list';
  promoCode: string;
  discountRate: number;
  isSearchOpen: boolean;
  searchQuery: string;
  trackingOrder: Order | null;
  isEditingAddress: boolean;
  isSizeGuideOpen: boolean;
  checkoutStep: 1 | 2 | 3;
  checkoutShippingMethod: 'standard' | 'express';
  checkoutForm: {
    email: string;
    firstName: string;
    lastName: string;
    address: string;
    suite: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    phone: string;
    cardNumber: string;
    cardExp: string;
    cardCvc: string;
  };
}

const STORAGE_KEY = 'kri_clo_app_state_v1';

function getInitialState(): AppState {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        currentView: 'home',
        isSearchOpen: false,
        trackingOrder: null,
        isEditingAddress: false,
        isSizeGuideOpen: false,
        checkoutStep: 1
      };
    } catch {
      // fallback
    }
  }

  return {
    currentView: 'home',
    selectedProductId: 'ethereal-silk-slip',
    pdpSelectedColor: 'Blush',
    pdpSelectedSize: 'S',
    pdpSelectedImageIndex: 0,
    pdpQuantity: 1,
    cart: [...INITIAL_CART_ITEMS],
    wishlist: ['ethereal-silk-slip', 'ivory-trench', 'sheer-organza-blouse'],
    orders: [...INITIAL_ORDERS],
    address: { ...INITIAL_ADDRESS },
    dashboardTab: 'overview',
    shopFilterCategory: 'all',
    shopFilterColor: 'all',
    shopFilterSize: 'all',
    shopSortBy: 'featured',
    shopViewMode: 'grid',
    promoCode: '',
    discountRate: 0,
    isSearchOpen: false,
    searchQuery: '',
    trackingOrder: null,
    isEditingAddress: false,
    isSizeGuideOpen: false,
    checkoutStep: 1,
    checkoutShippingMethod: 'standard',
    checkoutForm: {
      email: 'eleanor.vance@example.com',
      firstName: 'Eleanor',
      lastName: 'Vance',
      address: '1284 Editorial Avenue',
      suite: 'Suite 3B',
      city: 'New York',
      state: 'NY',
      zip: '10012',
      country: 'United States',
      phone: '+1 (212) 555-0198',
      cardNumber: '•••• •••• •••• 4242',
      cardExp: '12/28',
      cardCvc: '•••'
    }
  };
}

export const state: AppState = getInitialState();

type Listener = () => void;
const listeners: Listener[] = [];

export function subscribe(listener: Listener) {
  listeners.push(listener);
  return () => {
    const idx = listeners.indexOf(listener);
    if (idx > -1) listeners.splice(idx, 1);
  };
}

export function notify() {
  saveState();
  listeners.forEach(l => l());
}

function saveState() {
  const toSave = {
    cart: state.cart,
    wishlist: state.wishlist,
    orders: state.orders,
    address: state.address,
    promoCode: state.promoCode,
    discountRate: state.discountRate
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
}

export function navigateTo(view: AppState['currentView'], productId?: string) {
  state.currentView = view;
  if (productId) {
    state.selectedProductId = productId;
    const prod = PRODUCTS.find(p => p.id === productId);
    if (prod) {
      state.pdpSelectedColor = prod.colors[0]?.name || 'Blush';
      state.pdpSelectedSize = prod.sizes[0] || 'S';
      state.pdpSelectedImageIndex = 0;
      state.pdpQuantity = 1;
    }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  notify();
}
