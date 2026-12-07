import { NextResponse } from "next/server";
import { getDynamicContent } from "@/lib/contentStore";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getDynamicContent();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch content" },
      { status: 500 }
    );
  }
}
