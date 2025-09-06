// Test script to demonstrate Gemini image generation
import { GoogleGenerativeAI } from "@google/generative-ai";

async function testGeminiImageGeneration() {
  try {
    console.log("🎨 Testing Gemini Image Generation");
    console.log("================================\n");

    // Initialize Gemini (requires GOOGLE_AI_API_KEY environment variable)
    const apiKey = process.env.GOOGLE_AI_API_KEY;

    if (!apiKey) {
      console.log("❌ GOOGLE_AI_API_KEY not found in environment variables");
      console.log("Please set your Google AI API key:");
      console.log("export GOOGLE_AI_API_KEY=your_api_key_here");
      return;
    }

    const ai = new GoogleGenerativeAI(apiKey);

    // Test prompt based on upGrad brand
    const prompt = `Create a professional marketing image for upGrad online education platform. 
    Use brand colors: #EE2C3C, #333333, #FFFFFF. 
    Brand tone: sincere, confident, intelligent, inspired. 
    Style: social media optimized, engaging, scroll-stopping. 
    Aspect ratio: 1:1. 
    Visual approach: bright, vibrant, professional. 
    Text overlay: minimal, impactful headline. 
    Product/service: Data Science Course. 
    Target audience: Working Professionals. 
    Campaign goal: Course Enrollment. 
    Key message: "Transform your career with industry-relevant skills". 
    Tone: confident. 
    Visual requirements: online education industry appropriate. 
    Professional logo placement. 
    High-quality, professional photography/illustration. 
    Modern, clean design. 
    Strong visual hierarchy. 
    Appropriate for marketing use.`;

    console.log("📝 Generated Prompt:");
    console.log(prompt);
    console.log("\n🔄 Generating image with Gemini...");

    const model = ai.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const response = await model.generateContent({
      contents: prompt,
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
    });

    console.log("✅ Response received from Gemini");

    // Process the response
    if (
      response.response &&
      response.response.candidates &&
      response.response.candidates[0]
    ) {
      const candidate = response.response.candidates[0];

      if (candidate.content && candidate.content.parts) {
        for (const part of candidate.content.parts) {
          if (part.text) {
            console.log("\n📄 Generated Text:");
            console.log(part.text);
          } else if (part.inlineData) {
            console.log("\n🖼️  Image Data Found!");
            console.log(`MIME Type: ${part.inlineData.mimeType}`);
            console.log(`Data Size: ${part.inlineData.data.length} characters`);

            // Save the image
            const fs = await import("fs");
            const buffer = Buffer.from(part.inlineData.data, "base64");
            fs.writeFileSync("gemini-generated-image.png", buffer);
            console.log("💾 Image saved as gemini-generated-image.png");
          }
        }
      }
    } else {
      console.log("❌ No content found in response");
    }
  } catch (error) {
    console.error("❌ Error testing Gemini:", error.message);

    if (error.message.includes("API key")) {
      console.log("\n💡 Make sure to set your Google AI API key:");
      console.log("export GOOGLE_AI_API_KEY=your_api_key_here");
    }
  }
}

// Run the test
testGeminiImageGeneration();
