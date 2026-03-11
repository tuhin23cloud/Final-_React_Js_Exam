import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Item = {
  id: string;
  name: string;
  price: number;
  qty: number;
};

type CartState = {
  items: Item[];
  discount: number;
  lastAction: Item | null;
};

const initialState: CartState = {
  items: [],
  discount: 0,
  lastAction: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Omit<Item, "qty">>) {
      const item = state.items.find(i => i.id === action.payload.id);

      if (item) {
        item.qty += 1;
        state.lastAction = { ...item, qty: 1 };
      } else {
        const newItem = { ...action.payload, qty: 1 };
        state.items.push(newItem);
        state.lastAction = newItem;
      }
    },

    removeItem(state, action: PayloadAction<string>) {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        state.lastAction = { ...item };
        state.items = state.items.filter(i => i.id !== action.payload);
      }
    },

    undo(state) {
      if (!state.lastAction) return;

      const existing = state.items.find(
        i => i.id === state.lastAction!.id
      );

      if (existing) {
        existing.qty += state.lastAction.qty;
      } else {
        state.items.push(state.lastAction);
      }

      state.lastAction = null;
    },

    applyDiscount(state, action: PayloadAction<number>) {
      state.discount = action.payload;
    },
  },
});

export const { addItem, removeItem, undo, applyDiscount } =
  cartSlice.actions;

export default cartSlice.reducer;