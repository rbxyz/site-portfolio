import { getPostCoverData } from "@/server/blog";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ slug: string }> };

// GET - Capa do post enviada pelo painel (guardada como data URL no banco do
// blog). O link leva `?v=<updatedAt>`, então a resposta pode ficar em cache.
export async function GET(_request: Request, { params }: Ctx) {
  try {
    const { slug } = await params;
    const cover = await getPostCoverData(slug);
    if (!cover) return new Response("Not found", { status: 404 });

    return new Response(new Uint8Array(cover.data), {
      headers: {
        "Content-Type": cover.mimeType,
        "Cache-Control": "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("[blog] capa falhou:", error);
    return new Response("Erro ao carregar capa", { status: 500 });
  }
}
