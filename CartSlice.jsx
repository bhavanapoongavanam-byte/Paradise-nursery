import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalQuantity: 0,
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    // Add a plant to the cart
    addToCart: (state, action) => {
      const plant = action.payload;

      const existingItem = state.items.find(
        (item) => item.id === plant.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
        existingItem.totalPrice =
          existingItem.quantity * existingItem.price;
      } else {
        state.items.push({
          id: plant.id,
          name: plant.name,
          price: plant.price,
          image: plant.image,
          quantity: 1,
          totalPrice: plant.price,
        });
      }

      state.totalQuantity += 1;
      state.totalAmount += plant.price;
    },

    // Increase plant quantity
    increaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        item.quantity += 1;
        item.totalPrice = item.quantity * item.price;

        state.totalQuantity += 1;
        state.totalAmount += item.price;
      }
    },

    // Decrease plant quantity
    decreaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        item.quantity -= 1;
        state.totalQuantity -= 1;
        state.totalAmount -= item.price;

        if (item.quantity <= 0) {
          state.items = state.items.filter(
            (cartItem) => cartItem.id !== action.payload
          );
        } else {
          item.totalPrice = item.quantity * item.price;
        }
      }
    },

    // Remove a plant completely
    removeFromCart: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        state.totalQuantity -= item.quantity;
        state.totalAmount -= item.totalPrice;

        state.items = state.items.filter(
          (cartItem) => cartItem.id !== action.payload
        );
      }
    },

    // Clear the complete shopping cart
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
