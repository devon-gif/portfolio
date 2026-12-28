import { z } from "zod";
import { sendEmail } from "@/lib/sending";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { SALE_INBOX, findSalePackage, isSaleLive } from "@/lib/flash-sale";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const requestSchema = z.object({
  name: z.string().trim().min(1, "Please add your name.").max(160),
  business: z.string().trim().min(1, "Please add your business name.").max(200),
  email: z.string().trim().max(254).email("Please enter a valid email address."),
  website: z.string().trim().max(400).default(""),
  package: z.string().refine((id) => Boolean(findSalePackage(id)), "Please choose a package."),
  description: z.string().trim().min(10, "Please describe the project in a sentence or two.").max(5000),
  assets: z.string().trim().max(2000).default(""),
  date: z.string().trim().regex(/^(\d{4}-\d{2}-\d{2})?$/, "Please choose a valid date.").default(""),
  // Hidden from people. Bots that fill every field give themselves away.
  hp_check: z.string().max(500).default(""),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "That request could not be read." }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return Response.json(
      { ok: false, field: String(issue?.path[0] ?? ""), error: issue?.message ?? "Please check the form." },
      { status: 400 },
    );
  }
  const data = parsed.data;
  if (data.hp_check) return Response.json({ ok: true });

  const limit = checkRateLimit(`flash-sale:${getClientIp(req)}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return Response.json(
      { ok: false, error: `Too many requests. Please try again shortly or email ${SALE_INBOX}.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const chosen = findSalePackage(data.package)!;
  const text = [
    "New Year sale request from /flash-sale",
    isSaleLive() ? "Received while the sale was live." : "NOTE: received after the sale ended.",
    "",
    `Package: ${chosen.name} ($${chosen.price})`,
    `Name: ${data.name}`,
    `Business: ${data.business}`,
    `Email: ${data.email}`,
    `Existing website: ${data.website || "Not provided"}`,
    `Requested completion date: ${data.date || "Not provided"}`,
    "",
    "Project description:",
    data.description,
    "",
    "Brand assets or links:",
    data.assets || "Not provided",
    "",
    "Nothing has been charged. Confirm scope and availability before sending a payment link.",
  ].join("\n");

  try {
    await sendEmail({
      to: SALE_INBOX,
      subject: `New Year sale: ${chosen.name} for ${data.business}`,
      text,
      replyTo: data.email,
    });
  } catch {
    return Response.json(
      { ok: false, delivery: false, error: "Your request did not send." },
      { status: 502 },
    );
  }
  return Response.json({ ok: true });
}
