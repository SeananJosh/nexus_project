const { GoogleGenerativeAI } = require("@google/generative-ai");

async function testNewKey() {
  const API_KEY = "AIzaSyBK7hikLCCob8WAuwTVrQsYcUiRy1-gVd0";
  const genAI = new GoogleGenerativeAI(API_KEY);
  
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
    const result = await model.generateContent("hi");
    console.log("SUCCESS:", result.response.text());
  } catch (err) {
    console.error("FAILED:", err.message);
  }
}

testNewKey();
