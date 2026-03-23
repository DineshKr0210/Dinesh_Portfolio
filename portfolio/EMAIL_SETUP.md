# Email Setup Guide for Contact Form

Your contact form is now ready to send emails! Follow these steps to enable email functionality:

## Step 1: Sign Up for EmailJS

1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com)
2. Click "Sign Up for Free"
3. Create an account with your email and password
4. Verify your email

## Step 2: Create an Email Service

1. After login, go to **Email Services** section
2. Click **Add New Service**
3. Choose **Gmail** (or your preferred email provider)
4. Connect your email account (dineshkumar981215@gmail.com)
5. Copy the **Service ID** (looks like: `service_xxxxxxxx`)

## Step 3: Create an Email Template

1. Go to **Email Templates** section
2. Click **Create New Template**
3. Fill in these details:

**Template Variables:**
```
{{from_name}}      - Visitor's name
{{from_email}}     - Visitor's email
{{message}}        - Visitor's message
{{to_email}}       - Your email (dineshkumar981215@gmail.com)
```

**Sample Template Content:**
```
Subject: New Portfolio Message from {{from_name}}

From: {{from_name}}
Email: {{from_email}}

Message:
{{message}}
```

4. Copy the **Template ID** (looks like: `template_xxxxxxxx`)

## Step 4: Get Your Public Key

1. Go to **Account** → **API Keys**
2. Copy your **Public Key** (looks like: `xxxxxxxxxxxxxxxxxxxxxxxx`)

## Step 5: Update Your Code

Replace these values in `src/app/components/contact/contact.component.ts`:

```typescript
// Line 25: Replace YOUR_PUBLIC_KEY_HERE
emailjs.init('YOUR_PUBLIC_KEY_HERE');

// Line 45: Replace SERVICE_ID_HERE and TEMPLATE_ID_HERE
emailjs.send('SERVICE_ID_HERE', 'TEMPLATE_ID_HERE', templateParams)
```

**Example:**
```typescript
emailjs.init('abc123xyz456abc123xyz456');  // Your public key
emailjs.send('service_abc123xyz', 'template_abc123xyz', templateParams)
```

## Step 6: Test the Form

1. Run `ng serve` in your terminal
2. Navigate to the Contact section
3. Fill in the form and click "Send Message"
4. Check your email (dineshkumar981215@gmail.com)

## Troubleshooting

**Issue: "Email not sent"**
- Verify your Service ID, Template ID, and Public Key are correct
- Make sure your email service is verified in EmailJS
- Check browser console for detailed error messages

**Issue: "CORS Error"**
- Make sure you're using the correct Public Key
- Clear browser cache and try again

**Free Tier Limits:**
- 200 emails per month
- Upgrade anytime for more

---

If you need help, check the [EmailJS Documentation](https://www.emailjs.com/docs/)
