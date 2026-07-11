import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { createClientForRequest, createServiceClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/supabase/config";

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) return NextResponse.json({ error: "Invalid article." }, { status: 400 });
  const auth = await createClientForRequest();
  const { data: { user } } = await auth.auth.getUser();
  if (!user || !isAdminEmail(user.email)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { error } = await createServiceClient().from("articles").delete().eq("id", id);
  if (error) return NextResponse.json({ error: "Could not delete article." }, { status: 500 });
  revalidatePath("/"); revalidatePath("/articles");
  return NextResponse.json({ ok: true });
}
