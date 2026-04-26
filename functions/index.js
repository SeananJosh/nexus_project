// v1.0.3 - GCS Archiving & Voice Transcript Support
const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const admin = require("firebase-admin");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const twilio = require("twilio");
const { Storage } = require("@google-cloud/storage");

require('dotenv').config();
admin.initializeApp();
const storage = new Storage();
const bucketName = process.env.GCS_BUCKET_NAME || "nexus-incident-archives";

const API_KEY = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

// Twilio Config
const TWILIO_SID = process.env.TWILIO_SID;
const TWILIO_AUTH = process.env.TWILIO_AUTH;
const TWILIO_PHONE = process.env.TWILIO_PHONE;
const twilioClient = TWILIO_SID && TWILIO_AUTH ? twilio(TWILIO_SID, TWILIO_AUTH) : null;

exports.classifyIncident = onDocumentCreated(
  {
    document: "incidents/{id}",
    region: "us-central1",
  },
  async (event) => {
    console.log("🔥 FUNCTION TRIGGERED for doc:", event.params.id);

    try {
      const data = event.data.data();
      if (!data || data.status === "classified") return;

      const model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
        generationConfig: { responseMimeType: "application/json" }
      });

      const prompt = `
        System: You are a crisis management AI for the NEXUS platform. Respond only in valid JSON.
        
        User: An emergency SOS was triggered.
        Initial Type: ${data.type}. Location: Room ${data.roomNumber}, Zone ${data.zone || 'Unknown'}. 
        Language: ${data.language || 'en'}. Sector: ${data.sector || 'Hospitality'}.
        Voice Transcript (Context): ${data.voiceTranscript || 'None'}.

        Analyze the context and assign severity. Classify this incident and respond with:
        {
          "severity": 1-5,
          "crisisType": "Fire | Medical | Security | Infrastructure | Natural Disaster",
          "affectedZones": ["string"],
          "recommendedAction": "string",
          "alertText": { "en": "string", "hi": "string", "ar": "string", "es": "string" },
          "confidence": 0.0-1.0,
          "brief": "One sentence summary"
        }
      `;

      const result = await model.generateContent(prompt);
      const text = result.response.text();
      const cleanText = text.replace(/```json|```/g, "").trim();
      const classification = JSON.parse(cleanText);

      await admin.firestore()
        .collection("incidents")
        .doc(event.params.id)
        .update({
          classification,
          status: "classified",
          lastProcessed: admin.firestore.FieldValue.serverTimestamp()
        });

      // Archive to GCS
      try {
        const file = storage.bucket(bucketName).file(`incident_${event.params.id}.json`);
        await file.save(JSON.stringify({ ...data, classification }, null, 2));
        console.log("📂 ARCHIVED TO GCS");
      } catch (e) { console.warn("GCS Archiving skipped:", e.message); }

      // SMS Fallback
      if (classification.severity >= 4 && twilioClient) {
        try {
          await twilioClient.messages.create({
            body: `🚨 NEXUS ALERT: ${classification.crisisType} at Room ${data.roomNumber}. Severity ${classification.severity}/5.`,
            from: TWILIO_PHONE,
            to: "+91XXXXXXXXXX"
          });
          console.log("✅ SMS ALERT SENT");
        } catch (smsError) { console.error("❌ SMS FAILED:", smsError.message); }
      }

    } catch (error) {
      console.error("❌ CLASSIFICATION ERROR:", error);
      await admin.firestore().collection("incidents").doc(event.params.id).update({
        status: "failed",
        error: error.message
      });
    }
  }
);