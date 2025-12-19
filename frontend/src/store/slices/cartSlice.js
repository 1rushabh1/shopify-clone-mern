import { createSlice } from '@reduxjs/toolkit';
const initial = { items: [] };
const cartSlice = createSlice({
  name: 'cart',
  initialState: initial,
  reducers: {
    addItem(state, action) {
      const it = action.payload;
      const exists = state.items.find(x=>x.product===it.product);
      if(exists) exists.qty += it.qty; else state.items.push(it);
    },
    updateQty(state, action) {
      const { product, qty } = action.payload;
      const it = state.items.find(x=>x.product===product);
      if(it) it.qty = qty;
    },
    removeItem(state, action){
      state.items = state.items.filter(x=>x.product !== action.payload);
    },
    clear(state){ state.items = []; }
  }
});
export const { addItem, updateQty, removeItem, clear } = cartSlice.actions;
export default cartSlice.reducer;
