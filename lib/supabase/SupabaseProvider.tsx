"use client";

import { useSession } from "@clerk/nextjs";
import { createContext, useContext, useMemo } from "react";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

type SupabaseContext = {
  supabase: SupabaseClient | null;
  isLoaded: boolean;
};

const Context = createContext<SupabaseContext>({
  supabase: null,
  isLoaded: false,
});

const SupabaseProvider = ({ children }: { children: React.ReactNode }) => {
  const { session } = useSession();
  const supabase = useMemo(() => {
    if (!session) return null;

    return createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        accessToken: () => session.getToken(),
      },
    );
  }, [session]);
  const isLoaded = Boolean(supabase);

  return (
    <Context.Provider value={{ supabase, isLoaded }}>
      {/* {isLoaded ? <div>Loading ...</div> : children} */}
      {children}
    </Context.Provider>
  );
};

export default SupabaseProvider;

export const useSupabase = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error("useSupabase must be used within a SupabaseProvider");
  }

  return context;
};
