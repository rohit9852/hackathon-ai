# OpenAI Integration Setup Guide

## 🚀 Quick Start

The PDF extraction system now uses **OpenAI GPT-4o-mini** for intelligent brand data extraction, providing structured output in the exact format you specified (like the Twitch example).

## 📋 Prerequisites

1. **OpenAI Account**: Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. **Node.js Dependencies**: Already installed (`openai` is in package.json)

## 🔧 Environment Setup

### 1. Create Environment Variables

Create a `.env.local` file in your project root:

```bash
# Required for OpenAI PDF extraction
OPENAI_API_KEY=sk-proj-your_openai_api_key_here

# MongoDB (if not already set)
MONGODB_URI=mongodb://localhost:27017/hackathon-marketing

# Next.js (if not already set)
NEXTAUTH_SECRET=your_nextauth_secret_here
NEXTAUTH_URL=http://localhost:3000
```

### 2. Get Your OpenAI API Key

1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in with your OpenAI account
3. Click "Create new secret key"
4. Copy the generated key (starts with `sk-proj-`)
5. Add it to your `.env.local` file

## 🎯 Expected Output Format

The OpenAI integration extracts brand data in this structured format:

```json
{
  "brandName": "Twitch",
  "brandColors": {
    "core": [
      { "name": "Twitch Purple", "hex": "#9146FF" },
      { "name": "Black Ops", "hex": "#000000" },
      { "name": "Ice", "hex": "#F0F0FF" }
    ],
    "secondary": [
      { "name": "Smoke", "hex": "#D2D2E6" },
      { "name": "Dragon", "hex": "#8205B4" },
      // ... more colors
    ]
  },
  "brandFonts": ["Roobert (Regular, Medium, Semibold, Bold, Light, Heavy)"],
  "brandTone": ["Mischievous", "Purposeful", "Iterative", "Revolutionary"],
  "voiceTonalScales": ["Casual", "Neutral", "Firm", "Reassuring", "Encouraging", "Celebratory"],
  "logos": {
    "types": ["Wordmark", "Extruded Wordmark", "Glitch"],
    "minHeight": "24px",
    "minWidth": "96px",
    "clearSpace": "Equal to the height of the 't' in Twitch",
    "usage": ["Never distort or alter proportions", "Use on contrasting backgrounds only"]
  },
  "website": "https://www.twitch.tv",
  "ctaPatterns": ["Join", "Watch", "Stream", "Celebrate", "Discover"],
  "sayDontSay": {
    "say": ["Join the community", "Support your favorite streamers"],
    "dontSay": ["Sign up for our platform", "Pay for premium features"]
  },
  "industry": "Gaming & Live Streaming",
  "targetAudience": ["Gamers aged 16-34", "Content creators and streamers"],
  "valuePropositions": ["Connect with your favorite streamers in real-time", "Build and grow your streaming community"],
  "brandPersonality": ["Mischievous", "Purposeful", "Iterative", "Revolutionary"]
}
```

## 🔄 Fallback System

The system includes a robust fallback mechanism:

1. **Primary**: OpenAI GPT-4o-mini extraction (most intelligent)
2. **Secondary**: pdf-parse library (reliable for standard PDFs)
3. **Tertiary**: Manual text extraction (works with any buffer)

## 🧪 Testing the Integration

Run the test to verify everything works:

```bash
node test-openai-integration.js
```

This will test:
- ✅ OpenAI extraction with sample brand content
- ✅ Fallback system when OpenAI is unavailable
- ✅ Data structure validation
- ✅ Expected output format compatibility

## 📁 File Structure

```
src/
├── lib/
│   ├── openaiPdfExtractor.js     # New: OpenAI extractor
│   ├── pdfExtractor.js           # Enhanced: Now uses OpenAI first
│   └── creativeService.js        # Updated: Uses new brand data format
├── app/api/
│   ├── brandbooks/route.js       # Updated: Handles OpenAI data structure
│   └── creatives/
│       ├── route.js              # Updated: Enhanced Creative model
│       └── generate/route.js     # Updated: Saves to database
└── models/                       # Database schemas
```

## 🎨 Key Features

### 1. **Intelligent Color Extraction**
- Extracts color names AND hex codes
- Categorizes as core/secondary colors
- Handles complex color palettes (like Twitch's 23+ colors)

### 2. **Logo Specifications**
- Extracts minimum dimensions (height/width)
- Captures clear space requirements
- Identifies logo variants and usage rules

### 3. **Brand Personality Analysis**
- Identifies tone traits and voice characteristics
- Extracts voice tonal scales
- Captures brand personality attributes

### 4. **Comprehensive Brand Data**
- Industry classification
- Target audience identification
- Value propositions extraction
- Say/Don't Say guidelines

## 🚨 Troubleshooting

### Common Issues:

1. **"OpenAI not initialized"**
   - Check if `OPENAI_API_KEY` is set in `.env.local`
   - Verify the API key is valid and starts with `sk-proj-`

2. **"Failed to process with OpenAI"**
   - API quota exceeded (check OpenAI usage dashboard)
   - Network connectivity issues
   - System will automatically fall back to traditional extraction

3. **"No text content found in PDF"**
   - PDF might be image-based (scanned document)
   - Try with a text-based PDF
   - System will attempt multiple extraction methods

## 🔐 Security Notes

- Never commit your `.env.local` file to version control
- Keep your OpenAI API key secure
- Monitor API usage in OpenAI dashboard
- Set up rate limiting for production use

## 📊 Performance & Cost

### Performance:
- **OpenAI GPT-4o-mini**: ~2-4 seconds (most accurate)
- **pdf-parse**: ~0.5-1 second (good accuracy)
- **Manual extraction**: ~0.1-0.3 seconds (basic accuracy)

### Cost (per PDF extraction):
- **GPT-4o-mini**: ~$0.001-0.005 (very affordable)
- **GPT-4**: ~$0.02-0.10 (more expensive, but more capable)
- **Fallback methods**: Free

## 🎯 Production Deployment

For production deployment:

1. Set environment variables in your hosting platform
2. Monitor OpenAI API usage and costs
3. Implement caching for frequently processed PDFs
4. Set up error monitoring and alerting
5. Consider implementing request queuing for high volume

## 📞 Support

If you encounter issues:

1. Check the console logs for detailed error messages
2. Run the test file to verify setup
3. Verify your OpenAI API key is working
4. Check that all dependencies are installed

The system is designed to be robust and will work even without OpenAI, but you'll get the best results with the AI integration enabled.

## ✨ What's Next?

With OpenAI integration, you now have:
- 🤖 **AI-powered brand extraction** from any PDF
- 🎨 **Structured color palettes** with names and codes
- 📏 **Logo specifications** including dimensions
- 💬 **Brand voice analysis** and personality traits
- 🔄 **Reliable fallback system** for maximum uptime
- 📊 **Enhanced creative generation** using extracted brand data

Upload a brand guideline PDF and watch the AI extract comprehensive brand data automatically!
