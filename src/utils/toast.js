import { create } from "zustand";

export const useToast = create(() => ({ message: null }));

let timer;
export function showToast(message) {
  clearTimeout(timer);
  useToast.setState({ message });
  timer = setTimeout(() => useToast.setState({ message: null }), 5000);
}
