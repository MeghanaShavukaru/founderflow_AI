import { create } from "zustand";

const saved = JSON.parse(localStorage.getItem("avs-auth") || "null");

export const useAuthStore = create((set) => ({
  token: saved?.token || "",
  user: saved?.user || null,
  setAuth: (payload) => {
    localStorage.setItem("avs-auth", JSON.stringify(payload));
    set(payload);
  },
  logout: () => {
    localStorage.removeItem("avs-auth");
    set({ token: "", user: null });
  }
}));
