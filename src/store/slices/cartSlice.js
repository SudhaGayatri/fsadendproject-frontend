import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], count: 0 },
  reducers: {
    setCart: (state, action) => {
      state.items = action.payload
      state.count = action.payload.reduce((sum, item) => sum + item.quantity, 0)
    },
    clearCartState: (state) => {
      state.items = []
      state.count = 0
    },
  },
})

export const { setCart, clearCartState } = cartSlice.actions
export default cartSlice.reducer
