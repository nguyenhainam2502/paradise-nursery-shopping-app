import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [], // Array of cart items
    totalQuantity: 0,
};

const CartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addItem: (state, action) => {
            const newItem = action.payload;
            const existingItem = state.items.find(item => item.id === newItem.id);

            if (!existingItem) {
                state.items.push({
                    id: newItem.id,
                    name: newItem.name,
                    price: newItem.price,
                    image: newItem.image,
                    quantity: 1,
                    totalPrice: newItem.price,
                });
                state.totalQuantity++;
            } else {
                existingItem.quantity++;
                existingItem.totalPrice += newItem.price;
                state.totalQuantity++;
            }
        },

        removeItem: (state, action) => {
            const id = action.payload;
            const existingItem = state.items.find(item => item.id === id);

            if (existingItem) {
                state.totalQuantity--;
                if (existingItem.quantity === 1) {
                    state.items = state.items.filter(item => item.id !== id);
                } else {
                    existingItem.quantity--;
                    existingItem.totalPrice -= existingItem.price;
                }
            }
        },

        deleteItem: (state, action) => {
            const id = action.payload;
            const existingItem = state.items.find(item => item.id === id);

            if (existingItem) {
                state.totalQuantity -= existingItem.quantity;
                state.items = state.items.filter(item => item.id !== id);
            }
        },

        updateQuantity: (state, action) => {
            const { id, type } = action.payload;
            const existingItem = state.items.find(item => item.id === id);

            if (existingItem) {
                if (type === 'increase') {
                    existingItem.quantity++;
                    existingItem.totalPrice += existingItem.price;
                    state.totalQuantity++;
                } else if (type === 'decrease' && existingItem.quantity > 1) {
                    existingItem.quantity--;
                    existingItem.totalPrice -= existingItem.price;
                    state.totalQuantity--;
                }
            }
        },
    },
});

export const { addItem, removeItem, deleteItem, updateQuantity } = CartSlice.actions;
export default CartSlice.reducer;
