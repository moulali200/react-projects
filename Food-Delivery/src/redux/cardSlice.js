import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: []
}

const cardSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload)
    },
    removeItem: (state, action) => {
        const id = action.payload
        state.items = state.items.filter(item => item.id !== id)
      }
  }
})

export const { addItem, removeItem } = cardSlice.actions
export default cardSlice.reducer
