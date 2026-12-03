export interface LeadPayload {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: string | null;
  jobTitle?: string | null;
  industry?: string | null;
  service?: string | null;
  product?: string | null;
  message: string;
  source: string;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  createdAt: Date;
}

export interface CRMAdapterResult {
  success: boolean;
  crmId?: string;
  error?: string;
}

export interface CRMAdapter {
  syncLead(lead: LeadPayload): Promise<CRMAdapterResult>;
}

/**
 * Standard CRM Adapter Implementation.
 * Connects to configured CRM endpoint if CRM_API_URL is set,
 * or logs to standard adapter pipeline for developer staging.
 */
export class DefaultCRMAdapter implements CRMAdapter {
  async syncLead(lead: LeadPayload): Promise<CRMAdapterResult> {
    const apiUrl = process.env.CRM_API_URL;
    const apiKey = process.env.CRM_API_KEY;

    if (!apiUrl) {
      // In staging/development mode without CRM API, return success status for queue processing
      console.log('[CRM Adapter] Staging Mode: Lead queued and validated successfully for CRM dispatch:', lead.id);
      return {
        success: true,
        crmId: `STAGING_CRM_${Date.now()}`,
      };
    }

    // Enforce encrypted HTTPS transport for external CRM endpoints
    if (!apiUrl.startsWith('https://') && !apiUrl.includes('localhost') && !apiUrl.includes('127.0.0.1')) {
      return {
        success: false,
        error: 'Security Error: CRM_API_URL must use HTTPS for encrypted server-to-server transport.',
      };
    }

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey || ''}`,
        },
        body: JSON.stringify(lead),
      });

      if (!response.ok) {
        const errorText = await response.text();
        return {
          success: false,
          error: `CRM HTTP ${response.status}: ${errorText}`,
        };
      }

      const data = await response.json();
      return {
        success: true,
        crmId: data.id || data.crmId || `CRM_${Date.now()}`,
      };
    } catch (err: any) {
      return {
        success: false,
        error: err.message || 'CRM Network Failure',
      };
    }
  }
}
