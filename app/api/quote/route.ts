import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      service,
      details,
      size,
      timeline,
      budget,
      name,
      email,
      phone,
      postcode,
      message,
    } = body;

    if (!service || !name || !email || !phone || !postcode) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Log for now — integrate Resend / Nodemailer / EmailJS here:
    // await sendEmail({
    //   to: process.env.CONTACT_EMAIL || "hello@statelandservices.co.uk",
    //   subject: `New Quote Request from ${name} — ${service}`,
    //   body: JSON.stringify(body, null, 2),
    // });

    console.log("New quote request:", {
      service,
      details,
      size,
      timeline,
      budget,
      name,
      email,
      phone,
      postcode,
      message,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
