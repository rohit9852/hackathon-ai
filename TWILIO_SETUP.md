# Twilio WhatsApp Integration Setup

This guide will help you set up Twilio WhatsApp integration for sending images via WhatsApp.

## Prerequisites

1. **Twilio Account**: Sign up at [twilio.com](https://www.twilio.com)
2. **WhatsApp Business Account**: You'll need a verified WhatsApp Business account
3. **Twilio WhatsApp Sandbox**: For testing (free) or Production (paid)

## Setup Steps

### 1. Get Twilio Credentials

1. Go to [Twilio Console](https://console.twilio.com/)
2. Find your **Account SID** and **Auth Token** on the dashboard
3. Copy these values

### 2. Set Up WhatsApp

#### Option A: WhatsApp Sandbox (Free for Testing)
1. Go to [Twilio Console > Messaging > Try it out > Send a WhatsApp message](https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn)
2. Follow the instructions to join the sandbox
3. Note the sandbox WhatsApp number (usually starts with +1 415...)

#### Option B: Production WhatsApp (Paid)
1. Go to [Twilio Console > Messaging > Senders > WhatsApp](https://console.twilio.com/us1/develop/sms/senders/whatsapp)
2. Add your WhatsApp Business number
3. Complete the verification process

### 3. Environment Variables

Create a `.env.local` file in your project root with:

```bash
# Twilio Configuration
TWILIO_ACCOUNT_SID=your_account_sid_here
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_WHATSAPP_NUMBER=+1234567890

# Other configurations
GOOGLE_AI_API_KEY=your_google_ai_key_here
MONGODB_URI=mongodb://localhost:27017/marketing-tool
NODE_ENV=development
```

### 4. Test the Integration

1. Start your development server: `npm run dev`
2. Generate an image in the dashboard
3. Click the WhatsApp share button
4. Enter a phone number (include country code)
5. Send the message

## Development Mode

If you don't have Twilio credentials set up, the app will run in **mock mode**:
- No actual WhatsApp messages are sent
- Console logs show what would be sent
- Perfect for development and testing

## Production Deployment

For production:

1. Set up a production Twilio account
2. Configure your WhatsApp Business number
3. Set environment variables in your hosting platform
4. Test with real phone numbers

## Troubleshooting

### Common Issues

1. **Invalid Phone Number Format**
   - Ensure phone numbers include country code
   - Format: `+91 9876543210` or `+1 5551234567`

2. **WhatsApp Number Not Verified**
   - Check if your WhatsApp number is verified in Twilio
   - For sandbox, ensure you've joined the sandbox

3. **Message Failed to Send**
   - Check Twilio logs in the console
   - Verify your account has sufficient credits
   - Ensure the recipient has WhatsApp

### Error Codes

- `21211`: Invalid phone number format
- `21610`: WhatsApp number not verified
- `63007`: WhatsApp message failed to send

## Cost Information

- **Sandbox**: Free for testing (limited messages)
- **Production**: Pay per message sent
- Check [Twilio Pricing](https://www.twilio.com/pricing) for current rates

## Security Notes

- Never commit your `.env.local` file to version control
- Use environment variables in production
- Rotate your auth tokens regularly
- Monitor your Twilio usage and costs

## Support

- [Twilio WhatsApp Documentation](https://www.twilio.com/docs/whatsapp)
- [Twilio Support](https://support.twilio.com/)
- [WhatsApp Business API Documentation](https://developers.facebook.com/docs/whatsapp)
