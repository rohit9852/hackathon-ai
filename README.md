# Marketing Automation Platform

A comprehensive marketing automation platform that extracts brand information from PDFs and creates targeted campaigns across multiple channels.

## 🎯 Overview

This platform implements the complete blueprint for marketing automation, featuring:

- **PDF Brand Extraction**: Automatically extract colors, fonts, tone, and guidelines from brandbooks
- **Audience Segmentation**: Create targeted audiences based on demographics and behavior
- **AI Creative Generation**: Generate on-brand creatives for multiple channels
- **Multi-Channel Campaigns**: Execute campaigns across Email, WhatsApp, Facebook, and Google
- **Brand Guardrails**: Ensure all content complies with brand guidelines
- **Analytics & Optimization**: Track performance and optimize campaigns

## 🏗️ Architecture

### Step 1: PDF Brand Extraction ✅
- Upload PDF brandbooks
- Extract text, colors, fonts, tone, logo rules, CTA patterns
- Human-in-the-loop confirmation screen
- Store in structured database

### Step 2: Audience Management ✅
- Create rule-based audience segments
- Look-alike modeling with privacy compliance
- Contact upload with consent management
- GDPR/DPDP/CCPA compliance

### Step 3: AI Creative Generation ✅
- Copy generation using brand tone and guidelines
- Layout optimization for different channels
- Visual specifications with brand colors and fonts
- Brand guardrail validation

### Step 4: Multi-Channel Execution (In Progress)
- Email campaigns via SendGrid/SES
- WhatsApp campaigns via BSP APIs
- Facebook/Instagram ads via Meta API
- Google Ads via Google Ads API

### Step 5: Analytics & Optimization (In Progress)
- Performance tracking across channels
- A/B testing and optimization
- ROI and attribution analysis

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB
- Environment variables configured

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd hackthon-marketing-main

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your MongoDB URI

# Run the development server
npm run dev
```

### Environment Variables

```env
MONGODB_URI=your_mongodb_connection_string
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## 📊 Database Schema

### Brand Profiles
```javascript
{
  brandId: "upgrad",
  name: "upGrad",
  primaryColors: ["#EE2C3C", "#333333", "#FFFFFF"],
  secondaryColors: ["#b20710", "#be2330", "#000000"],
  fontPrimary: "Montserrat",
  toneOfVoice: ["Sincere", "Confident", "Intelligent", "Inspired"],
  sayDontSay: [
    { say: "Do more than just Excel.", dontSay: "Still stuck on excel sheets?" }
  ],
  domains: ["upgrad.com"]
}
```

### Audiences
```javascript
{
  brandId: "upgrad",
  name: "Working Professionals 24-45",
  filters: {
    age: { min: 24, max: 45 },
    role: ["working_professional"],
    interests: ["data_science", "ai"],
    programIntent: ["MBA", "Data Science"]
  },
  memberCount: 1250
}
```

### Contacts
```javascript
{
  brandId: "upgrad",
  email: "user@example.com",
  emailHash: "hashed_email",
  firstName: "John",
  lastName: "Doe",
  age: 28,
  location: { country: "India", city: "Mumbai" },
  consent: {
    email: { granted: true, source: "website", timestamp: "2024-01-01" }
  }
}
```

## 🔌 API Endpoints

### Brand Management
- `POST /api/brandbooks` - Upload and extract brand data from PDF
- `POST /api/brandbooks/confirm` - Confirm extracted brand data

### Audience Management
- `POST /api/audiences` - Create audience segment
- `GET /api/audiences?brandId=upgrad` - List audiences

### Contact Management
- `POST /api/contacts/upload` - Upload contacts via CSV

### Creative Generation
- `POST /api/creatives/generate` - Generate AI creatives

## 🎨 Features

### PDF Brand Extraction
- Automatic text extraction using pdf-parse
- Color detection (HEX codes and color names)
- Font detection from brand guidelines
- Tone analysis using keyword matching
- Logo usage rules extraction
- CTA pattern detection
- Say/Don't say examples extraction

### Audience Segmentation
- Rule-based filtering (age, location, interests, etc.)
- Look-alike modeling with privacy protection
- GDPR/DPDP/CCPA compliance
- Real-time audience size calculation

### AI Creative Generation
- Brand-compliant copy generation
- Multi-channel layout optimization
- Visual specifications with brand colors
- Guardrail validation system
- A/B testing variants

### Brand Guardrails
- Color palette compliance
- Font usage validation
- Tone of voice checking
- Say/Don't say compliance
- Channel-specific requirements

## 🖥️ User Interface

### Main Dashboard
- Overview with key metrics
- Brand profile management
- Audience segmentation
- Contact management
- Creative asset library
- Campaign management

### PDF Upload & Confirmation
- Drag-and-drop PDF upload
- Real-time extraction progress
- Human-in-the-loop confirmation
- Editable extracted data
- Visual color swatches and font previews

## 🔧 Development

### Project Structure
```
src/
├── app/
│   ├── api/                 # API routes
│   ├── dashboard/           # Dashboard UI
│   └── page.js             # Main upload page
├── lib/
│   ├── pdfExtractor.js     # PDF extraction logic
│   ├── creativeService.js  # AI creative generation
│   └── mongodb.js          # Database connection
└── models/                 # Database schemas
    ├── BrandProfile.js
    ├── Audience.js
    ├── Contact.js
    └── AudienceMember.js
```

### Key Components

#### PDFExtractor
- Extracts text, colors, fonts, tone from PDFs
- Uses regex patterns and keyword matching
- Handles various PDF formats

#### CreativeService
- Generates copy using brand guidelines
- Creates channel-specific layouts
- Applies brand guardrails
- Supports multiple variants

#### Audience Service
- Rule-based audience creation
- Look-alike modeling
- Privacy-compliant processing
- Real-time member counting

## 🚀 Deployment

### Production Setup
1. Set up MongoDB Atlas or self-hosted MongoDB
2. Configure environment variables
3. Deploy to Vercel, Netlify, or your preferred platform
4. Set up monitoring and logging

### Scaling Considerations
- Use Redis for caching
- Implement queue system for heavy processing
- Add CDN for asset delivery
- Set up monitoring and alerting

## 📈 Roadmap

### Phase 1 (Current)
- ✅ PDF brand extraction
- ✅ Audience segmentation
- ✅ AI creative generation
- ✅ Brand guardrails

### Phase 2 (Next)
- 🔄 Channel adapters (Email, WhatsApp, Meta, Google)
- 🔄 Campaign orchestrator
- 🔄 Analytics dashboard

### Phase 3 (Future)
- 📋 Advanced AI features
- 📋 Multi-language support
- 📋 Advanced analytics
- 📋 Enterprise features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API endpoints

---

**Built with ❤️ for marketing automation**