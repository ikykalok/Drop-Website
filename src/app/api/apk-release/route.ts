import { NextRequest, NextResponse } from "next/server";
import { fetchLatestApkRelease } from "@/lib/github-releases";

export const revalidate = 300;

export async function GET(request: NextRequest) {
  const forceRefresh = request.nextUrl.searchParams.get("refresh") === "1";
  const payload = await fetchLatestApkRelease({ forceRefresh });

  const cacheHeader =
    payload.status === "unavailable" || forceRefresh
      ? "public, s-maxage=60, stale-while-revalidate=300"
      : "public, s-maxage=300, stale-while-revalidate=600";

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": cacheHeader,
    },
  });
}
