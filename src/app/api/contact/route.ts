import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import {
  ADMISSIONS_EMAIL,
  renderNotificationHtml,
  sendNotificationEmail,
} from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        {
          success: false,
          error: "name, email, and message are required",
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("contact_messages").insert(body);

    if (error) throw error;

    const emailResult = await sendNotificationEmail({
      to: ADMISSIONS_EMAIL,
      subject: `New Contact Message — ${name}`,
      html: renderNotificationHtml("New Contact Message", [
        { label: "Name", value: body.name },
        { label: "Email", value: body.email },
        { label: "Subject", value: body.subject },
        { label: "Message", value: body.message },
      ]),
    });

    if (!emailResult.success) {
      console.error("contact notification email failed:", emailResult.error);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("contact insert failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
