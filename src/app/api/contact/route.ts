import { NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';

// Simple in-memory sliding window rate limiter for bot & spam defense
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  record.count += 1;
  return false;
}

// Clean up stale rate limit entries periodically
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now();
    for (const [ip, record] of rateLimitMap.entries()) {
      if (now > record.resetTime) {
        rateLimitMap.delete(ip);
      }
    }
  }, 5 * 60 * 1000);
}

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  company: z.string().trim().max(150).optional(),
  email: z.string().trim().email('Invalid email address').max(150),
  phone: z.string().trim().max(30).optional(),
  service: z.string().trim().max(100),
  budget: z.string().trim().max(100),
  timeline: z.string().trim().max(100).optional(),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(3000),
});

export async function POST(request: Request) {
  try {
    // 1. Rate Limiting Check
    const forwardedFor = request.headers.get('x-forwarded-for');
    const cfConnectingIp = request.headers.get('cf-connecting-ip');
    const clientIp = cfConnectingIp || (forwardedFor ? forwardedFor.split(',')[0].trim() : '127.0.0.1');

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Too many submissions from this connection. Please wait a few minutes or message us directly on WhatsApp (+91 76888 99205).',
        },
        { status: 429 }
      );
    }

    // 2. Body Validation
    const json = await request.json();
    const result = contactSchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          errors: result.error.flatten().fieldErrors,
          message: 'Invalid form input. Please verify your fields.',
        },
        { status: 400 }
      );
    }

    const { name, company, email, phone, service, budget, timeline, message } = result.data;
    const timestamp = new Date().toISOString();
    const followUpBy = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

    // 3. Log securely in production telemetry with initial CRM status
    console.log('[Inquiry Received]', {
      leadStatus: 'New',
      name,
      company: company || 'N/A',
      email,
      phone: phone || 'N/A',
      service,
      budget,
      timeline: timeline || 'Flexible',
      length: message.length,
      clientIp,
      timestamp,
      followUpBy,
    });

    // 4. Dispatch Email via Resend if configured
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      try {
        const resend = new Resend(resendApiKey);
        const recipientEmail = process.env.ADMIN_NOTIFICATION_EMAIL || 'abssnexus@gmail.com';
        const senderEmail = process.env.EMAIL_FROM || 'ABSS Nexus <notifications@abssnexus.in>';

        await resend.emails.send({
          from: senderEmail,
          to: recipientEmail,
          replyTo: email,
          subject: `⚡ New Project Inquiry: ${service} — ${name}`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #E2E8F0; border-radius: 12px; background: #ffffff;">
              <h2 style="color: #18181b; margin-top: 0;">⚡ New Client Project Inquiry</h2>
              <p style="color: #71717a; font-size: 14px;">Received on ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} (IST)</p>
              
              <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                <tr style="border-bottom: 1px solid #f4f4f5;">
                  <td style="padding: 10px 0; color: #71717a; font-weight: 600; width: 140px;">Client Name:</td>
                  <td style="padding: 10px 0; color: #18181b; font-weight: 700;">${name}</td>
                </tr>
                <tr style="border-bottom: 1px solid #f4f4f5;">
                  <td style="padding: 10px 0; color: #71717a; font-weight: 600;">Business / Company:</td>
                  <td style="padding: 10px 0; color: #18181b;">${company || 'Not provided'}</td>
                </tr>
                <tr style="border-bottom: 1px solid #f4f4f5;">
                  <td style="padding: 10px 0; color: #71717a; font-weight: 600;">Email:</td>
                  <td style="padding: 10px 0; color: #d97706;"><a href="mailto:${email}" style="color: #d97706;">${email}</a></td>
                </tr>
                <tr style="border-bottom: 1px solid #f4f4f5;">
                  <td style="padding: 10px 0; color: #71717a; font-weight: 600;">Phone / WhatsApp:</td>
                  <td style="padding: 10px 0; color: #18181b;">${phone || 'Not provided'}</td>
                </tr>
                <tr style="border-bottom: 1px solid #f4f4f5;">
                  <td style="padding: 10px 0; color: #71717a; font-weight: 600;">Required Service:</td>
                  <td style="padding: 10px 0; color: #18181b; font-weight: 600;">${service}</td>
                </tr>
                <tr style="border-bottom: 1px solid #f4f4f5;">
                  <td style="padding: 10px 0; color: #71717a; font-weight: 600;">Estimated Budget:</td>
                  <td style="padding: 10px 0; color: #10B981; font-weight: 700;">${budget}</td>
                </tr>
                <tr style="border-bottom: 1px solid #f4f4f5;">
                  <td style="padding: 10px 0; color: #71717a; font-weight: 600;">Expected Timeline:</td>
                  <td style="padding: 10px 0; color: #18181b;">${timeline || 'Flexible'}</td>
                </tr>
                <tr style="border-bottom: 1px solid #f4f4f5;">
                  <td style="padding: 10px 0; color: #71717a; font-weight: 600;">Lead Status:</td>
                  <td style="padding: 10px 0; color: #d97706; font-weight: 700;">New (Follow-up within 24h)</td>
                </tr>
              </table>

              <div style="background: #fafafa; border-left: 4px solid #d97706; padding: 16px; border-radius: 6px; margin: 20px 0;">
                <strong style="color: #18181b; display: block; margin-bottom: 6px;">Project Scope / Goals:</strong>
                <p style="color: #3f3f46; margin: 0; line-height: 1.6; white-space: pre-wrap;">${message}</p>
              </div>

              <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #E2E8F0; font-size: 12px; color: #a1a1aa; text-align: center;">
                ABSS Nexus Technologies &bull; Jaipur, Rajasthan, India &bull; Direct: +91 76888 99205
              </div>
            </div>
          `,
        });

        // Customer confirmation email
        await resend.emails.send({
          from: senderEmail,
          to: email,
          replyTo: recipientEmail,
          subject: `We received your inquiry — ABSS Nexus Technologies`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #E2E8F0; border-radius: 12px; background: #ffffff;">
              <h2 style="color: #18181b; margin-top: 0;">Thanks for reaching out, ${name}!</h2>
              <p style="color: #3f3f46; line-height: 1.6;">
                We have received your project inquiry for <strong>${service}</strong> (${budget}). Our founder Shubham Kumar will review your requirements and respond within 24 hours.
              </p>
              <p style="color: #71717a; font-size: 14px;">
                For urgent inquiries, message us directly on WhatsApp: <strong>+91 76888 99205</strong>.
              </p>
              <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #E2E8F0; font-size: 12px; color: #a1a1aa;">
                ABSS Nexus Technologies &bull; Jaipur, Rajasthan, India &bull; https://abssnexus.in
              </div>
            </div>
          `,
        });
      } catch (emailErr) {
        console.warn('[Resend Email Warning] Failed to dispatch email notification:', emailErr);
        // We do not fail the request if external email transport fails, as the lead is already logged safely
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Your inquiry has been successfully received. We will contact you within 24 hours.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[Contact API Error]', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Server error processing request. Please contact us directly on WhatsApp.',
      },
      { status: 500 }
    );
  }
}
