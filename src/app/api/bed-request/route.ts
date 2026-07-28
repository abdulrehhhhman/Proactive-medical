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
    const { error } = await supabase.from("bed_requests").insert(body);

    if (error) throw error;

    const emailResult = await sendNotificationEmail({
      to: ADMISSIONS_EMAIL,
      subject: `New Bed Request — ${full_name}`,
      html: renderNotificationHtml("New Bed Request", [
        { label: "Full name", value: body.full_name },
        { label: "Phone", value: body.phone },
        { label: "Email", value: body.email },
        { label: "Gender", value: body.gender },
        { label: "Current city", value: body.current_city },
        { label: "Currently in treatment", value: body.in_treatment },
        { label: "Expected move-in date", value: body.move_in_date },
        { label: "Insurance", value: body.insurance },
        { label: "Referral source", value: body.referral_source },
        { label: "Comments", value: body.comments },
      ]),
    });

    if (!emailResult.success) {
      console.error(
        "bed-request notification email failed:",
        emailResult.error
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("bed-request insert failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
