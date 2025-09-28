import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SKUItem } from './response/wardrobe_response';

interface WardrobeState {
  skuList: SKUItem[];
  loading: boolean;
  error: string | null;
}

const initialState: WardrobeState = {
  skuList: [],
  loading: false,
  error: null,
};

const wardrobeSlice = createSlice({
  name: 'wardrobe',
  initialState,
  reducers: {
    fetchSKUsRequest(state) {
      state.loading = true;
      state.error = null;
    },
    fetchSKUsSuccess(state, action: PayloadAction<SKUItem[]>) {
      state.loading = false;
      state.skuList = action.payload;
    },
    fetchSKUsFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchSKUsRequest, fetchSKUsSuccess, fetchSKUsFailure } =
  wardrobeSlice.actions;

export default wardrobeSlice.reducer;
