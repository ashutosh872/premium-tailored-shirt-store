import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const INITIAL_PROFILES = [
  {
    id: 'prof-1',
    name: 'Boardroom Tailored',
    preferredFit: 'Tailored',
    collar: '15.5',
    chest: '40.5',
    waist: '34.5',
    shoulder: '18.0',
    sleeve: '25.0',
    createdAt: '2026-12-01'
  }
];

const INITIAL_APPOINTMENTS = [
  {
    id: 'BSC-APT-4821',
    type: 'Visit a Store',
    city: 'Mumbai',
    locationName: 'Kala Ghoda Flagship',
    address: '14 Rope Walk Lane, Fort, Mumbai 400001',
    date: new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10),
    slot: '03:00 PM',
    status: 'Confirmed'
  }
];

const INITIAL_ORDERS = [
  {
    id: 'BSC-ORD-9104',
    date: '2026-12-12',
    status: 'Pre-Cut',
    total: 3240,
    items: [
      {
        name: 'Giza Cotton Crisp White',
        price: 3240,
        style: { collar: 'Spread', cuff: 'French', placket: 'French', pocket: 'No Pocket' },
        monogram: { text: 'A.S', placement: 'Cuff', color: '#1E2A3A' },
        sizing: { mode: 'Saved Fit Profile', label: 'Boardroom Tailored (Collar 15.5", Chest 40.5")' }
      }
    ]
  },
  {
    id: 'BSC-ORD-8872',
    date: '2026-12-04',
    status: 'Trial-Fit Delivered',
    total: 6280,
    items: [
      {
        name: 'Sky Blue Royal Oxford',
        price: 2790,
        style: { collar: 'Button-Down', cuff: 'Single Button', placket: 'Standard', pocket: 'Classic V' },
        monogram: { text: '', placement: 'Cuff', color: '#111111' },
        sizing: { mode: 'Standard Size', label: 'M (40)' }
      },
      {
        name: 'Amalfi Ivory Pure Linen',
        price: 3490,
        style: { collar: 'Bandhgala', cuff: 'Convertible', placket: 'Concealed', pocket: 'No Pocket' },
        monogram: { text: 'A.S', placement: 'Pocket', color: '#A68A64' },
        sizing: { mode: 'Saved Fit Profile', label: 'Boardroom Tailored' }
      }
    ]
  }
];

export const useBespokeStore = create(
  persist(
    (set, get) => ({
      cart: [],
      fitProfiles: INITIAL_PROFILES,
      appointments: INITIAL_APPOINTMENTS,
      orders: INITIAL_ORDERS,
      bagOpen: false,

      setBagOpen: (open) => set({ bagOpen: open }),

      addToCart: (item) =>
        set((state) => ({
          cart: [...state.cart, { ...item, cartId: `cart-${Date.now()}` }],
          bagOpen: true
        })),

      removeFromCart: (cartId) =>
        set((state) => ({
          cart: state.cart.filter((i) => i.cartId !== cartId)
        })),

      saveFitProfile: (profile) => {
        const newProfile = {
          ...profile,
          id: `prof-${Date.now()}`,
          createdAt: new Date().toISOString().slice(0, 10)
        };
        set((state) => ({ fitProfiles: [newProfile, ...state.fitProfiles] }));
        return newProfile;
      },

      bookAppointment: (apt) => {
        const conflict = get().appointments.some(
          (a) =>
            a.status !== 'Cancelled' &&
            a.date === apt.date &&
            a.slot === apt.slot &&
            a.locationName === apt.locationName
        );
        if (conflict) return { error: 'This time slot is already booked. Please choose another slot.' };
        const id = `BSC-APT-${Math.floor(1000 + Math.random() * 9000)}`;
        const created = { ...apt, id, status: 'Confirmed' };
        set((state) => ({ appointments: [created, ...state.appointments] }));
        return { appointment: created };
      },

      placeOrder: (customer) => {
        const items = get().cart;
        const total = items.reduce((sum, i) => sum + i.price, 0);
        const order = {
          id: `BSC-ORD-${Math.floor(1000 + Math.random() * 9000)}`,
          date: new Date().toISOString().slice(0, 10),
          status: 'Pre-Cut',
          customer,
          total,
          items
        };
        set((state) => ({
          orders: [order, ...state.orders],
          cart: []
        }));
        return order;
      },

      cancelOrder: (orderId) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId && o.status === 'Pre-Cut' ? { ...o, status: 'Cancelled' } : o
          )
        })),

      approveTrialFit: (orderId) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, status: 'Approved — Final Stitching' } : o
          )
        })),

      requestAlteration: (orderId, notes) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, status: 'Alteration Requested', alterationNotes: notes } : o
          )
        }))
    }),
    { name: 'aurelia-bespoke-store-v2' }
  )
);
