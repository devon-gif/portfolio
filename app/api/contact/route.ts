import { z } from "zod";
import { sendEmail } from "@/lib/sending";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const contactSchema = z.object({
  firstName: z.string().trim().min(1, "Name is required.").max(160),
  lastName: z.string().trim().max(160).default(""),
  company: z.string().trim().max(320).default(""),
  hospitality: z.boolean().default(false),
  email: z.string().trim().email("Enter a valid email address."),
  message: z.string().trim().min(10, "Please add a short message."),
}).refine(data => data.hospitality || Boolean(data.company && data.lastName), {
  message: "Please add a last name and company or project.",
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Please complete the form." },
      { status: 400 }
    );
  }

  const { firstName, lastName, company, email, message } = parsed.data;
  const topic = parsed.data.hospitality ? "Property inquiry" : "Project inquiry";
  const sender = (company || firstName).replace(/[\r\n]+/g, " ");
  const subject = `Archer Design contact form: ${topic} from ${sender}`;
  const text = [
    `New contact form submission from the Archer Design website.`,
    "",
    `Name: ${firstName} ${lastName}`.trim(),
    `Company: ${company || "Not provided"}`,
    `Email: ${email}`,
    "",
    "Message:",
    message,
  ].join("\n");

  try {
    await sendEmail({
      to: "hello@archerdesign.shop",
      subject,
      text,
      replyTo: email,
    });
  } catch {
    return Response.json(
      { ok: false, error: "Your message could not be delivered. Please try again or email hello@archerdesign.shop." },
      { status: 500 }
    );
  }

  return Response.json({ ok: true });
}
