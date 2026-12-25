import { connection } from "next/server";
import { cache } from "react";
import { isSupabaseConfigured } from "./supabase/config";
import { createPublicClient } from "./supabase/server";

export type CommonplaceEntry = {
  id: string;
  source: string;
  source_url: string | null;
  content: string;
  status: "draft" | "published";
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export const getPublishedCommonplaceEntries = cache(async () => {
  if (!isSupabaseConfigured()) return [] as CommonplaceEntry[];
  await connection();
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("commonplace_entries")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });
  return (data ?? []) as CommonplaceEntry[];
});
