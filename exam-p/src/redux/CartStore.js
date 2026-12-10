
import { configureStore } from "@reduxjs/toolkit";
import episodeSlice from "./slices/episodeslice";

const cartStore = configureStore({
    reducer: {
        episodeReducer: episodeSlice
    }
});

export default cartStore;