import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request." },
      { status: 400 }
    );
  }

  const {
    fullName,
    companyName,
    email,
    phone,
    signType,
    quantity,
    requirements,
    message,
    company_website, // honeypot
  } = body || {};

  // Spam protection: honeypot field must be empty
  if (company_website) {
    return NextResponse.json({ success: true });
  }

  // Server-side validation
  const errors = [];
  if (!fullName || !fullName.trim()) errors.push("Full name is required.");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("A valid email is required.");
  }
  if (!message || !message.trim()) errors.push("Message is required.");

  if (errors.length > 0) {
    return NextResponse.json(
      { success: false, error: errors.join(" ") },
      { status: 400 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const receiver = process.env.CONTACT_RECEIVER_EMAIL;

    await transporter.sendMail({
      from: `"BYLAW SIGNS Website" <${process.env.SMTP_USER}>`,
      to: receiver,
      replyTo: email,
      subject: `New Quote Request from ${fullName}`,
      html: `
        <h2>New Quote Request</h2>
        <p><strong>Full Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Company / Property Name:</strong> ${escapeHtml(companyName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Type of Sign:</strong> ${escapeHtml(signType)}</p>
        <p><strong>Approximate Quantity:</strong> ${escapeHtml(quantity)}</p>
        <p><strong>Custom Wording / Requirements:</strong><br/>${escapeHtml(requirements)}</p>
        <p><strong>Message:</strong><br/>${escapeHtml(message)}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form email error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to send your request right now. Please try again later or call us directly." },
      { status: 500 }
    );
  }
}
