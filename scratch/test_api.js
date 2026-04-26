const { GoogleGenerativeAI } = require("@google/generative-ai");

async function testKey() {
  const API_KEY = "AIzaSyDQ_S5yZVbiui8n1M7Z-_9K8XIL1zOpHk8";
  const genAI = new GoogleGenerativeAI(API_KEY);
  
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Say hello");
    console.log("SUCCESS:", result.response.text());
  } catch (err) {
    console.error("API KEY TEST FAILED:", err.message);
    if (err.response) {
       console.error("Response data:", JSON.stringify(err.response, null, 2));
    }
  }
}

testKey();
