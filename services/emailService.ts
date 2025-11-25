/**
 * Email Subscription Service
 *
 * This service handles newsletter subscriptions. You can integrate it with:
 * - Mailchimp
 * - ConvertKit
 * - SendGrid
 * - EmailOctopus
 * - Or any custom backend
 */

export interface SubscribeResponse {
  success: boolean;
  message?: string;
  error?: string;
}

/**
 * Subscribe a user to the newsletter
 *
 * INTEGRATION OPTIONS:
 *
 * 1. Mailchimp:
 *    - API endpoint: https://YOUR_DC.api.mailchimp.com/3.0/lists/YOUR_LIST_ID/members
 *    - Method: POST
 *    - Headers: { Authorization: `Bearer ${API_KEY}` }
 *    - Body: { email_address: email, status: 'subscribed' }
 *
 * 2. ConvertKit:
 *    - API endpoint: https://api.convertkit.com/v3/forms/YOUR_FORM_ID/subscribe
 *    - Method: POST
 *    - Body: { api_key: YOUR_API_KEY, email: email }
 *
 * 3. Custom Backend:
 *    - Create your own API endpoint
 *    - Store in database (PostgreSQL, MongoDB, etc.)
 *    - Send confirmation emails
 */
export const subscribeToNewsletter = async (email: string): Promise<SubscribeResponse> => {
  try {
    // OPTION 1: Use a serverless function or backend API
    const response = await fetch('/api/subscribe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Subscription failed');
    }

    const data = await response.json();
    return {
      success: true,
      message: data.message || 'Successfully subscribed!',
    };
  } catch (error) {
    console.error('Subscription error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to subscribe. Please try again.',
    };
  }
};

/**
 * EXAMPLE SERVERLESS FUNCTION (for /api/subscribe):
 *
 * // pages/api/subscribe.ts (Next.js example)
 * export default async function handler(req, res) {
 *   if (req.method !== 'POST') {
 *     return res.status(405).json({ message: 'Method not allowed' });
 *   }
 *
 *   const { email } = req.body;
 *
 *   // Validate email
 *   if (!email || !email.includes('@')) {
 *     return res.status(400).json({ message: 'Invalid email' });
 *   }
 *
 *   // Mailchimp example
 *   const MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY;
 *   const MAILCHIMP_LIST_ID = process.env.MAILCHIMP_LIST_ID;
 *   const MAILCHIMP_DC = process.env.MAILCHIMP_DC; // e.g., 'us1'
 *
 *   const response = await fetch(
 *     `https://${MAILCHIMP_DC}.api.mailchimp.com/3.0/lists/${MAILCHIMP_LIST_ID}/members`,
 *     {
 *       method: 'POST',
 *       headers: {
 *         Authorization: `Bearer ${MAILCHIMP_API_KEY}`,
 *         'Content-Type': 'application/json',
 *       },
 *       body: JSON.stringify({
 *         email_address: email,
 *         status: 'subscribed',
 *         tags: ['clara-insights'],
 *       }),
 *     }
 *   );
 *
 *   if (!response.ok) {
 *     const error = await response.json();
 *     return res.status(400).json({ message: error.detail || 'Subscription failed' });
 *   }
 *
 *   return res.status(200).json({ message: 'Successfully subscribed!' });
 * }
 */

/**
 * ALTERNATIVE: Direct client-side integration (less secure, exposes API keys)
 * Only use this for services that support public forms
 */
export const subscribeViaPublicForm = async (
  email: string,
  formId: string
): Promise<SubscribeResponse> => {
  try {
    // ConvertKit public form example
    const response = await fetch(`https://api.convertkit.com/v3/forms/${formId}/subscribe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        // Don't include API key here - use public form endpoint
      }),
    });

    if (!response.ok) {
      throw new Error('Subscription failed');
    }

    return {
      success: true,
      message: 'Successfully subscribed!',
    };
  } catch (error) {
    return {
      success: false,
      error: 'Failed to subscribe. Please try again.',
    };
  }
};
