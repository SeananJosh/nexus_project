import { useState } from "react";
import { sendSOS } from "./sos";
import "./GuestApp.css";
import EvacuationMap from "./EvacuationMap";

const CRISIS_TYPES = ["Fire", "Medical", "Security", "Infrastructure", "Natural Disaster"];
const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'Hindi' },
  { code: 'ar', name: 'Arabic' },
  { code: 'es', name: 'Spanish' }
];

const TRANSLATIONS = {
  en: {
    status_online: "Systems Online",
    all_clear: "ALL CLEAR",
    no_incidents: "No active incidents in your zone",
    voice_sos_tap: "Tap for Voice SOS",
    voice_sos_listening: "Listening... Speak your emergency",
    sos_hold: "Tap & Hold for 3 Seconds",
    room_number: "Location / Details",
    zone_floor: "Zone / Floor",
    incident_type: "Incident Type",
    pref_lang: "Preferred Language",
    emergency_call: "Emergency Call",
    share_location: "Share Location",
    medical_info: "Medical Info",
    report_hazard: "Report Hazard",
    your_zone: "Your Zone",
    footer_text: "NEXUS Crisis Response System v2.0",
    lang_info: "NEXUS handles communication in your language.",
    active_crisis: "ACTIVE CRISIS",
    help_on_way: "Help is on the way",
    detected_msg: "We have detected a {type} incident in your area.",
    ai_msg: "Our response team has been dispatched. Please stay calm and follow the emergency lights.",
    safety_tips: "Safety Instructions:",
    tip_ev: "Stay away from the elevators.",
    tip_stairs: "Use the stairs in Zone {zone}.",
    tip_ess: "Take only essential items.",
    cancel_sos: "Cancel SOS (False Alarm)",
    call_emergency: "Call Emergency",
    view_map: "View Evacuation Map",
    back_to_info: "Emergency Instructions",
    safe_zones: "Safe Zones Identified",
    smart_info: {
      Fire: { label: "Smoke Level / Floor", placeholder: "e.g. Heavy smoke, 3rd floor" },
      Medical: { label: "Patient Condition", placeholder: "e.g. Unconscious, bleeding" },
      Security: { label: "Threat Details", placeholder: "e.g. Armed person, 2 suspects" },
      Infrastructure: { label: "Damage Type", placeholder: "e.g. Gas leak, flooding" },
      "Natural Disaster": { label: "Current Hazard", placeholder: "e.g. Trapped, rising water" }
    }
  },
  hi: {
    status_online: "सिस्टम ऑनलाइन",
    all_clear: "सब ठीक है",
    no_incidents: "आपके क्षेत्र में कोई घटना नहीं है",
    voice_sos_tap: "वॉयस एसओएस के लिए टैप करें",
    voice_sos_listening: "सुन रहे हैं... अपनी आपात स्थिति बताएं",
    sos_hold: "3 सेकंड के लिए दबाकर रखें",
    room_number: "आपका विवरण",
    zone_floor: "ज़ोन / मंजिल",
    incident_type: "घटना का प्रकार",
    pref_lang: "पसंदीदा भाषा",
    emergency_call: "आपातकालीन कॉल",
    share_location: "स्थान साझा करें",
    medical_info: "चिकित्सा जानकारी",
    report_hazard: "खतरे की रिपोर्ट करें",
    your_zone: "आपका ज़ोन",
    footer_text: "NEXUS संकट प्रतिक्रिया प्रणाली v2.0",
    lang_info: "NEXUS आपकी भाषा में संचार संभालता है।",
    active_crisis: "सक्रिय संकट",
    help_on_way: "मदद रास्ते में है",
    detected_msg: "हमने आपके क्षेत्र में {type} घटना का पता लगाया है।",
    ai_msg: "हमारी प्रतिक्रिया टीम भेज दी गई है। कृपया शांत रहें और आपातकालीन बत्तियों का पालन करें।",
    safety_tips: "सुरक्षा निर्देश:",
    tip_ev: "लिफ्ट से दूर रहें।",
    tip_stairs: "ज़ोन {zone} में सीढ़ियों का उपयोग करें।",
    tip_ess: "केवल आवश्यक वस्तुएं ही लें।",
    cancel_sos: "एसओएस रद्द करें (गलत अलार्म)",
    call_emergency: "आपातकालीन कॉल करें",
    view_map: "निकासी मानचित्र देखें",
    back_to_info: "आपातकालीन निर्देश",
    safe_zones: "सुरक्षित क्षेत्र पहचाने गए",
    smart_info: {
      Fire: { label: "धुआं स्तर / मंजिल", placeholder: "जैसे भारी धुआं, तीसरी मंजिल" },
      Medical: { label: "रोगी की स्थिति", placeholder: "जैसे बेहोश, रक्तस्राव" },
      Security: { label: "खतरे का विवरण", placeholder: "जैसे हथियारबंद व्यक्ति, 2 संदिग्ध" },
      Infrastructure: { label: "क्षति का प्रकार", placeholder: "जैसे गैस रिसाव, बाढ़" },
      "Natural Disaster": { label: "वर्तमान खतरा", placeholder: "जैसे फंसे हुए, बढ़ता पानी" }
    }
  },
  ar: {
    status_online: "الأنظمة متصلة",
    all_clear: "الوضع آمن",
    no_incidents: "لا توجد حوادث نشطة في منطقتك",
    voice_sos_tap: "انقر لطلب نجدة صوتي",
    voice_sos_listening: "جاري الاستماع... اذكر حالة الطوارئ",
    sos_hold: "اضغط لمدة 3 ثوانٍ",
    room_number: "تفاصيل الحالة",
    zone_floor: "المنطقة / الطابق",
    incident_type: "نوع الحادث",
    pref_lang: "اللغة المفضلة",
    emergency_call: "اتصال طوارئ",
    share_location: "مشاركة الموقع",
    medical_info: "معلومات طبية",
    report_hazard: "الإبلاغ عن خطر",
    your_zone: "منطقتك",
    footer_text: "نظام نكسوس للاستجابة للأزمات v2.0",
    lang_info: "يتعامل نكسوس مع الاتصالات بلغتك.",
    active_crisis: "أزمة نشطة",
    help_on_way: "المساعدة في الطريق",
    detected_msg: "لقد اكتشفنا حادث {type} في منطقتك.",
    ai_msg: "تم إرسال فريق الاستجابة لدينا. يرجى البقاء هادئًا واتباع أضواء الطوارئ.",
    safety_tips: "تعليمات السلامة:",
    tip_ev: "ابعد عن المصاعد.",
    tip_stairs: "استخدم الدرج في المنطقة {zone}.",
    tip_ess: "خذ الأشياء الضرورية فقط.",
    cancel_sos: "إلغاء نداء الاستغاثة (إنذار كاذب)",
    call_emergency: "اتصل بالطوارئ",
    view_map: "عرض خريطة الإخلاء",
    back_to_info: "تعليمات الطوارئ",
    safe_zones: "تم تحديد المناطق الآمنة",
    smart_info: {
      Fire: { label: "مستوى الدخان / الطابق", placeholder: "مثال: دخان كثيف، الطابق الثالث" },
      Medical: { label: "حالة المريض", placeholder: "مثال: فقدان وعي، نزيف" },
      Security: { label: "تفاصيل التهديد", placeholder: "مثال: شخص مسلح، مشتربين" },
      Infrastructure: { label: "نوع الضرر", placeholder: "مثال: تسرب غاز، فيضان" },
      "Natural Disaster": { label: "الخطر الحالي", placeholder: "مثال: عالق، مياه مرتفعة" }
    }
  },
  es: {
    status_online: "Sistemas en línea",
    all_clear: "TODO DESPEJADO",
    no_incidents: "No hay incidentes activos en su zona",
    voice_sos_tap: "Toque para SOS de voz",
    voice_sos_listening: "Escuchando... diga su emergencia",
    sos_hold: "Mantenga presionado por 3 segundos",
    room_number: "Detalles del incidente",
    zone_floor: "Zona / Piso",
    incident_type: "Tipo de incidente",
    pref_lang: "Idioma preferido",
    emergency_call: "Llamada de emergencia",
    share_location: "Compartir ubicación",
    medical_info: "Información médica",
    report_hazard: "Reportar peligro",
    your_zone: "Su zona",
    footer_text: "Sistema de Respuesta NEXUS v2.0",
    lang_info: "NEXUS gestiona la comunicación en su idioma.",
    active_crisis: "CRISIS ACTIVA",
    help_on_way: "La ayuda está en camino",
    detected_msg: "Hemos detectado un incidente de {type} en su área.",
    ai_msg: "Nuestro equipo de respuesta ha sido enviado. Por favor, mantenga la calma y siga las luces de emergencia.",
    safety_tips: "Instrucciones de seguridad:",
    tip_ev: "Manténgase alejado de los ascensores.",
    tip_stairs: "Use las escaleras en la Zona {zone}.",
    tip_ess: "Lleve solo lo esencial.",
    cancel_sos: "Cancelar SOS (Falsa alarma)",
    call_emergency: "Llamar a Emergencias",
    view_map: "Ver mapa de evacuación",
    back_to_info: "Instrucciones de emergencia",
    safe_zones: "Zonas seguras identificadas",
    smart_info: {
      Fire: { label: "Nivel de humo / Piso", placeholder: "ej. Humo denso, piso 3" },
      Medical: { label: "Estado del paciente", placeholder: "ej. Inconsciente, sangrado" },
      Security: { label: "Detalles de la amenaza", placeholder: "ej. Persona armada, 2 sospechosos" },
      Infrastructure: { label: "Tipo de daño", placeholder: "ej. Fuga de gas, inundación" },
      "Natural Disaster": { label: "Peligro actual", placeholder: "ej. Atrapado, subida de agua" }
    }
  }
};

function App() {
  const [room, setRoom] = useState("");
  const [zone, setZone] = useState("A");
  const [type, setType] = useState("Fire");
  const [language, setLanguage] = useState("en");
  const [isSending, setIsSending] = useState(false);
  const [sosSent, setSosSent] = useState(false);
  const [currentIncident, setCurrentIncident] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [viewMap, setViewMap] = useState(false);

  const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  // Mock data for demo
  const userLocation = { lat: 28.6139, lng: 77.2090 };
  const safeZones = [
    { name: "Safe Zone A - Main Park", location: { lat: 28.6145, lng: 77.2095 } },
    { name: "Safe Zone B - North Ground", location: { lat: 28.6130, lng: 77.2085 } }
  ];

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const handleSOS = async () => {
    const smartLabel = t.smart_info[type]?.label || "Details";
    if (!room) {
      alert(`Please enter your ${smartLabel.toLowerCase()}.`);
      return;
    }

    setIsSending(true);
    const incidentData = {
      type,
      zone,
      roomNumber: room,
      reportedBy: "guest",
      language,
      timestamp: new Date(),
      status: "pending",
      voiceTranscript: transcript
    };
    
    setCurrentIncident(incidentData);
    await sendSOS(incidentData);
    setIsSending(false);
    setSosSent(true);
  };

  const handleAction = (action) => {
    console.log(`Action Triggered: ${action}`);
    switch(action) {
      case 'call': 
        window.location.href = "tel:112"; // Standard emergency number
        break;
      case 'share': 
        navigator.geolocation.getCurrentPosition((pos) => {
          alert(`Location shared: ${pos.coords.latitude}, ${pos.coords.longitude}`);
        });
        break;
      case 'medical': 
        alert("Displaying your pre-saved emergency medical ID for responders...");
        break;
      case 'hazard':
        alert("Opening hazard reporting form...");
        break;
      default: break;
    }
  };

  const startVoiceSOS = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Speech recognition not supported in this browser.");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = language === 'en' ? 'en-US' : language;
    recognition.onstart = () => setIsRecording(true);
    recognition.onresult = (event) => {
      const result = event.results[0][0].transcript;
      setTranscript(result);
      if (result.toLowerCase().includes("fire")) setType("Fire");
      if (result.toLowerCase().includes("heart") || result.toLowerCase().includes("doctor")) setType("Medical");
    };
    recognition.onend = () => setIsRecording(false);
    recognition.start();
  };

  if (sosSent) {
    return (
      <div className="pwa-container status-container">
        <div className="crisis-header">
          <h2>🚨 {t.active_crisis}</h2>
          <p>Level 4 — {type}</p>
        </div>

        <div className="pulse-loader"></div>
        <div style={{ textAlign: 'center', padding: '0 24px' }}>
          <h1 className="logo">NEXUS</h1>
          <h2>{t.help_on_way}</h2>
          <div className="status-badge">
            STATUS: {currentIncident?.status?.toUpperCase() || 'SEARCHING'}
          </div>
        </div>
        
        <div className="reassurance-card">
          <p>{t.detected_msg.replace('{type}', type)}</p>
          <p className="ai-msg">"{t.ai_msg}"</p>
        </div>

        <div className="safety-tips">
          <label>{t.safety_tips}</label>
          <ul>
            <li>{t.tip_ev}</li>
            <li>{t.tip_stairs.replace('{zone}', zone)}</li>
            <li>{t.tip_ess}</li>
          </ul>
        </div>

        <div className="crisis-actions">
          {!viewMap ? (
            <>
               <button className="view-map-btn" onClick={() => setViewMap(true)}>
                🗺️ {t.view_map}
              </button>
              <button className="emergency-call-btn" onClick={() => handleAction('call')}>
                📞 {t.call_emergency}
              </button>
            </>
          ) : (
            <button className="cancel-btn" onClick={() => setViewMap(false)}>
               ⬅️ {t.back_to_info}
            </button>
          )}
          <button 
            className="cancel-btn"
            onClick={() => {
              setSosSent(false);
              setCurrentIncident(null);
              setViewMap(false);
            }}
            style={{ margin: 0 }}
          >
            {t.cancel_sos}
          </button>
        </div>

        {viewMap && (
           <div className="map-overlay-container">
             <div className="map-legend">
                <span className="dot safe"></span> {t.safe_zones}
             </div>
             <EvacuationMap 
               googleMapsApiKey={googleMapsApiKey}
               userLocation={userLocation}
               safeZones={safeZones}
             />
             <div className="navigation-status">
                <div className="status-indicator-mini">📡 NAVIGATION ACTIVE</div>
                <p>Follow the red path to the nearest safe zone.</p>
             </div>
           </div>
        )}
      </div>
    );
  }

  return (
    <div className="pwa-container">
      <div className="top-bar">
        <div className="logo">NEXUS</div>
        <div className="status-online">{t.status_online}</div>
      </div>

      <div className="status-section clear">
        <div className="status-label safe">{t.all_clear}</div>
        <div className="status-sublabel">{t.no_incidents}</div>
      </div>

      <div className="pwa-main">
        <div className="voice-sos-section" onClick={startVoiceSOS}>
           <div className={`mic-btn ${isRecording ? 'recording' : ''}`}>🎤</div>
           <p>{isRecording ? t.voice_sos_listening : t.voice_sos_tap}</p>
           {transcript && <p className="transcript">"{transcript}"</p>}
        </div>

        <div className="sos-section">
          <button
            className="sos-button"
            onClick={handleSOS}
            disabled={isSending}
          >
            {isSending ? "..." : "SOS"}
          </button>
          <div className="sos-caption">{t.sos_hold}</div>
        </div>

        <div className="input-group">
          <label>{t.smart_info[type]?.label || "Details"}</label>
          <input
            type="text"
            placeholder={t.smart_info[type]?.placeholder || "e.g. 302"}
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />
        </div>

        <div className="input-row">
          <div className="input-group">
            <label>{t.zone_floor}</label>
            <select value={zone} onChange={(e) => setZone(e.target.value)}>
              <option>A</option>
              <option>B</option>
              <option>C</option>
              <option>D</option>
            </select>
          </div>

          <div className="input-group">
            <label>{t.incident_type}</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              {CRISIS_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div className="input-group">
          <label>{t.pref_lang}</label>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
          </select>
        </div>

        <div className="quick-actions">
          <button className="quick-action-tile" onClick={() => handleAction('call')}>
            <span className="icon">📞</span>
            <span className="tile-label">{t.emergency_call}</span>
          </button>
          <button className="quick-action-tile" onClick={() => handleAction('share')}>
            <span className="icon">📍</span>
            <span className="tile-label">{t.share_location}</span>
          </button>
          <button className="quick-action-tile" onClick={() => handleAction('medical')}>
            <span className="icon">🏥</span>
            <span className="tile-label">{t.medical_info}</span>
          </button>
          <button className="quick-action-tile" onClick={() => handleAction('hazard')}>
            <span className="icon">📋</span>
            <span className="tile-label">{t.report_hazard}</span>
          </button>
        </div>
      </div>

      <div className="zone-indicator">
        <div className="zone-label">{t.your_zone}: Lobby {zone}</div>
        <div className="zone-updated">Last Updated: 2 min ago</div>
      </div>

      <div className="lang-indicator">
        {t.lang_info}
      </div>

      <div className="nexus-footer">
        {t.footer_text}
      </div>
    </div>
  );
}

export default App;