import { connection } from "next/server";
import { pingDatabase } from "@/lib/notes";

/**
 * Günlük Vercel cron hedefi: ücretsiz Supabase projesinin duraklatılmasını önler.
 * `cacheComponents` etkinken `dynamic` segment ayarı desteklenmediği için
 * istek anında çalışma `connection()` ile sağlanır.
 */
export async function GET(request: Request): Promise<Response> {
  await connection();

  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    await pingDatabase();
    return new Response(null, { status: 204 });
  } catch {
    return new Response("Database check failed", { status: 500 });
  }
}
