import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { AnimeDetailsState } from '../types';
import { animeAPI } from '../services';

// Initial state
const initialState: AnimeDetailsState = {
  anime: null,
  loading: false,
  error: null,
};

// Async thunk for fetching anime details
export const fetchAnimeDetails = createAsyncThunk(
  'animeDetails/fetchAnimeDetails',
  async (animeId: number, { rejectWithValue }) => {
    try {
      const response = await animeAPI.getAnimeDetails(animeId);
      
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to fetch anime details'
      );
    }
  }
);

const animeDetailsSlice = createSlice({
  name: 'animeDetails',
  initialState,
  reducers: {
    clearAnimeDetails: (state) => {
      state.anime = null;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnimeDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnimeDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.anime = action.payload;
        state.error = null;
      })
      .addCase(fetchAnimeDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearAnimeDetails, clearError } = animeDetailsSlice.actions;
export default animeDetailsSlice.reducer;