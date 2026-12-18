import { useSession } from "@clerk/nextjs";
import { createContext, useEffect } from "react";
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

  useEffect(() => {
    if (!session) return;

    const client = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    );
  }, [session]);

  return <Context.Provider value={{ supabase, isLoaded }}></Context.Provider>;
};

export default SupabaseProvider;
