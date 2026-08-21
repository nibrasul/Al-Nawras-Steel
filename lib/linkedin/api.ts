import { prisma } from '@/lib/db';

export async function syncLinkedInOrganizationPosts() {
  const clientId = process.env.LINKEDIN_CLIENT_ID;
  const clientSecret = process.env.LINKEDIN_CLIENT_SECRET;
  const orgId = process.env.LINKEDIN_ORGANIZATION_ID;

  if (!clientId || !clientSecret || !orgId) {
    return {
      success: false,
      message: 'LinkedIn API credentials not set. Operating on CMS database highlights.',
      syncedCount: 0,
    };
  }

  try {
    // 1. Authenticate with LinkedIn API
    const tokenRes = await fetch('https://www.linkedin.com/oauth/v2/accessToken', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: clientId,
        client_secret: clientSecret,
      }),
    });

    if (!tokenRes.ok) {
      throw new Error(`Token request failed with status ${tokenRes.status}`);
    }

    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    // 2. Fetch organization posts
    const postsRes = await fetch(
      `https://api.linkedin.com/v2/shares?q=owners&owners=urn:li:organization:${orgId}&sharesPerOwner=10`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'X-Restli-Protocol-Version': '2.0.0',
        },
      }
    );

    if (!postsRes.ok) {
      throw new Error(`Posts request failed with status ${postsRes.status}`);
    }

    const postsData = await postsRes.json();
    const items = postsData.elements || [];

    let count = 0;
    for (const item of items) {
      const excerpt = item.text?.text || 'Al Nawras Steel ME Updates';
      const postUrl = `https://www.linkedin.com/feed/update/${item.id}`;

      await prisma.linkedInHighlight.upsert({
        where: { id: item.id },
        update: {
          postExcerpt: excerpt,
          publishedDate: new Date(item.created?.time || Date.now()),
        },
        create: {
          id: item.id,
          author: 'Al Nawras Steel ME',
          position: 'Official Company Update',
          postExcerpt: excerpt,
          publishedDate: new Date(item.created?.time || Date.now()),
          postUrl: postUrl,
          category: 'Company Announcement',
          featured: true,
          displayOrder: 0,
        },
      });
      count++;
    }

    return { success: true, message: `Successfully synced ${count} posts from LinkedIn API`, syncedCount: count };
  } catch (error: any) {
    console.error('[LinkedIn API Sync Error]:', error.message || error);
    // Never fail page load; fallback to existing database records
    return {
      success: false,
      message: `LinkedIn API sync error: ${error.message || 'Unavailable'}. Preserving existing database records.`,
      syncedCount: 0,
    };
  }
}
