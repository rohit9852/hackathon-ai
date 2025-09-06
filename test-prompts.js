// Test script to demonstrate prompt generation from PDF data
import PromptGenerator from "./src/lib/promptGenerator.js";

// Mock PDF data extracted from upGrad brandbook
const mockPDFData = {
  brandName: "upGrad",
  colors: ["#EE2C3C", "#333333", "#000000", "#FFFFFF", "#b20710", "#be2330"],
  fonts: ["Montserrat", "Arial"],
  tone: ["Sincere", "Confident", "Intelligent", "Inspired"],
  text: "upGrad Brand Guidelines - A comprehensive guide to our brand identity, voice, and visual standards. Our brand represents innovation, trust, and excellence in online education. We are committed to empowering learners worldwide through cutting-edge technology and industry-relevant curriculum.",
  website: "upgrad.com",
  logoRules: [
    "Logo must have clear space equal to the height of the 'u' in upGrad",
    "Never distort or alter the logo proportions",
    "Use only approved color variations",
    "Maintain minimum size of 24px for digital use",
    "Ensure proper contrast against background",
  ],
  ctaPatterns: [
    "Get Started",
    "Learn More",
    "Apply Now",
    "Download Brochure",
    "Join Now",
  ],
  sayDontSay: {
    say: [
      "Do more than just Excel.",
      "Managing hospitals well, saves lives too!",
      "AI can't write your fate, if you're the one deciding its future.",
      "Transform your career with industry-relevant skills",
      "Learn from the best in the business",
    ],
    dontSay: [
      "Still stuck on excel sheets?",
      "Hospitals are looking for management professionals!",
      "AI is the future you need to capitalise on!",
      "Just another online course",
      "Easy way to get a degree",
    ],
  },
};

const promptGenerator = new PromptGenerator();

console.log("🎨 AI Image Prompt Generator Demo");
console.log("================================\n");

// Test different campaign types and channels
const testCases = [
  {
    campaignType: "product_launch",
    channel: "facebook",
    product: "Data Science Course",
    description: "Product Launch - Facebook",
  },
  {
    campaignType: "educational",
    channel: "linkedin",
    product: "AI Career Insights",
    description: "Educational Content - LinkedIn",
  },
  {
    campaignType: "promotional",
    channel: "instagram",
    product: "Special Offer",
    description: "Promotional Campaign - Instagram",
  },
  {
    campaignType: "brand_awareness",
    channel: "twitter",
    product: "upGrad Brand",
    description: "Brand Awareness - Twitter",
  },
];

testCases.forEach((testCase, index) => {
  console.log(`${index + 1}. ${testCase.description}`);
  console.log("-".repeat(50));

  const prompt = promptGenerator.generateFromPDFData(
    mockPDFData,
    testCase.campaignType,
    testCase.channel
  );

  console.log(prompt);
  console.log("\n");
});

// Test prompt variations
console.log("🔄 Prompt Variations Demo");
console.log("========================");

const variations = promptGenerator.generatePromptVariations(
  mockPDFData,
  {
    product: "Data Science Course",
    audience: "Working Professionals",
    goal: "Course Enrollment",
    channel: "facebook",
    message: "Transform your career with industry-relevant skills",
    tone: "confident",
  },
  3
);

variations.forEach((variation, index) => {
  console.log(
    `\nVariation ${variation.variation} (${variation.tone}, ${variation.style}):`
  );
  console.log("-".repeat(40));
  console.log(variation.prompt);
});

console.log(
  "\n✨ Demo completed! These prompts can be used with any AI image generator."
);
