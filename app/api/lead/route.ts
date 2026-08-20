import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { processLeadQueue } from '@/lib/crm/queue';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      company,
      jobTitle,
      industry,
      service,
      product,
      message,
      source,
      utmSource,
      utmMedium,
      utmCampaign,
      honeypot, // Spam bot trap field
    } = body;

    // Honeypot check: If filled, silently drop spam submission
    if (honeypot && honeypot.trim() !== '') {
      return NextResponse.json({ success: true, message: 'Submission received' }, { status: 200 });
    }

    // Server-side validation
    if (!firstName || !lastName || !email || !phone || !message) {
      return NextResponse.json(
        { success: false, error: 'Please fill in all mandatory fields (First Name, Last Name, Email, Phone, Message).' },
        { status: 400 }
      );
    }

    // Simple email regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ success: false, error: 'Please provide a valid email address.' }, { status: 400 });
    }

    // Write lead payload to persistent database queue as PENDING
    const newLead = await prisma.lead.create({
      data: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        company: company ? company.trim() : null,
        jobTitle: jobTitle ? jobTitle.trim() : null,
        industry: industry ? industry.trim() : null,
        service: service ? service.trim() : null,
        product: product ? product.trim() : null,
        message: message.trim(),
        source: source || 'website_form',
        utmSource: utmSource || null,
        utmMedium: utmMedium || null,
        utmCampaign: utmCampaign || null,
        status: 'PENDING',
      },
    });

    // Trigger asynchronous CRM Queue processing worker
    processLeadQueue(newLead.id).catch((err) => {
      console.error('[Lead Queue] Async CRM dispatch error:', err);
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for contacting Al Nawras Steel ME. Your project enquiry has been safely received and our engineering team will respond shortly.',
        leadId: newLead.id,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('[API Lead Error]:', error);
    return NextResponse.json({ success: false, error: 'Internal server error processing lead request.' }, { status: 500 });
  }
}
