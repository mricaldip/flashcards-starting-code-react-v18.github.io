import { createSlice } from '@reduxjs/toolkit';

export const cardsSlice = createSlice({
  name: 'cards',
  initialState: {
    cards: {}
  },
  reducers: {
    addCard: (state, action) => {
      const { id, front, back } = action.payload;
      state.cards[id] = {
        id: id,
        front: front,
        back: back
      };
    }
  }
});

// Selector: returns a function that selects a card by ID
export const selectCardById = (id) => (state) => state.cards.cards[id];

// Action creators and reducer export
export const { addCard } = cardsSlice.actions;
export default cardsSlice.reducer;