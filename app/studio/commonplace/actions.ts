"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClientForRequest, createServiceClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/supabase/config";

async function assertAuthor() {
  const supabase = await createClientForRequest();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || !isAdminEmail(user.email)) redirect("/login");
}

function sourceUrl(value: FormDataEntryValue | null) {
  const supplied = String(value || "").trim().slice(0, 1000);
  if (!supplied) return null;
  try {
    const url = new URL(supplied);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

function studioPath(id?: string, error?: string) {
  const query = new URLSearchParams();
  if (id) query.set("editing", id);
  if (error) query.set("error", error);
  const value = query.toString();
  return `/studio/commonplace${value ? `?${value}` : ""}`;
}

async function saveCommonplaceEntry(formData: FormData, intention: "draft" | "published") {
  await assertAuthor();
  const id = String(formData.get("id") || "");
  const source = String(formData.get("source") || "").trim().slice(0, 180);
  const content = String(formData.get("content") || "").trim().slice(0, 12000);
  const suppliedLink = String(formData.get("source_url") || "").trim();
  const link = sourceUrl(suppliedLink);
  if (!source || !content) redirect(studioPath(id || undefined, "required"));
  if (suppliedLink && !link) redirect(studioPath(id || undefined, "link"));
  const now = new Date().toISOString();
  const row = { source, source_url: link, content, status: intention, published_at: intention === "published" ? now : null, updated_at: now };
  const db = createServiceClient();
  const result = id
    ? await db.from("commonplace_entries").update(row).eq("id", id).select("id").single()
    : await db.from("commonplace_entries").insert(row).select("id").single();
  if (result.error || !result.data) redirect(studioPath(id || undefined, "save"));
  revalidatePath("/commonplace");
  revalidatePath("/sitemap.xml");
  redirect(`/studio/commonplace?editing=${result.data.id}&saved=${intention}`);
}

export async function saveCommonplaceDraft(formData: FormData) {
  return saveCommonplaceEntry(formData, "draft");
}

export async function publishCommonplaceEntry(formData: FormData) {
  return saveCommonplaceEntry(formData, "published");
}

export async function deleteCommonplaceEntry(formData: FormData) {
  await assertAuthor();
  const id = String(formData.get("id") || "");
  if (!id) redirect("/studio/commonplace");
  await createServiceClient().from("commonplace_entries").delete().eq("id", id);
  revalidatePath("/commonplace");
  revalidatePath("/sitemap.xml");
  redirect("/studio/commonplace?deleted=1");
}
