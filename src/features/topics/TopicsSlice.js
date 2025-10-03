// src/features/topics/topicsSlice.js

import { createSlice } from '@reduxjs/toolkit';
import { addQuiz } from '../quizzes/quizzesSlice'; // Import the addQuiz action

export const topicsSlice = createSlice({
  name: 'topics',
  initialState: {
    topics: {}
  },
  reducers: {
    addTopic: (state, action) => {
      const { id, name, icon } = action.payload;
      state.topics[id] = {
        id: id,
        name: name,
        icon: icon,
        quizIds: []
      };
    }
  },
  // Add extraReducers to handle actions from other slices
  extraReducers: (builder) => {
    builder
      .addCase(addQuiz, (state, action) => {
        const { topicId, id } = action.payload;
        // Check if the topic exists before pushing the quiz ID
        if (state.topics[topicId]) {
            state.topics[topicId].quizIds.push(id);
        }
      });
  }
});

// Selector
export const selectTopics = (state) => state.topics.topics;

// Action creators and reducer export
export const { addTopic } = topicsSlice.actions;
export default topicsSlice.reducer;