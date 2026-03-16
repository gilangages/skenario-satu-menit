import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic'; // Prevent aggressive static caching

export async function GET() {
  try {
    const res = await fetch(
      "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json",
      { cache: "no-store" } // Always fetch fresh data
    );

    if (!res.ok) {
      throw new Error(`BMKG API responded with status ${res.status}`);
    }

    const data = await res.json();

    return NextResponse.json(
      { data: data.Infogempa.gempa, success: true },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("=== BMKG API ERROR ===", error);
    return NextResponse.json(
      {
        message: "Failed to fetch earthquake data",
        error_detail: error.message,
        success: false,
      },
      { status: 500 }
    );
  }
}
