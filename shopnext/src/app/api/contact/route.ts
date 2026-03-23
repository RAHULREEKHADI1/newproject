import { NextRequest, NextResponse } from "next/server";

// Simple in-memory store for demo submissions
// In production, you'd send an email or save to a database
const submissions: Array<{
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}> = [];

// POST /api/contact — handle contact form submission
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, subject, message } = body;

  // Basic server-side validation
  if (!name || !email || !subject || !message) {
    return NextResponse.json(
      { error: "All fields are required" },
      { status: 400 }
    );
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    return NextResponse.json(
      { error: "Invalid email address" },
      { status: 400 }
    );
  }

  if (message.trim().length < 20) {
    return NextResponse.json(
      { error: "Message must be at least 20 characters" },
      { status: 400 }
    );
  }

  // Save the submission
  const submission = {
    id: submissions.length + 1,
    name,
    email,
    subject,
    message,
    receivedAt: new Date().toISOString(),
  };
  submissions.push(submission);

  // In a real app you would send an email here using nodemailer, Resend, etc.
  console.log("New contact form submission:", submission);

  return NextResponse.json(
    {
      success: true,
      message: "Your message has been received. We'll reply within 24 hours.",
    },
    { status: 201 }
  );
}

// GET /api/contact — return all submissions (admin only in a real app)
export async function GET() {
  return NextResponse.json({ submissions, total: submissions.length });
}
