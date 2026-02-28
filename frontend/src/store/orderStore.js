import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const orderStore = create((set, get) => ({
  orders: [],

  placeOrder: async (data) => {
    try {
      const res = await axiosInstance.post("/place-order", data);
      set({ orders: res.data });
      toast.success("Order placed successfully.");
    } catch (error) {
      toast.error("error while placing Order.");
    }
  },
  fetchOrders: async () => {
    try {
      const res = await axiosInstance.get("/fetch-orders");
      set({ orders: res.data });
      toast.success("Orders fetched succesfully.");
    } catch (error) {
      toast.error("failed to fetch Orders.");
    }
  },
}));
