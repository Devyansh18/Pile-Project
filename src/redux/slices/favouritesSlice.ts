import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type FavouriteEvent = {
  id: string;
  title: string;
  date: string;
  location: string;
  price: string;
  tags: { label: string }[];
  image: any;
};

const initialState: FavouriteEvent[] = [];

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite: (state, action: PayloadAction<FavouriteEvent>) => {
      const index = state.findIndex(
        item => item.id === action.payload.id,
      );

      if (index >= 0) {
        state.splice(index, 1);
      } else {
        state.push(action.payload);
      }
    },
  },
});

export const { toggleFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;
