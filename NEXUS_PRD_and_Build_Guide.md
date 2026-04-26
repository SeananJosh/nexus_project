# NEXUS — AI-Powered Crisis Management Platform
### Option B: One Core Platform + Sector-Specific Modules
**Google Solution Challenge 2026**

| Detection | Alert Delivery | Prediction | Sectors |
|-----------|---------------|------------|---------|
| < 5 seconds | < 500 ms | > 85% accuracy | 3 Sectors, 1 Platform |

*Sectors: Hospitality • Education • Large Public Gatherings*  
*Crisis Types: Natural Disasters • Medical Emergencies • Security Threats • Infrastructure Failures*

---

## Table of Contents

1. [Architecture Decision & Rationale](#1-architecture-decision--rationale)
2. [Product Vision](#2-product-vision)
3. [Core Features — Common Across All Sectors](#3-core-features--common-across-all-sectors)
4. [Sector-Specific Modules](#4-sector-specific-modules)
5. [Intelligence Layer Design](#5-intelligence-layer-design)
6. [System Architecture](#6-system-architecture)
7. [Prioritised Feature List](#7-prioritised-feature-list)
8. [MVP Definition — Hackathon Build Plan](#8-mvp-definition--hackathon-build-plan)
9. [Success Metrics](#9-success-metrics)
10. [Rapid Build Guide (6-Day Solo Plan)](#10-rapid-build-guide-6-day-solo-plan)

---

## 1. Architecture Decision & Rationale

### 1.1 Why Option B Was Selected

| Pros | Cons |
|------|------|
| Core features built once, reused across all sectors | Requires thought-out module architecture upfront |
| Demo one sector deep + show module switcher for others | Slightly more complex routing logic |
| Scalability story is built-in; judges see vision | Module interfaces must be designed carefully |
| Focused MVP with extensibility | |

| Hackathon Practicality | **HIGH** |
|------------------------|----------|
| **Technical Feasibility** | **HIGH** |

### 1.2 Architectural Principle

Build NEXUS as a modular core platform. Demo with the **Hospitality sector** (most complete research) as the primary MVP. Show the Education and Crowd modules as clearly defined UI screens during the demo. This gives judges depth + breadth without sacrificing quality.

> *The intelligence layer — Gemini + Vertex AI — is shared across all three sectors. It is built once and demoed in three contexts.*

---

## 2. Product Vision

| | |
|---|---|
| **Product Name** | NEXUS |
| **Tagline** | NEXUS doesn't wait for disasters — it predicts, prevents, and protects. |
| **One-Line Pitch** | An AI-powered, modular crisis management platform that detects, classifies, and coordinates emergency response across hotels, colleges, and large public events — in under 5 seconds. |
| **Core Value Prop** | Replace fragmented, reactive crisis response with a single intelligent platform that predicts danger before it peaks, guides people to safety in their own language, and gives every stakeholder exactly the information they need — even offline. |
| **Google Alignment** | Built on Gemini, Vertex AI, Firebase, Google Maps, and Cloud Run — a native Google ecosystem solution. |

### 2.1 Target Users by Role

| Role | Examples | What They Need | How NEXUS Helps |
|------|----------|---------------|-----------------|
| **Admin / Manager** | Hotel GM, College Dean, Event Director | Full situational awareness, coordination control | Live command dashboard, heatmaps, incident logs |
| **Staff / Security** | Hotel staff, Campus security, Event guards | Clear task instructions, location of crisis | Mobile task alerts, zone assignments, acknowledgment |
| **End User / Guest** | Hotel guest, Student, Event attendee | Safety guidance in their language, SOS trigger | Multilingual alerts, evacuation routes, SOS button |
| **Authority** | Fire dept, Police, Ambulance, NDMA | Incident summary, location, number of people | Auto-generated Gemini situation brief, Maps link |

---

## 3. Core Features — Common Across All Sectors

The following features form the shared platform core. Every sector module consumes these capabilities without rebuilding them.

| # | Feature | Description | Tech |
|---|---------|-------------|------|
| **C1** | **Emergency Detection** | Multi-modal: manual SOS + AI sensor analysis. Requires 2+ signals for confidence. | Firebase, Vertex AI Vision, Speech-to-Text |
| **C2** | **Crisis Classification** | Gemini classifies into type (fire/medical/security/infra/natural) + severity 1–5 in <3s. | Gemini 1.5 Flash, Rule Engine |
| **C3** | **Real-Time Alert System** | Zone-specific push alerts in user's language. Avoids unnecessary panic in unaffected zones. | Firebase FCM, Google Translate API |
| **C4** | **Role-Based Dashboards** | Admin sees heatmap; Staff sees tasks; Guest sees instructions; Authority sees summary. | React Web + Flutter Mobile |
| **C5** | **Dynamic Evacuation Routing** | Routes recalculated every 15s. Avoids congestion, blocked exits, hazard zones. | Google Maps Routes API |
| **C6** | **Staff Task Allocation** | Zone-based task push. Acknowledgment tracking. Completion status. | Firebase Realtime DB, Node.js |
| **C7** | **Incident Logging & Reports** | Every crisis auto-logged. Gemini generates post-incident report for compliance. | Gemini, Cloud Storage, Docs API |
| **C8** | **Offline / Fallback Mode** | SMS fallback + Bluetooth mesh (Nearby Connections). Works 30+ min offline. | ML Kit, Firebase Offline, Twilio SMS |

---

## 4. Sector-Specific Modules

Each module plugs into the shared core platform. Core features (C1–C8) are inherited. Modules add sector-specific UI, logic, and data models.

### 4.1 Module 1 — Hospitality (Hotels & Resorts) ★ Primary MVP

*Deepest-built module for the hackathon demo. All core features are demonstrated here.*

| Feature | Description | Priority |
|---------|-------------|----------|
| **Guest SOS via QR/PWA** | No app install needed. QR in room → web SOS. Works for international guests. | **MVP Critical** |
| **Room Occupancy Tracking** | Check-in data maps guest to room. Staff know who is unaccounted for during evacuation. | **MVP Critical** |
| **Language-Auto Alert** | Guest profile language → Gemini translates alert in <500ms. No shouting in English. | **MVP Critical** |
| **Medical Brief for Ambulance** | One-tap SOS → Gemini generates situation summary with location, visible symptoms, guest profile. | **MVP** |
| **False Alarm Cross-Check** | Smoke sensor + camera + staff confirm before Level 4+ alert. Drops false alarm rate by 94%. | **MVP** |

### 4.2 Module 2 — Education (Colleges & Hostels)

*Shown as a UI shell during demo. Module architecture pre-defined. Build-ready for Phase 2.*

| Feature | Description | Priority |
|---------|-------------|----------|
| **Student Roll-Call During Evacuation** | App marks students safe/unsafe. Wardens see live count per hostel block. | **MVP Critical** |
| **Hostel Night Trigger** | Campus-specific: Night-time events auto-elevate to critical. Warden + management alerted. | **MVP** |
| **Campus Zone Map** | College-specific indoor maps with building names, floors, emergency assembly points. | **MVP** |
| **Anonymous Threat Reporting** | Students report suspicious activity anonymously. AI flags credibility based on signal pattern. | **Phase 2** |

### 4.3 Module 3 — Large Crowd Environments (Events & Gatherings)

*Shown via simulated risk score meter and heatmap during demo. Demonstrates platform scalability story.*

| Feature | Description | Priority |
|---------|-------------|----------|
| **Crowd Density Heatmap** | CCTV + Vertex AI Vision → real-time density overlay on Google Maps venue plan. | **MVP Critical** |
| **Stampede Prediction** | Risk score 0–100. >70 triggers early warning. >90 triggers full emergency protocol. | **MVP Critical** |
| **Gate Control Instructions** | AI recommends gate opens/closes. Security staff execute and confirm on mobile. | **MVP** |
| **Natural Hazard Early Warning** | Landslide/storm/flood prediction via Vertex AI + NOAA + Weather API. Hours-early alerts. | **Phase 2** |
| **ARCore Responder View** | AR overlay showing crowd zones, safe corridors for first responders navigating venue. | **Demo Only** |

---

## 5. Intelligence Layer Design

The intelligence layer is NEXUS's competitive moat. Built once in the core platform and shared across all sector modules.

### 5.1 Crisis Detection Logic — Multi-Signal Fusion

| Signal Type | Source | Confidence Alone | Combined Trigger |
|-------------|--------|-----------------|-----------------|
| **CCTV Anomaly** | Vertex AI Vision API | Medium (0.65+) | Any 2 signals → Level 3 alert |
| **Panic Audio** | Speech-to-Text API | Medium (0.70+) | Sensor + SOS → Level 4 auto-alert |
| **User SOS** | Firebase App Trigger | Low alone (1 report) | 3+ SOS in same zone → High confidence |
| **IoT Sensor (MVP: Simulated)** | Smoke/Gas/Seismic | High (0.85+) | Sensor alone triggers Level 4+ for fire/gas |

### 5.2 Gemini Classification Engine

- Crisis type classification: Fire / Medical / Security / Infrastructure / Natural Disaster
- Severity level 1–5: Minor to Catastrophic
- Gemini prompt includes: signal data + sensor readings + location + time of day + historical patterns
- Output: `{ type, severity, confidence, recommended_action, affected_zones, language_brief }`
- Classification time target: **< 3 seconds end-to-end**

### 5.3 Predictive Risk Engine — Crowd Module

| Risk Score | Label | System State | Auto Action |
|------------|-------|-------------|-------------|
| **0–40** | **Safe** | Normal monitoring | No action. Background logging continues. |
| **41–70** | **Watch** | Elevated attention | Alert sent to security supervisor. Soft crowd guidance. |
| **71–90** | **Alert** | Pre-emergency | Full security team notified. FCM zone alerts sent. Gate adjustments recommended. |
| **91–100** | **Emergency** | Active emergency | Full protocol: evacuation routes, authority notify, PA announcement, all-hands. |

### 5.4 Alert Escalation System

| Level | Who is Notified | Channel | Time SLA |
|-------|----------------|---------|----------|
| **1 — Minor** | Nearest staff member only | App push | < 10 seconds |
| **2 — Moderate** | Staff + Floor warden | App push + SMS | < 5 seconds |
| **3 — Serious** | All staff + Manager + Guests in affected zone | Push + SMS + In-app banner | < 3 seconds |
| **4 — Critical** | All staff + All guests + Emergency services | Push + SMS + PA + Email | < 2 seconds |
| **5 — Catastrophic** | Level 4 + Police + Fire + Ambulance + Owner | All channels + Auto-call + Gemini brief | < 2 seconds |

---

## 6. System Architecture

### 6.1 Layer Overview

| Layer | Components | Tech Stack |
|-------|-----------|------------|
| **Input Layer** | SOS buttons, simulated IoT sensors, CCTV feed mock, staff app triggers | Flutter mobile, PWA (React), Firebase Realtime DB, Cloud Pub/Sub |
| **Processing Layer** | Event stream processing, classification triggers, task assignment logic | Cloud Functions (Gen 2), Node.js/Django backend, WebSockets |
| **Intelligence Layer** | Crisis classification, risk scoring, evacuation optimisation, report generation | Gemini 1.5 Flash, Vertex AI, BigQuery |
| **Communication Layer** | Push alerts, SMS, PA announcements, multilingual translation | Firebase FCM, Google Translate API, Text-to-Speech, Twilio SMS |
| **Visualisation Layer** | Command dashboard, crowd heatmaps, evacuation route overlays, staff tracking | React Web Dashboard, Google Maps JS API + Routes API |
| **Data Layer** | Incident storage, user profiles, occupancy data, analytics | Firebase Firestore / MongoDB, Cloud Storage, BigQuery |
| **Resilience Layer** | Offline mode, SMS fallback, Bluetooth mesh peer alerts | ML Kit, Firebase Offline, Nearby Connections API, Twilio |
| **Infrastructure** | Containerised deployment, API security, auth | Google Cloud Run, Cloud Armor, Firebase Auth (JWT), Cloud IAM |

### 6.2 Data Flow

```
Signal Sources (SOS / Sensor / CCTV / Audio)
    ↓
Cloud Pub/Sub (real-time event streaming)
    ↓
Cloud Functions (event processor, de-duplication, signal fusion)
    ↓
Gemini API (classify crisis type + severity + generate brief)
    ↓
Firebase Realtime DB (broadcast to all active sessions)
    ↓
FCM (push to mobile) + Maps Routes API (evacuation) + Twilio (SMS/call)
    ↓
React Dashboard (admin heatmap + incident markers + staff tasks)
```

### 6.3 APIs & Integration Status

| Integration | Purpose | Hackathon Status |
|-------------|---------|-----------------|
| **Google Maps Routes API** | Dynamic evacuation routing | MVP — Build |
| **Google Translate API** | Multilingual alerts in 100+ languages | MVP — Build |
| **Firebase FCM** | Push notifications to all user types | MVP — Build |
| **Gemini 1.5 Flash API** | Classification, report generation, briefs | MVP — Build |
| **Twilio SMS API** | SMS fallback when push fails | MVP — Integrate |
| **Google Weather API** | Natural hazard prediction inputs | Phase 2 / Mock |
| **ARCore** | Responder AR overlays | Demo Simulation Only |
| **Google Docs API** | Post-incident report export | Nice-to-Have |

---

## 7. Prioritised Feature List

| # | Feature | Description | Priority | Phase | Sector |
|---|---------|-------------|----------|-------|--------|
| **F1** | **Multi-modal SOS** | SOS via app button, QR web form, shake gesture, staff panic trigger | **P0** | MVP | All |
| **F2** | **Gemini Classification** | AI classifies type + severity + affected zone in <3 seconds | **P0** | MVP | All |
| **F3** | **Role-Based Alerts** | Zone-specific alerts pushed to right stakeholders only | **P0** | MVP | All |
| **F4** | **Multilingual Notification** | Alerts translated to guest's language via Google Translate API | **P0** | MVP | All |
| **F5** | **Dynamic Evacuation Routes** | Google Maps Routes API generates real-time safe exit paths | **P0** | MVP | All |
| **F6** | **Admin Command Dashboard** | Live incident map, severity indicators, staff tracking, task assignment | **P0** | MVP | All |
| **F7** | **Staff Task Mobile App** | Push task with context, acknowledge, mark complete, track by zone | **P0** | MVP | All |
| **F8** | **Gemini Incident Report** | Auto-generated post-incident report for compliance and learning | **P1** | MVP | All |
| **F9** | **Offline / SMS Fallback** | Twilio SMS + ML Kit on-device detection when connectivity lost | **P1** | MVP | All |
| **F10** | **Crowd Risk Score Engine** | 0–100 risk scoring with auto-escalation thresholds | **P1** | MVP | Crowd |
| **F11** | **Crowd Density Heatmap** | Vertex AI + Maps: real-time zone density overlay | **P1** | Phase 2 | Crowd |
| **F12** | **Natural Hazard Prediction** | Weather API + Vertex AI for storm/flood early warning | **P2** | Phase 2 | All |
| **F13** | **ARCore Responder View** | AR overlays for first responders navigating venue | **P3** | Phase 3 | Crowd |
| **F14** | **Google Wallet Emergency ID** | Guest medical/contact info in Wallet for responder NFC scan | **P3** | Phase 3 | Hospitality |

---

## 8. MVP Definition — Hackathon Build Plan

> **Build one sector DEEP. Show two sectors as MODULES. Demo one crisis LIVE.**

### 8.1 What to Build (Demo-Ready)

| Feature | Build Description | Status |
|---------|------------------|--------|
| **Guest PWA SOS** | Web app with SOS button, language selector, role selector. QR accessible. | Build |
| **Staff Mobile App (Flutter)** | Task alerts, zone view, acknowledge button, SOS trigger. Simple but functional. | Build |
| **Admin Dashboard (React)** | Live incident list, room heatmap (simulated), staff locations, severity indicators. | Build |
| **Gemini Classification** | On SOS trigger, call Gemini API with context. Display classified output on dashboard. | Build |
| **Multilingual Alerts** | Translate API + FCM. Demo with 3 languages: English, Hindi, Arabic. | Build |
| **Evacuation Route Display** | Google Maps embedded view with route drawn from incident location to exit. | Build |
| **Gemini Incident Report** | Post-resolution: one button generates structured incident report as text output. | Build |
| **Sector Module Switcher** | UI toggle: Hospitality / Education / Crowd. Each shows sector-specific dashboard layout. | UI Shell |
| **Risk Score Display (Crowd)** | Animated risk meter 0–100. Driven by simulated slider input during demo. | Simulated |

### 8.2 2-Week Build Sprint

| Day | Focus | Tasks | Owner |
|-----|-------|-------|-------|
| **1–2** | **Foundation** | Firebase setup, Auth, React dashboard shell, Flutter app scaffold | Backend + Frontend |
| **3–4** | **Core Alert Flow** | SOS trigger → Firebase → FCM push → Dashboard update. End-to-end first. | Full team |
| **5–6** | **Gemini Layer** | Gemini API integration: classify SOS input, generate alert text, translate, generate report | AI Lead |
| **7–8** | **Maps + Routes** | Google Maps embed, draw evacuation route on crisis trigger, dynamic re-route simulation | Frontend |
| **9–10** | **Sector Modules** | Education + Crowd UI shells. Risk score meter. Sector switcher. Heatmap simulation. | Frontend |
| **11–12** | **Polish + Demo** | Full demo flow rehearsal. Fix edge cases. Add loading states, error handling, demo mode toggle. | Full team |
| **13–14** | **Submission** | Record demo video. Prepare slide deck. Write project description. Submit. | PM + All |

---

## 9. Success Metrics

| Metric | Baseline (Today) | NEXUS Target | Enabling Tech |
|--------|-----------------|-------------|---------------|
| **Emergency detection time** | ~3 minutes | **< 5 seconds** | Gemini + Pub/Sub |
| **Alert delivery time** | 1–2 minutes | **< 500 ms** | Firebase FCM |
| **Staff task acknowledgment** | Manual radio/call | **< 30 seconds** | FCM + App |
| **Language coverage** | 1–2 (English only) | **20+ languages** | Google Translate |
| **False alarm rate** | High (no cross-check) | **< 15%** | Rule Engine |
| **Offline resilience** | Zero (system fails) | **> 30 minutes** | ML Kit + Firebase Offline |
| **Post-incident report time** | Days (manual) | **< 10 minutes (auto)** | Gemini + Docs API |
| **Crowd risk prediction accuracy** | N/A | **> 85%** | Vertex AI AutoML |

---

## 10. Rapid Build Guide (6-Day Solo Plan)

> **Realistic scope:** 7 of 9 PRD MVP features + 3 extras.

**✅ Build for real:** Guest PWA SOS, Gemini Classification, Admin Dashboard, FCM push notifications, Google Maps evacuation routing, Multilingual alerts, Gemini incident report, Flutter staff app (basic), Crowd risk score engine, Twilio SMS fallback, Natural hazard mock

**🎭 Simulate:** IoT sensors (UI sliders), CCTV anomaly detection (pre-recorded clip + overlay), ARCore (screen recording), Offline Bluetooth mesh

---

### Day 1 (Apr 22) — Foundation + Firebase + Project Scaffold

This day is entirely setup. Nothing visible to show at the end, but everything breaks without it.

**Firebase Setup (2 hours)**

Create a new Firebase project. Enable:
- Firestore
- Firebase Auth (Anonymous + Google)
- Firebase Cloud Functions (Gen 2)
- Firebase Cloud Messaging
- Firebase Hosting

Set Firestore rules to allow authenticated reads/writes. Create these Firestore collections manually: `incidents`, `users`, `zones`, `staff_tasks`.

**Project Scaffold (2 hours)**

Create two Vite + React + Tailwind projects: `nexus-dashboard` and `nexus-guest-pwa`. Install `firebase`, `@firebase/firestore`, `react-router-dom`, and `react-hot-toast` in both. Create a shared `firebase.config.js`. Verify both apps can write a test document to Firestore and read it back — that handshake is your Day 1 deliverable.

**Flutter Staff App Scaffold (1 hour)**

Create a new Flutter project `nexus-staff`. Add `firebase_core`, `cloud_firestore`, `firebase_messaging`, and `flutter_local_notifications` to `pubspec.yaml`. Connect it to the same Firebase project. Get it to read from Firestore on launch.

---

### Day 2 (Apr 23) — SOS Flow + Real-Time Dashboard + FCM Push

**Morning: Guest PWA SOS (3 hours)**

Build the Guest PWA in 3 screens:

- **Screen 1 — Onboarding:** Name, room number, language selector (English / Hindi / Arabic), role selector (Guest / Staff). Write to Firestore `users` collection on submit.
- **Screen 2 — Home:** User's room, large red SOS button, sector switcher at top (Hospitality / Education / Crowd — visual tabs only for now).
- **Screen 3 — SOS Trigger:** Crisis type selector (Fire, Medical, Security, Infrastructure, Natural Disaster), optional description field, Submit button. On submit, write to `incidents` with: `type`, `zone`, `roomNumber`, `reportedBy`, `language`, `status: "pending"`, `timestamp`, `sector`.

**Afternoon: Admin Dashboard Real-Time Feed (2 hours)**

Build the dashboard shell — sidebar with NEXUS branding, main panel with an Incidents feed. Use Firestore `onSnapshot` on the `incidents` collection. Each new incident appears as a card with type, zone, severity badge (grey until Gemini classifies it), and timestamp. Add a top nav with three tabs: Hospitality, Education, Crowd.

> This real-time update — SOS on phone, card appears on dashboard instantly — is your first demo wow moment. Test it thoroughly.

**Evening: FCM Push Notifications (2 hours)**

Set up a Firebase Cloud Function that triggers `onDocumentCreated` on the `incidents` collection. Inside that function, send an FCM notification to a topic called `staff-alerts`. In the Flutter staff app, subscribe to `staff-alerts` topic on launch and show a local notification when one arrives.

> Test the full chain: Guest PWA SOS → Firestore → Cloud Function → FCM → Flutter app notification.

---

### Day 3 (Apr 24) — Gemini Classification + Multilingual Alerts

**Morning: Gemini Cloud Function (3 hours)**

Extend your Cloud Function triggered on incidents with `status: "pending"`. Call the Gemini 1.5 Flash API with this prompt structure:

```
System: You are a crisis management AI. Respond only in valid JSON.

User: An emergency SOS was triggered.
Type: [type]. Location: Zone [zone], Room [room]. Time: [time]. Sector: [sector].

Classify this incident and respond with:
{
  "severity": 1-5,
  "crisisType": string,
  "affectedZones": [array],
  "recommendedAction": string,
  "alertText": { "en": string, "hi": string, "ar": string },
  "confidence": 0-1
}
```

Write the full Gemini response back into the incident document under a `classification` field and update `status` to `"classified"`. The dashboard's `onSnapshot` picks this up automatically.

**Afternoon: Multilingual Alert Display (2 hours)**

On the Guest PWA, after SOS submission show a "Waiting for classification..." spinner. Use `onSnapshot` on the specific incident document. When status becomes `"classified"`, show the alert text in the user's registered language. Bold the recommended action. Show a pulsing red banner.

> **Note:** Arabic right-to-left rendering needs `dir="rtl"` on that element.

**Evening: Staff Flutter App — Task Screen (2 hours)**

Build the staff app's main screen showing active incidents in real time. Tapping an incident shows: crisis type, zone, Gemini's recommended action, and three buttons — **Acknowledge**, **On Scene**, **Resolved**. Each button tap updates the incident document's `staffResponse` field.

---

### Day 4 (Apr 25) — Google Maps + Evacuation Routing + Crowd Risk Engine

**Morning: Google Maps Evacuation Routing (3 hours)**

Enable Maps JavaScript API and Directions API in Google Cloud Console. In the admin dashboard, add a map panel next to the incident feed. When an incident is classified:

1. Draw a marker at the incident zone's coordinates (hardcode 4–5 zone coordinates for your demo hotel floor plan)
2. Call the Directions API from incident location to nearest exit point
3. Display the route on the map
4. For Fire incidents: exclude the exit nearest to the fire zone and route to the next one

On the Guest PWA, show the same map route on the classified incident screen with a "Follow this route to exit" label.

**Afternoon: Crowd Risk Score Engine (3 hours)**

On the dashboard's Crowd tab, build a risk score panel computed from:

```
riskScore = (densityLevel × 0.4) + (sosCount × 0.3) + (timeOfDayFactor × 0.2) + (weatherFactor × 0.1)
```

Build four sliders — Crowd Density, SOS Reports, Time of Day (night = high), Weather Severity. The score updates live as sliders move:

| Score | Label | Display |
|-------|-------|---------|
| 0–40 | Safe | Green |
| 41–70 | Watch | Amber |
| 71–90 | Alert | Orange |
| 91–100 | Emergency | Pulsing Red |

When score crosses 90, auto-trigger a simulated incident in Firestore.

---

### Day 5 (Apr 26) — Twilio SMS + Natural Hazard Mock + Incident Report

**Morning: Twilio SMS Fallback (2 hours)**

Sign up for Twilio trial. In a new Cloud Function triggered when an incident reaches severity 4 or 5, send an SMS to a hardcoded demo phone number:

```
NEXUS ALERT: [crisisType] at [zone]. Severity [level]/5.
Action: [recommendedAction]. Evacuate via [exit].
```

> During the demo, show this SMS arriving on a real phone. It's a 10-second moment that makes judges say "oh, it actually sends real messages."

**Afternoon: Natural Hazard Prediction Mock (3 hours)**

Add a "Natural Hazards" panel to the Hospitality and Crowd dashboards. Build a mock weather data feed — a Cloud Function that runs on schedule (every 5 minutes) and writes fake weather data to Firestore `hazards` document: `temperature`, `wind speed`, `rainfall`, `soil moisture`, and a computed `threatLevel` (none/watch/warning/emergency).

Add a "Simulate Flood Warning" button that sets the threat level to emergency and triggers a Gemini-generated evacuation advisory for a natural disaster scenario. This is your "prediction not reaction" differentiator moment.

**Evening: Gemini Incident Report (1 hour)**

On any resolved incident in the dashboard, add a "Generate Report" button. Call Gemini with the full incident data and ask it to generate a structured compliance report with sections:

- Incident Summary
- Timeline
- Response Actions
- Recommendations

Display in a full-screen modal with a print/download button.

---

### Day 6 (Apr 27) — Sector Module Polish + Education Tab + Full Demo Prep

**Morning: Education Module Shell (2 hours)**

Build the Education tab with:
- A campus zone map (simple SVG or styled grid of building blocks)
- A student roll-call panel showing fake student names with Safe/Unsafe/Unknown status (hardcode 20 students, toggle their status when an incident is active)
- A Hostel Night Mode toggle that adds a "Night Mode Active" banner and elevates any new incident to minimum severity 3

**Afternoon: IoT Sensor Simulation Panel (1 hour)**

Add a collapsible "Demo Controls" panel to the dashboard with sliders for: Smoke Level (%), Gas Level (ppm), Seismic Intensity, and Temperature. When Smoke crosses 70% or Gas crosses 500ppm, auto-create a Fire or Infrastructure incident in Firestore — feeding straight into your Gemini classification flow.

**Evening: Full Demo Rehearsal + Seed Data (3 hours)**

This is the most important session of the week.

1. Seed Firestore with 3 resolved past incidents so the dashboard looks like a live system
2. Write your 90-second demo script and run it end-to-end at least 4 times
3. Fix whatever breaks
4. **Record a backup video of the entire flow**

**Demo Script:**
1. Open dashboard (shows past incidents)
2. Open Guest PWA on phone → trigger fire SOS
3. Dashboard updates live
4. Gemini classifies in 3 seconds
5. FCM notification arrives on Flutter staff app
6. Map route appears
7. Multilingual alert shows on PWA
8. SMS arrives on demo phone
9. Switch to Crowd tab, drag density slider to 95, watch auto-escalation
10. Show Education roll-call
11. Click Generate Report → show compliance document

---

### Day 7 (Apr 28) — Submission Day

Morning is for final bug fixes only — no new features.

- Deploy Guest PWA and Admin Dashboard to Firebase Hosting
- Build the Flutter APK
- Write project description emphasising the modular Option B architecture
- Prepare slide deck with SDG alignment (SDG 3, 11, 16)
- **Submit before 6 PM**

---

### Feature Delivery Summary

| Feature | Day | Status |
|---------|-----|--------|
| Guest PWA SOS | 2 | ✅ Real |
| Real-time dashboard | 2 | ✅ Real |
| FCM push (Flutter) | 2 | ✅ Real |
| Gemini classification | 3 | ✅ Real |
| Multilingual alerts | 3 | ✅ Real |
| Flutter staff task app | 3 | ✅ Real |
| Google Maps routing | 4 | ✅ Real |
| Crowd risk score engine | 4 | ✅ Real |
| Twilio SMS fallback | 5 | ✅ Real |
| Natural hazard mock | 5 | 🎭 Simulated |
| Gemini incident report | 5 | ✅ Real |
| Education module | 6 | 🖼 UI Shell |
| IoT sensor simulation | 6 | 🎭 Simulated |

---

*NEXUS — Crisis Intelligence. Human Safety.*  
*Google Solution Challenge 2026 • Option B: One Core Platform + Sector Modules*
