import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const authStore = create((set, get) => ({
  authUser: null,

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/check-auth");
      set({ authUser: res.data });
      toast.success("Authentication successfull.");
    } catch (error) {
      toast.error("Authentication failed. log in again.");
      set({ authUser: null });
    }
  },

  signUp: async (data) => {
    try {
      const res = await axiosInstance.post("/signUp", data);
      set({ authUser: res.data });
      toast.success("registered successfully.");
    } catch (error) {
      toast.error("signUp failed. please try again");
      set({ authUser: null });
    }
  },

  signIn: async (data) => {
    try {
      const res = await axiosInstance.post("/signIn", data);
      set({ authUser: res.data });
      toast.success("Logged In successfully.");
    } catch (error) {
      set({ authUser: null });
      toast.error("Sign In failed. Please SignIn again.");
    }
  },

  signOut: async () => {
    try {
      await axiosInstance.get("/signOut");
      set({ authUser: null });
      toast.success("logged Out successfully.");
    } catch (error) {
      toast.error("error while logout.");
    }
  },

  updateProfile: async (data) => {
    try {
      const res = await axiosInstance.post("/profile", data);
      set({ authUser: res.data });
      toast.success("profile updated successfully.");
    } catch (error) {
      toast.error("error in profile updation.");
    }
  },
}));
