import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const { error } = await supabase.auth.getSession();
  return <main>Supabase: {error ? "error" : "connected"}</main>;
}