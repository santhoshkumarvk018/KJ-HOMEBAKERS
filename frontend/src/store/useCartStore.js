import { create } from 'zustand';

const useCartStore = create((set) => ({
  items: [],
  addItem: (product) => set((state) => {
    const existing = state.items.find(item => item.product === product._id);
    if (existing) {
      return {
        items: state.items.map(item =>
          item.product === product._id ? { ...item, quantity: item.quantity + 1 } : item
        )
      };
    }
    return { items: [...state.items, { product: product._id, name: product.name, price: product.price, image: product.imageUrl, category: product.category, quantity: 1 }] };
  }),
  decrementItem: (productId) => set((state) => {
    const existing = state.items.find(item => item.product === productId);
    if (existing && existing.quantity > 1) {
      return {
        items: state.items.map(item =>
          item.product === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
      };
    }
    return {
      items: state.items.filter(item => item.product !== productId)
    };
  }),
  removeItem: (productId) => set((state) => ({
    items: state.items.filter(item => item.product !== productId)
  })),
  clearCart: () => set({ items: [] })
}));

export default useCartStore;
