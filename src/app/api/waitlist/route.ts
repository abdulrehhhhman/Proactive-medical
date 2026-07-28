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
    const { full_name, phone, email } = body;

    if (!full_name || !phone || !email) {
      return NextResponse.json(
        {
          success: false,
          error: "full_name, phone, and email are required",
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("waitlist").insert(body);

    if (error) throw error;

    const emailResult = await sendNotificationEmail({
      to: ADMISSIONS_EMAIL,
      subject: `New Waitlist Signup — ${full_name}`,
      html: renderNotificationHtml("New Waitlist Signup", [
        { label: "Full name", value: body.full_name },
        { label: "Phone", value: body.phone },
        { label: "Email", value: body.email },
        { label: "Notes", value: body.notes },
      ]),
    });

    if (!emailResult.success) {
      console.error(
        "waitlist notification email failed:",
        emailResult.error
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("waitlist insert failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
