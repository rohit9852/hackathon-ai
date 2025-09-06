# PDF Brand Data Extraction System

This system automatically extracts comprehensive brand information from PDF brandbooks and stores it in a structured database with human-in-the-loop confirmation.

## Features

### 🔍 **Automatic Data Extraction**
- **Text Extraction**: Uses `pdf-parse` to extract all text content from PDFs
- **Color Detection**: Automatically detects HEX color codes and color names
- **Font Detection**: Identifies typography and font families mentioned in the document
- **Tone Analysis**: Extracts brand personality traits and voice characteristics
- **Logo Rules**: Captures logo usage guidelines and restrictions
- **CTA Patterns**: Detects call-to-action phrases and button styles
- **Say/Don't Say**: Extracts brand voice examples and restrictions
- **Website Detection**: Finds and extracts website URLs
- **Brand Name**: Identifies the brand name from the document

### 🎯 **Human-in-the-Loop Confirmation**
- Interactive confirmation screen to review extracted data
- Edit, add, or remove extracted values before saving
- Visual color swatches and font previews
- Real-time editing capabilities
- Confirm or cancel changes

### 🗄️ **Comprehensive Database Storage**
- **Brand Profiles**: Core brand information (colors, fonts, tone, etc.)
- **Brand Assets**: Logo variants, icons, and visual elements
- **Brand Policies**: Usage rules, guidelines, and constraints

## Database Schema

### BrandProfile
```javascript
{
  brandName: String,
  colors: [String],           // HEX color codes
  fonts: [String],            // Font family names
  tone: [String],             // Brand personality traits
  website: String,            // Website URL
  logoRules: [String],        // Logo usage guidelines
  ctaPatterns: [String],      // Call-to-action patterns
  sayDontSay: {
    say: [String],            // Approved phrases
    dontSay: [String]         // Prohibited phrases
  },
  extractedText: String,      // First 1000 chars of PDF text
  isConfirmed: Boolean,       // Human confirmation status
  createdAt: Date,
  updatedAt: Date
}
```

### BrandAsset
```javascript
{
  brandProfileId: ObjectId,
  assetType: String,          // 'logo', 'icon', 'image', etc.
  name: String,
  description: String,
  originalUrl: String,
  thumbnailUrl: String,
  fileSize: Number,
  dimensions: { width: Number, height: Number },
  usageRules: [String],
  tags: [String],
  createdAt: Date
}
```

### BrandPolicy
```javascript
{
  brandProfileId: ObjectId,
  policyType: String,         // 'logo_usage', 'color_usage', etc.
  title: String,
  description: String,
  rules: [String],
  examples: {
    do: [String],
    dont: [String]
  },
  priority: String,           // 'high', 'medium', 'low'
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints

### POST `/api/brandbooks`
Upload and extract data from PDF brandbook.

**Request**: FormData with PDF file
**Response**: 
```javascript
{
  success: true,
  brandProfile: BrandProfile,
  extractedData: {
    colors: [String],
    fonts: [String],
    tone: [String],
    logoRules: [String],
    ctaPatterns: [String],
    sayDontSay: { say: [String], dontSay: [String] },
    website: String,
    brandName: String
  }
}
```

### POST `/api/brandbooks/confirm`
Confirm and save human-edited brand data.

**Request**:
```javascript
{
  brandProfileId: String,
  confirmedData: {
    brandName: String,
    colors: [String],
    fonts: [String],
    tone: [String],
    website: String,
    // ... other fields
  }
}
```

## Usage

1. **Upload PDF**: Select a brandbook PDF file
2. **Automatic Extraction**: System extracts brand data automatically
3. **Review & Edit**: Human reviews and edits extracted data
4. **Confirm & Save**: Final confirmation saves data to database

## Extraction Algorithms

### Color Detection
- Regex pattern matching for HEX codes (`#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})`)
- Color name recognition with HEX conversion
- Deduplication and validation

### Font Detection
- Keyword matching against common font families
- Context analysis for font mentions
- Typography section parsing

### Tone Analysis
- Keyword-based scoring system
- Confidence levels for each tone trait
- Top 4 traits selected by confidence

### Logo Rules Extraction
- Pattern matching for logo-related guidelines
- Context extraction around logo keywords
- Rule classification and storage

### CTA Pattern Detection
- Common CTA phrase recognition
- Button text extraction
- Pattern categorization

## Installation

```bash
npm install
```

## Dependencies

- `pdf-parse`: PDF text extraction
- `mongoose`: MongoDB object modeling
- `next`: React framework
- `react`: UI library

## Environment Variables

```env
MONGODB_URI=your_mongodb_connection_string
```

## File Structure

```
src/
├── app/
│   ├── api/
│   │   └── brandbooks/
│   │       ├── route.js          # PDF upload & extraction
│   │       └── confirm/
│   │           └── route.js      # Data confirmation
│   ├── page.js                   # Main UI component
│   └── page.module.css           # Styling
├── lib/
│   ├── mongodb.js                # Database connection
│   └── pdfExtractor.js           # PDF extraction logic
└── models/
    ├── BrandProfile.js           # Brand profile schema
    ├── BrandAsset.js             # Brand assets schema
    └── BrandPolicy.js            # Brand policies schema
```

## Future Enhancements

- [ ] Image extraction from PDFs
- [ ] Logo variant detection and storage
- [ ] Advanced NLP for better tone analysis
- [ ] Brand consistency scoring
- [ ] Export functionality for brand guidelines
- [ ] Multi-language support
- [ ] Batch processing capabilities
