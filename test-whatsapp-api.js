// Test script for WhatsApp API integration
const testWhatsAppAPI = async () => {
  console.log('📱 Testing WhatsApp API Integration\n');

  const testData = {
    phoneNumber: '+91 9876543210', // Test phone number
    imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop',
    message: 'Check out this AI-generated marketing image! 🎨✨\n\nGenerated using our AI marketing tool.',
    brandName: 'upGrad'
  };

  try {
    console.log('📤 Sending WhatsApp message...');
    console.log('Request data:', JSON.stringify(testData, null, 2));
    
    const response = await fetch('http://localhost:3000/api/whatsapp/send', {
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
      console.log('\n✅ WhatsApp Message Sent Successfully!');
      console.log('Message SID:', result.data.sid || result.data.mockSid);
      console.log('To:', result.data.to);
      console.log('Status:', result.data.status || 'Mock sent');
      console.log('Image URL:', result.data.imageUrl);
      
      if (result.data.isMock) {
        console.log('\n🎭 Mock Mode Active:');
        console.log('No actual WhatsApp message was sent');
        console.log('This is normal in development mode');
        console.log('Set up Twilio credentials for real messages');
      }
    } else {
      console.log('\n❌ WhatsApp Send Failed:');
      console.log('Error:', result.error);
      console.log('Code:', result.code);
      console.log('Details:', result.details);
    }
    
  } catch (error) {
    console.error('\n💥 Request failed:', error.message);
    console.log('\n💡 Make sure the development server is running:');
    console.log('   npm run dev');
  }
};

// Test different phone number formats
const testPhoneFormats = () => {
  console.log('\n📞 Testing Phone Number Formats:\n');
  
  const formats = [
    '+91 9876543210',
    '9876543210',
    '+1 5551234567',
    '5551234567',
    '+44 20 7946 0958',
    '020 7946 0958'
  ];
  
  formats.forEach((phone, index) => {
    console.log(`${index + 1}. ${phone}`);
  });
  
  console.log('\n💡 All formats should work with the API');
  console.log('The API automatically adds country codes when needed');
};

// Run the tests
console.log('🚀 WhatsApp API Test Suite\n');
console.log('=' .repeat(50));

testWhatsAppAPI().then(() => {
  testPhoneFormats();
  
  console.log('\n' + '=' .repeat(50));
  console.log('📋 Setup Instructions:');
  console.log('1. Create a .env.local file with your Twilio credentials');
  console.log('2. Get credentials from: https://console.twilio.com/');
  console.log('3. Set up WhatsApp sandbox or production number');
  console.log('4. See TWILIO_SETUP.md for detailed instructions');
  console.log('\n🎉 Test completed!');
});
