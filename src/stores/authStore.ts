import { create } from "zustand";
import supabase from "@/lib/supabase";
import type { Session } from "@supabase/supabase-js";

type AuthState = {
  session: Session | null;
  isLoading: boolean;
};

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  isLoading: true,
}));

supabase.auth.onAuthStateChange((_event, session) => {
  useAuthStore.setState({ session, isLoading: false });
});
