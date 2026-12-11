import { NextResponse } from "next/server";

export function GET() {
  return new NextResponse(
    "410 Gone — This blog article has been permanently removed.",
    {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex",
      },
    }
  );
}
