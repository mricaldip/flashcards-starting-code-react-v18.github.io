import { createSlice } from '@reduxjs/toolkit';

export const quizzesSlice = createSlice({
  name: 'quizzes',
  initialState: {
    quizzes: {}
  },
  reducers: {
    addQuiz: (state, action) => {
      const { id, name, topicId, cardIds } = action.payload;
      state.quizzes[id] = {
        id: id,
        name: name,
        topicId: topicId,
        cardIds: cardIds
      };
    }
  }
});

// Selector
export const selectQuizzes = (state) => state.quizzes.quizzes;

// Action creators and reducer export
export const { addQuiz } = quizzesSlice.actions;
export default quizzesSlice.reducer;