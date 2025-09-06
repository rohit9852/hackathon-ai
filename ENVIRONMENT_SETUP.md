# Environment Setup

This application requires several API keys to function properly. Create a `.env.local` file in the root directory with the following variables:

## Required Environment Variables

```bash
# SendGrid Configuration (for email sending)
SENDGRID_API_KEY=your_sendgrid_api_key_here
SENDGRID_FROM_EMAIL=shubhg1g1@gmail.com

# Google GenAI Configuration (for Gemini image generation)
GOOGLE_GENAI_API_KEY=your_google_genai_api_key_here

# Optional: Set to 'eu' if using EU regional subuser for SendGrid
# SENDGRID_DATA_RESIDENCY=eu
```

## How to Get API Keys

### SendGrid API Key
1. Sign up at [SendGrid.com](https://sendgrid.com)
2. Go to Settings → API Keys
3. Create a new API key with "Full Access" permissions
4. Verify your sender email address in Settings → Sender Authentication

### Google GenAI API Key
1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Sign in with your Google account
3. Create a new API key
4. Enable the Imagen API for image generation

## Example .env.local file

```bash
SENDGRID_API_KEY=SG.abc123def456ghi789jkl012mno345pqr678stu901vwx234yz567
SENDGRID_FROM_EMAIL=shubhg1g1@gmail.com
GOOGLE_GENAI_API_KEY=AIzaSyAbc123def456ghi789jkl012mno345pqr678stu901vwx
```

## Features Enabled

With these API keys configured, you'll have access to:

- ✅ **Real Email Sending**: Professional emails via SendGrid
- ✅ **AI Image Generation**: Automatic image creation with Google Gemini
- ✅ **Batch Email Processing**: Multiple recipients per campaign
- ✅ **Email Tracking**: Click and open tracking
- ✅ **Professional Templates**: Branded HTML emails
- ✅ **Contextual Images**: AI-generated images based on program content

## Testing

You can test the functionality without API keys - the application will fall back to:
- Demo mode for email sending (simulated)
- Existing image library for posts

But for full functionality, both API keys are required.
