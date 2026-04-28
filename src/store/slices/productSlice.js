import { createSlice } from '@reduxjs/toolkit'

const productSlice = createSlice({
  name: 'products',
  initialState: { list: [], total: 0, loading: false },
  reducers: {
    setProducts: (state, action) => {
      state.list = action.payload.content || []
      state.total = action.payload.totalElements || 0
    },
    setLoading: (state, action) => { state.loading = action.payload },
  },
})

export const { setProducts, setLoading } = productSlice.actions
export default productSlice.reducer
