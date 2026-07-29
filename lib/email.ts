import { Resend } from "resend";

const recipient = "learnwithhom@gmail.com";

type Submission = { name: string; email: string; phone: string; service: string; message: string; country?: string; preferredDate?: string; preferredTime?: string };

export async function sendSubmissionEmail(kind: "Contact" | "Consultation booking", data: Submission) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("Email service is not configured");
  const resend = new Resend(apiKey);
  const details = [
    ["Name", data.name], ["Email", data.email], ["Phone", data.phone], ["Service", data.service],
    ["Country", data.country], ["Preferred date", data.preferredDate], ["Preferred time", data.preferredTime],
  ].filter(([, value]) => value).map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value!)}</p>`).join("");
  const result = await resend.emails.send({
    from: process.env.EMAIL_FROM ?? "Hom Nath Sharma Website <onboarding@resend.dev>",
    to: recipient,
    replyTo: data.email,
    subject: `${kind}: ${data.name}`,
    html: `<h1>New ${kind.toLowerCase()}</h1>${details}<p><strong>Message:</strong></p><p>${escapeHtml(data.message).replace(/\n/g, "<br />")}</p>`,
  });
  if (result.error) throw new Error(result.error.message);
}

function escapeHtml(value: string) { return value.replace(/[&<>'"]/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", "'":"&#39;", '"':"&quot;" })[char] ?? char); }
