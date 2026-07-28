import { Resend } from "resend";

// TODO: swap to real addresses at launch.
export const ADMISSIONS_EMAIL = "heyabdulrehman2023@gmail.com"; // will become admissions@proactiverecoveryliving.com
export const REFERRALS_EMAIL = "heyabdulrehman2023@gmail.com"; // will become referrals@proactiverecoveryliving.com
export const FROM_EMAIL = "onboarding@resend.dev"; // Resend test sender; will become notifications@proactiverecoveryliving.com

let client: Resend | null = null;

function getResendClient(): Resend {
  if (client) return client;

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error(
      "Missing Resend environment variable: RESEND_API_KEY must be set in .env.local"
    );
  }

  client = new Resend(apiKey);
  return client;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatFieldValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return String(value);
}

export function renderNotificationHtml(
  title: string,
  fields: Array<{ label: string; value: unknown }>
): string {
  const rows = fields
    .map(
      ({ label, value }) => `
        <tr>
          <td style="padding:8px 12px;font-weight:600;color:#0F4C4C;border-bottom:1px solid #E9F1E4;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;color:#2B3A3A;border-bottom:1px solid #E9F1E4;">${escapeHtml(formatFieldValue(value))}</td>
        </tr>`
    )
    .join("");

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;">
      <h2 style="color:#0F4C4C;margin-bottom:16px;">${escapeHtml(title)}</h2>
      <table style="width:100%;border-collapse:collapse;">
        ${rows}
      </table>
    </div>
  `;
}

interface SendNotificationEmailParams {
  to: string;
  subject: string;
  html: string;
}

export async function sendNotificationEmail({
  to,
  subject,
  html,
}: SendNotificationEmailParams): Promise<{ success: boolean; error?: string }> {
  try {
    const resend = getResendClient();
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject,
      html,
    });

    if (error) throw error;

    return { success: true };
  } catch (error) {
    console.error("sendNotificationEmail failed:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
