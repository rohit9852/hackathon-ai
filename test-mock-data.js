// Test script to demonstrate mock data usage
import { 
  mockImages, 
  mockContent, 
  mockSubjectLines, 
  mockCampaigns, 
  mockAudiences,
  getRandomMockData,
  generateMockCreative 
} from './mock-data.js';

console.log('🎯 AI Marketing Tool - Mock Data Demo\n');

// Display available mock images
console.log('📸 Available Mock Images:');
mockImages.forEach((image, index) => {
  console.log(`${index + 1}. ${image.alt}`);
  console.log(`   URL: ${image.url}`);
  console.log(`   Category: ${image.category}`);
  console.log(`   Tags: ${image.tags.join(', ')}\n`);
});

// Display sample content
console.log('📝 Sample Marketing Content:');
mockContent.forEach((content, index) => {
  console.log(`${index + 1}. ${content.title} (${content.type})`);
  console.log(`   Category: ${content.category}`);
  console.log(`   Tone: ${content.tone}`);
  console.log(`   Target: ${content.targetAudience}`);
  console.log(`   Preview: ${content.content.substring(0, 100)}...\n`);
});

// Display subject lines with performance metrics
console.log('📧 High-Performing Subject Lines:');
mockSubjectLines.forEach((subject, index) => {
  console.log(`${index + 1}. "${subject.subject}"`);
  console.log(`   Open Rate: ${subject.openRate} | Click Rate: ${subject.clickRate}`);
  console.log(`   Category: ${subject.category} | Tone: ${subject.tone}\n`);
});

// Display campaign performance
console.log('📊 Campaign Performance Data:');
mockCampaigns.forEach((campaign, index) => {
  console.log(`${index + 1}. ${campaign.name}`);
  console.log(`   Status: ${campaign.status}`);
  console.log(`   Budget: $${campaign.budget} | Spent: $${campaign.spent}`);
  console.log(`   CTR: ${campaign.ctr}% | CPC: $${campaign.cpc} | ROI: ${campaign.roi}%\n`);
});

// Display audience segments
console.log('👥 Target Audience Segments:');
mockAudiences.forEach((audience, index) => {
  console.log(`${index + 1}. ${audience.name} (${audience.size} contacts)`);
  console.log(`   Demographics: ${audience.demographics.age}, ${audience.demographics.income}`);
  console.log(`   Interests: ${audience.demographics.interests.join(', ')}`);
  console.log(`   Engagement: ${audience.behavior.engagement}\n`);
});

// Generate random creative combination
console.log('🎨 Random Creative Combination:');
const randomData = getRandomMockData();
console.log(`Image: ${randomData.image.alt}`);
console.log(`Content: ${randomData.content.title}`);
console.log(`Subject: ${randomData.subjectLine.subject}\n`);

// Generate specific type creative
console.log('📧 Email Creative Example:');
const emailCreative = generateMockCreative('email');
console.log(`Subject: ${emailCreative.subjectLine.subject}`);
console.log(`Image: ${emailCreative.image.alt}`);
console.log(`Content Preview: ${emailCreative.content.content.substring(0, 150)}...\n`);

console.log('✅ Mock data loaded successfully!');
console.log('💡 Use this data to test your AI marketing tool features.');
