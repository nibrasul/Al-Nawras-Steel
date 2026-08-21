import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { eventName, conversionId, eventId, userEmail, userPhone, customData, timestamp } = body;

    const capiToken = process.env.LINKEDIN_CONVERSIONS_API_TOKEN;

    if (capiToken) {
      // Dispatch to official LinkedIn Conversions API endpoint
      const liRes = await fetch('https://api.linkedin.com/rest/conversionEvents', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${capiToken}`,
          'Content-Type': 'application/json',
          'X-Restli-Protocol-Version': '2.0.0',
          'LinkedIn-Version': '202401',
        },
        body: JSON.stringify({
          conversion: `urn:lla:llaConversion:${conversionId || 'default'}`,
          conversionHappenedAt: new Date(timestamp || Date.now()).getTime(),
          eventId: eventId,
          user: {
            userIds: [],
            userInfo: {
              email: userEmail || undefined,
              phone: userPhone || undefined,
            },
          },
        }),
      });

      if (!liRes.ok) {
        console.warn('[LinkedIn CAPI] API returned status:', liRes.status);
      }
    }

    return NextResponse.json({ success: true, eventId });
  } catch (error) {
    console.error('[LinkedIn CAPI Error]:', error);
    // Never fail or throw error to visitor
    return NextResponse.json({ success: false, message: 'Conversion logged server-side' }, { status: 200 });
  }
}
