
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// API call
export const getAllEpisodes = createAsyncThunk(
    "episodes/getAllEpisodes",
    async () => {
        const result = await axios.get(
            "https://api.sampleapis.com/futurama/episodes"
        );

        return result.data.map(item => {
            const [season, episode] = item.number.split("-").map(Number);

            return {
                id: item.id,
                title: item.title,
                description: item.desc,
                season: season,
                episode: episode
            };
        });
    }
);

const episodeSlice = createSlice({
    name: "episodes",

    initialState: {
        loading: true,
        allEpisodes: [],
        dummyAllEpisodes: [],
        error: ""
    },

    reducers: {

        // Search episode
        searchEpisode: (state, action) => {
            state.allEpisodes = state.dummyAllEpisodes.filter(item =>
                item.title.toLowerCase().includes(action.payload.toLowerCase())
            );
        },

        // Add new episode
        addEpisode: (state, action) => {
            state.dummyAllEpisodes.unshift(action.payload);
            state.allEpisodes.unshift(action.payload);
        },

        // Delete episode
        deleteEpisode: (state, action) => {
            state.allEpisodes = state.allEpisodes.filter(
                item => item.id !== action.payload
            );

            state.dummyAllEpisodes = state.dummyAllEpisodes.filter(
                item => item.id !== action.payload
            );
        },

        // Update episode
        updateEpisode: (state, action) => {
            const index = state.dummyAllEpisodes.findIndex(
                item => item.id === action.payload.id
            );

            if (index !== -1) {
                state.dummyAllEpisodes[index] = action.payload;
            }

            const visibleIndex = state.allEpisodes.findIndex(
                item => item.id === action.payload.id
            );

            if (visibleIndex !== -1) {
                state.allEpisodes[visibleIndex] = action.payload;
            }
        }
    },

    extraReducers: (builder) => {

        builder.addCase(getAllEpisodes.pending, (state) => {
            state.loading = true;
            state.error = "";
        })

        builder.addCase(getAllEpisodes.fulfilled, (state, action) => {
            state.loading = false;
            state.allEpisodes = action.payload;
            state.dummyAllEpisodes = action.payload;
            state.error = "";
        })
        builder.addCase(getAllEpisodes.rejected, (state) => {
            state.loading = false;
            state.allEpisodes = [];
            state.dummyAllEpisodes = [];
            state.error = "API call failed";
        })
    }
})

export const {
    searchEpisode,
    addEpisode,
    deleteEpisode,
    updateEpisode
} = episodeSlice.actions;

export default episodeSlice.reducer;