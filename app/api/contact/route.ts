import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { name, email, phone, service, message, type, source } = body;

    if (type === "contact_form" && (!name || !email || !message)) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Log for now — integrate Resend / Nodemailer / EmailJS here:
    // await sendEmail({
    //   to: process.env.CONTACT_EMAIL || "hello@statelandservices.co.uk",
    //   subject: type === "quick_lead" ? `New Lead: ${email}` : `Contact Form: ${name}`,
    //   body: JSON.stringify(body, null, 2),
    // });

    console.log("Contact form submission:", {
      type: type || "contact_form",
      source: source || "contact_page",
      name,
      email,
      phone,
      service,
      message,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
