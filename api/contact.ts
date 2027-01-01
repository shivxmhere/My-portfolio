export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";

  if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ delivered: false, error: "Please provide a valid name, email, and message." });
  }

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "shivamsinghhere@outlook.com";

  if (!resendKey) {
    return res.status(200).json({
      delivered: false,
      fallback: "mailto",
      message: "Direct server email is not configured. Please use your email app or copy the address directly.",
    });
  }

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendKey}`,
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!r.ok) {
      return res.status(502).json({ delivered: false, error: "Email service rejected the request." });
    }

    return res.status(200).json({ delivered: true });
  } catch {
    return res.status(502).json({ delivered: false, error: "Unable to reach email service." });
  }
}
