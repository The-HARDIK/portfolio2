import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { name, email, message } = await req.json();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!name || !email || !message) {
  return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
}
if (!emailRegex.test(email)) {
  return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
}

    const data = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: 'hardikag2007@gmail.com',
      subject: `New message from ${name} — Portfolio`,
      html: `
        <div style="font-family: monospace; padding: 2rem;">
          <h2 style="color: #A855F7;">New Portfolio Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong> ${message}</p>
        </div>
      `,
    });

    console.log('EMAIL SENT:', data);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('ERROR:', error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}