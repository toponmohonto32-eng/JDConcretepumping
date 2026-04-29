import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      fullName,
      phone,
      email,
      location,
      service,
      projectType,
      volume,
      date,
      details,
    } = body;

    // Basic validation
    if (!fullName || !phone || !email || !location || !service || !projectType) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // In production, you would save this to a database and/or send an email
    // For now, we'll log it and return success
    console.log("Quote request received:", {
      fullName,
      phone,
      email,
      location,
      service,
      projectType,
      volume: volume || "Not specified",
      date: date || "Not specified",
      details: details || "None",
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      { success: true, message: "Quote request received" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
