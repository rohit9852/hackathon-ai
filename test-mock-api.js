// Test script to demonstrate the mock Gemini image generation API
const testMockAPI = async () => {
  console.log('🎨 Testing Mock Gemini Image Generation API\n');

  const testData = {
    prompt: "Create a Facebook post image for upGrad. Use brand colors: #EE2C3C, #333333, #000000. Brand tone: authentic, genuine, trustworthy, warm, bold, strong, assertive, decisive, smart, clever, knowledgeable, expert, creative, innovative, passionate, energetic. Style: social media optimized, engaging, scroll-stopping. Aspect ratio: 1:1. Visual approach: bright, vibrant, professional. Text overlay: minimal, impactful headline. Product/service: Marketing Campaign. Target audience: Target Audience. Campaign goal: Brand Awareness. Key message: \"Promote upGrad\". Tone: Sincere. Visual requirements: online education industry appropriate. High-quality, professional photography/illustration. Modern, clean design. Strong visual hierarchy. Appropriate for marketing use.",
    brandId: "upgrad",
    channel: "facebook",
    aspectRatio: "1:1",
    quality: "high",
    variations: 1
  };

  try {
    console.log('📤 Sending request to mock API...');
    console.log('Request data:', JSON.stringify(testData, null, 2));
    
    const response = await fetch('http://localhost:3000/api/gemini/generate-image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });

    const result = await response.json();
    
    console.log('\n📥 Response received:');
    console.log('Status:', response.status);
    console.log('Success:', result.success);
    
    if (result.success) {
      console.log('\n✅ Image Generation Successful!');
      console.log('Image URL:', result.imageUrl);
      console.log('Image Alt:', result.imageAlt);
      console.log('Prompt:', result.prompt);
      console.log('Metadata:', JSON.stringify(result.metadata, null, 2));
      
      if (result.mockData) {
        console.log('\n🎭 Mock Data Info:');
        console.log('Selected Image:', result.mockData.selectedImage);
        console.log('Processing Time:', result.mockData.processingTime + 'ms');
      }
      
      console.log('\n🖼️  Preview the image at:', result.imageUrl);
    } else {
      console.log('\n❌ Image Generation Failed:');
      console.log('Error:', result.error);
      if (result.fallback) {
        console.log('Fallback URL:', result.fallback.imageUrl);
      }
    }
    
  } catch (error) {
    console.error('\n💥 Request failed:', error.message);
    console.log('\n💡 Make sure the development server is running:');
    console.log('   npm run dev');
  }
};

// Run the test
testMockAPI();
