import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialize Resend with the API key from your environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

// --- 1. Corrected Email Template Function ---
// The entire HTML structure is wrapped in backticks (`) to create a valid string.
function generateEmailHTML({ name, email, phone, service, inquiry }: {
  name: string;
  email: string;
  phone: string;
  service: string;
  inquiry: string;
}) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px;">
      <h1 style="color: #053149; border-bottom: 2px solid #85d5de; padding-bottom: 10px;">
        New Inquiry for Spotfree Maintenance
      </h1>
      <p style="font-size: 16px; color: #333;">
        You have received a new message from your website's contact form.
      </p>
      
      <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="color: #053149; margin-top: 0;">Contact Details:</h2>
        <ul style="list-style: none; padding: 0;">
          <li style="margin-bottom: 10px;"><strong>Name:</strong> ${name}</li>
          <li style="margin-bottom: 10px;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></li>
          <li style="margin-bottom: 10px;"><strong>Phone:</strong> ${phone}</li>
          <li style="margin-bottom: 10px;"><strong>Service of Interest:</strong> ${service}</li>
        </ul>
      </div>
      
      <div>
        <h2 style="color: #053149; margin-top: 0;">Message:</h2>
        <p style="font-size: 16px; line-height: 1.5; color: #333; white-space: pre-wrap; background-color: #fff; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">${inquiry}</p>
      </div>
      
      <div style="margin-top: 20px; padding: 15px; background-color: #e8f5e8; border-radius: 8px; text-align: center;">
        <p style="margin: 0; font-size: 14px; color: #333;">
          You can reply directly to this email to respond to ${name}.
        </p>
      </div>
    </div>
  `;
}

// --- 2. Server-Side Validation Function ---
// This is a good security practice to ensure data is correct before sending.
function validateContactData(data: any) {
  const { name, email, phone, service, inquiry } = data;
  if (!name || typeof name !== 'string' || name.trim().length < 2) return { isValid: false, error: 'Name is required and must be at least 2 characters.' };
  if (!email || typeof email !== 'string' || !email.includes('@')) return { isValid: false, error: 'A valid email is required.' };
  if (!phone || typeof phone !== 'string' || phone.trim().length < 5) return { isValid: false, error: 'A phone number is required.' };
  if (!service || typeof service !== 'string') return { isValid: false, error: 'Service selection is required.' };
  if (!inquiry || typeof inquiry !== 'string' || inquiry.trim().length < 10) return { isValid: false, error: 'Inquiry must be at least 10 characters long.' };
  return { isValid: true, error: null };
}

export async function POST(request: Request) {
  try {
    const clientEmail = process.env.CLIENT_EMAIL;

    if (!clientEmail) {
      console.error("CLIENT_EMAIL environment variable is not set.");
      return NextResponse.json(
        { error: 'Server is not configured correctly. Please contact support.' }, 
        { status: 500 }
      );
    }

    const requestData = await request.json();
    const validation = validateContactData(requestData);
    
    if (!validation.isValid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { name, email, phone, service, inquiry } = requestData;

    const { data, error } = await resend.emails.send({
      from: 'Critter Maintenance Inquiry <onboarding@resend.dev>',
      to: [clientEmail],
      subject: `New ${service} Inquiry from ${name}`,
      html: generateEmailHTML({ name, email, phone, service, inquiry })
    });
    if (error) {
      console.error("Resend Error:", error);
      return NextResponse.json({ error: 'Unable to send your message at this time.' }, { status: 500 });
    }

    console.log(`Email sent successfully with ID: ${data?.id}`);
    return NextResponse.json({ message: 'Message sent successfully!' }, { status: 200 });

  } catch (error) {
    console.error("Contact Form API Error:", error);
    return NextResponse.json({ error: 'An unexpected error occurred.' }, { status: 500 });
  }
}

