import { configureStore, createSlice } from "@reduxjs/toolkit";

type ThemeMode = "light" | "dark";

function getInitialTheme(): ThemeMode {
  try {
    return typeof window !== "undefined" && window.localStorage.getItem("harghar-admin-theme") === "dark"
      ? "dark"
      : "light";
  } catch (error) {
    console.warn("Unable to read the saved admin theme preference.", error);
    return "light";
  }
}

const themeSlice = createSlice({
  name: "theme",
  initialState: { mode: getInitialTheme() },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === "light" ? "dark" : "light";
    },
  },
});

export const { toggleTheme } = themeSlice.actions;

export const store = configureStore({
  reducer: { theme: themeSlice.reducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;