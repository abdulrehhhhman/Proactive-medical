import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import {
  REFERRALS_EMAIL,
  renderNotificationHtml,
  sendNotificationEmail,
} from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { partner_name, partner_email } = body;

    if (!partner_name || !partner_email) {
      return NextResponse.json(
        {
          success: false,
          error: "partner_name and partner_email are required",
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("referrals").insert(body);

    if (error) throw error;

    const emailResult = await sendNotificationEmail({
      to: REFERRALS_EMAIL,
      subject: `New Partner Referral — ${partner_name}`,
      html: renderNotificationHtml("New Partner Referral", [
        { label: "Your name", value: body.partner_name },
        { label: "Organization", value: body.organization },
        { label: "Phone", value: body.partner_phone },
        { label: "Email", value: body.partner_email },
        { label: "Client information", value: body.client_info },
        { label: "Message", value: body.message },
      ]),
    });

    if (!emailResult.success) {
      console.error(
        "referral notification email failed:",
        emailResult.error
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("referral insert failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
