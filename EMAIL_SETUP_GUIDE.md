# Email Subscription Setup Guide

This guide will help you connect your newsletter landing page to an email service provider.

---

## Quick Start

The subscription form is currently functional but needs to be connected to your email service provider. Choose one of the options below:

---

## Option 1: Mailchimp (Recommended for beginners)

### Step 1: Get Your Mailchimp Credentials

1. Log into [Mailchimp](https://mailchimp.com)
2. Create a new Audience (or use existing one)
3. Go to **Audience → Settings → Audience name and defaults**
4. Note your **Audience ID** (also called List ID)
5. Go to **Account → Extras → API keys**
6. Create a new API key
7. Note your **Data Center** (e.g., us1, us2, etc. - found in your Mailchimp URL)

### Step 2: Create API Endpoint

Create a file at `/api/subscribe.ts` (if using Next.js) or equivalent:

```typescript
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email } = req.body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({ message: 'Invalid email' });
  }

  const MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY;
  const MAILCHIMP_LIST_ID = process.env.MAILCHIMP_LIST_ID;
  const MAILCHIMP_DC = process.env.MAILCHIMP_DC;

  try {
    const response = await fetch(
      `https://${MAILCHIMP_DC}.api.mailchimp.com/3.0/lists/${MAILCHIMP_LIST_ID}/members`,
      {
        method: 'POST',
        headers: {
          Authorization: `Basic ${Buffer.from(`anystring:${MAILCHIMP_API_KEY}`).toString('base64')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email_address: email,
          status: 'subscribed',
          tags: ['clara-insights', 'website-signup'],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      if (data.title === 'Member Exists') {
        return res.status(400).json({ message: 'This email is already subscribed!' });
      }
      throw new Error(data.detail || 'Subscription failed');
    }

    return res.status(200).json({ message: 'Successfully subscribed!' });
  } catch (error) {
    console.error('Mailchimp error:', error);
    return res.status(500).json({ message: 'Failed to subscribe. Please try again.' });
  }
}
```

### Step 3: Set Environment Variables

Add to your `.env.local` file:

```bash
MAILCHIMP_API_KEY=your_api_key_here
MAILCHIMP_LIST_ID=your_list_id_here
MAILCHIMP_DC=us1  # or your data center
```

### Step 4: Test

1. Run your development server
2. Try subscribing with a test email
3. Check your Mailchimp audience to confirm the subscriber was added

---

## Option 2: ConvertKit (Great for creators)

### Step 1: Get ConvertKit Credentials

1. Log into [ConvertKit](https://convertkit.com)
2. Go to **Settings → Advanced → API keys**
3. Note your **API Secret**
4. Create a Form and note the **Form ID**

### Step 2: Create API Endpoint

```typescript
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email } = req.body;
  const CONVERTKIT_API_SECRET = process.env.CONVERTKIT_API_SECRET;
  const CONVERTKIT_FORM_ID = process.env.CONVERTKIT_FORM_ID;

  try {
    const response = await fetch(
      `https://api.convertkit.com/v3/forms/${CONVERTKIT_FORM_ID}/subscribe`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          api_secret: CONVERTKIT_API_SECRET,
          email: email,
          tags: [5678901], // Optional: add tag IDs
        }),
      }
    );

    const data = await response.json();

    if (response.ok) {
      return res.status(200).json({ message: 'Successfully subscribed!' });
    } else {
      throw new Error('Subscription failed');
    }
  } catch (error) {
    return res.status(500).json({ message: 'Failed to subscribe. Please try again.' });
  }
}
```

### Step 3: Environment Variables

```bash
CONVERTKIT_API_SECRET=your_api_secret
CONVERTKIT_FORM_ID=your_form_id
```

---

## Option 3: Supabase (Free & Open Source)

### Step 1: Set Up Supabase

1. Create account at [Supabase](https://supabase.com)
2. Create a new project
3. Run this SQL in the SQL editor:

```sql
-- Create subscribers table
CREATE TABLE subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true
);

-- Create index for email lookups
CREATE INDEX idx_subscribers_email ON subscribers(email);

-- Enable Row Level Security
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts
CREATE POLICY "Allow public inserts" ON subscribers
  FOR INSERT
  WITH CHECK (true);
```

### Step 2: Create API Endpoint

```typescript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email } = req.body;

  try {
    const { data, error } = await supabase
      .from('subscribers')
      .insert([{ email }])
      .select();

    if (error) {
      if (error.code === '23505') { // Duplicate email
        return res.status(400).json({ message: 'This email is already subscribed!' });
      }
      throw error;
    }

    return res.status(200).json({ message: 'Successfully subscribed!' });
  } catch (error) {
    console.error('Supabase error:', error);
    return res.status(500).json({ message: 'Failed to subscribe. Please try again.' });
  }
}
```

### Step 3: Environment Variables

```bash
SUPABASE_URL=your_project_url
SUPABASE_ANON_KEY=your_anon_key
```

---

## Option 4: EmailOctopus (Budget-friendly)

### Step 1: Get Credentials

1. Sign up at [EmailOctopus](https://emailoctopus.com)
2. Create a new List
3. Go to **Settings → API**
4. Create API key

### Step 2: Create Endpoint

```typescript
export default async function handler(req, res) {
  const { email } = req.body;
  const API_KEY = process.env.EMAILOCTOPUS_API_KEY;
  const LIST_ID = process.env.EMAILOCTOPUS_LIST_ID;

  try {
    const response = await fetch(
      `https://emailoctopus.com/api/1.6/lists/${LIST_ID}/contacts`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          api_key: API_KEY,
          email_address: email,
          status: 'SUBSCRIBED',
        }),
      }
    );

    if (response.ok) {
      return res.status(200).json({ message: 'Successfully subscribed!' });
    } else {
      throw new Error('Subscription failed');
    }
  } catch (error) {
    return res.status(500).json({ message: 'Failed to subscribe.' });
  }
}
```

---

## Option 5: Custom Database + SendGrid

Perfect if you want full control:

### Step 1: Store in Database (PostgreSQL example)

```sql
CREATE TABLE newsletter_subscribers (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_confirmed BOOLEAN DEFAULT false,
  confirmation_token VARCHAR(255)
);
```

### Step 2: Send Confirmation Email

```typescript
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export default async function handler(req, res) {
  const { email } = req.body;

  // 1. Generate confirmation token
  const token = crypto.randomBytes(32).toString('hex');

  // 2. Store in database
  // await db.query('INSERT INTO newsletter_subscribers...')

  // 3. Send confirmation email
  const msg = {
    to: email,
    from: 'hello@clara-insights.com',
    subject: 'Confirm your CLARA Insights subscription',
    html: `
      <h1>Welcome to CLARA Insights!</h1>
      <p>Click below to confirm your subscription:</p>
      <a href="https://clara-insights.com/confirm?token=${token}">Confirm Subscription</a>
    `,
  };

  await sgMail.send(msg);

  return res.status(200).json({ message: 'Check your email to confirm!' });
}
```

---

## Testing Your Setup

### 1. Local Testing

```bash
# Start your dev server
npm run dev

# Try subscribing with a test email
# Check your email provider dashboard
```

### 2. Test Cases

- ✅ Valid email subscribes successfully
- ✅ Invalid email shows error
- ✅ Duplicate email shows appropriate message
- ✅ Loading state shows during submission
- ✅ Success message appears after subscription

### 3. Production Testing

Before launching:
- [ ] Test with 5-10 real emails
- [ ] Verify emails appear in your provider
- [ ] Check confirmation emails (if applicable)
- [ ] Test unsubscribe flow
- [ ] Verify GDPR compliance

---

## Recommended: Double Opt-In

For better deliverability and compliance:

1. User submits email
2. System sends confirmation email
3. User clicks confirmation link
4. Status changes to "confirmed"
5. Start sending newsletters

This is now required in many jurisdictions and improves email deliverability.

---

## Email Provider Comparison

| Provider | Free Tier | Best For | Difficulty |
|----------|-----------|----------|------------|
| Mailchimp | 500 contacts | Beginners | Easy |
| ConvertKit | 300 subscribers | Creators | Easy |
| EmailOctopus | 2,500 subscribers | Budget | Easy |
| Supabase | Unlimited | Developers | Medium |
| Custom + SendGrid | 100 emails/day | Full control | Hard |

---

## Next Steps

1. Choose your email provider
2. Follow the setup guide above
3. Create your API endpoint
4. Set environment variables
5. Test thoroughly
6. Deploy to production

---

## Troubleshooting

### "Failed to subscribe" error
- Check API credentials
- Verify environment variables are loaded
- Check API endpoint URL
- Look at server logs

### Duplicate subscriber error
- This is normal - handle gracefully
- Show friendly message: "You're already subscribed!"

### CORS errors
- Add CORS headers to API endpoint
- Check your serverless function configuration

---

## Need Help?

- Check provider documentation
- Review `services/emailService.ts` for examples
- Test with curl/Postman first
- Enable verbose logging

---

*Last Updated: November 24, 2025*
