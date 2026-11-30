// EduBridge prototype: multilingual, local keyword-based demo feedback.
// Important: This prototype uses transparent keyword matching, not a generative-AI assessment.

const $ = (selector) => document.querySelector(selector);

const answerBox = $("#answer");
const micButton = $("#micButton");
const micStatus = $("#micStatus");
const wave = $("#wave");
const languageSelect = $("#language");
const wordCount = $("#wordCount");

const LANGUAGE = {
  en: "en-IN",
  ta: "ta-IN",
  hi: "hi-IN"
};

function currentLanguage() {
  const value = languageSelect?.value || LANGUAGE.en;
  if (value.toLowerCase().startsWith("ta")) return "ta";
  if (value.toLowerCase().startsWith("hi")) return "hi";
  return "en";
}

const translations = {
  en: {
    words: "words",
    word: "word",
    ready: "Ready to learn!",
    listening: "Listening… speak naturally",
    hearing: "Hearing: ",
    recordingEnded: "Recording ended. Review your transcript.",
    micDenied: "Microphone permission denied. You can type your answer instead.",
    noSpeech: "No speech detected. Try again or type your answer.",
    network: "Speech recognition service unavailable. Use typed input for this demo.",
    noMic: "No microphone found. Try typed input.",
    recognitionUnsupported: "Speech recognition isn't supported in this browser. Please type your answer.",
    micStartFailed: "Couldn't start the microphone. Please try again or type.",
    speechUnsupported: "Speech output isn't supported here.",
    speechFailed: "Voice playback failed. Check browser language support or type your answer.",
    reading: "Reading prompt aloud...",
    prompt: "Explain how plants prepare their food in your own words.",
    clearStatus: "Tap the microphone and start speaking",
    noAnswer: "Please speak or type an explanation first.",
    excellent: "Excellent explanation!",
    good: "Good start—let's improve it.",
    starting: "A starting point for learning.",
    analysis: (found, total) => `Demo analysis found ${found} of ${total} key ideas in your explanation. This is a local keyword check, not an AI assessment.`,
    emptyUnderstood: "Try adding a detail in your next explanation.",
    allCovered: "You covered all demo concepts!",
    followupHint: "Add an answer first, or use the hint below.",
    followupPassed: "Nice attempt! Your answer includes a relevant idea. Try explaining it in a complete sentence next time.",
    followupTry: (label) => `Hint: Think about this key idea — ${label}. You can revise your answer and try again.`,
    checkFollowup: "Check follow-up answer",
    finishLesson: "Finish lesson",
    report: (found, total) => `You identified ${found} of ${total} key ideas during this demo session. This report is based on local keyword matching and should be treated as a practice aid.`,
    revisionEmpty: "Review the full lesson once to reinforce your knowledge.",
    nextStep: (labels) => `Try explaining photosynthesis again and include: ${labels}.`,
    nextStepAll: "Try explaining photosynthesis to a friend without looking at your notes.",
    understood: "Key ideas you mentioned",
    missing: "Ideas to explore next",
    revision: "Revision suggestions",
    languageReading: "Reading in English..."
  },
  ta: {
    words: "சொற்கள்",
    word: "சொல்",
    ready: "கற்கத் தயாராகுங்கள்!",
    listening: "கேட்கிறேன்… இயல்பாகப் பேசுங்கள்",
    hearing: "கேட்கிறது: ",
    recordingEnded: "பதிவு முடிந்தது. உங்கள் உரையைச் சரிபார்க்கவும்.",
    micDenied: "மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. பதிலைத் தட்டச்சு செய்யலாம்.",
    noSpeech: "பேச்சு கேட்கப்படவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்.",
    network: "பேச்சு அறிதல் சேவை கிடைக்கவில்லை. இந்த மாதிரியில் தட்டச்சு செய்து பயன்படுத்தவும்.",
    noMic: "மைக்ரோஃபோன் இல்லை. பதிலைத் தட்டச்சு செய்யவும்.",
    recognitionUnsupported: "இந்த உலாவியில் பேச்சு அறிதல் ஆதரிக்கப்படவில்லை. பதிலைத் தட்டச்சு செய்யவும்.",
    micStartFailed: "மைக்ரோஃபோனைத் தொடங்க முடியவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்.",
    speechUnsupported: "இந்த உலாவியில் குரல் வாசிப்பு ஆதரிக்கப்படவில்லை.",
    speechFailed: "குரல் வாசிப்பு தோல்வியடைந்தது. உலாவியின் மொழி ஆதரவைச் சரிபார்க்கவும் அல்லது தட்டச்சு செய்யவும்.",
    reading: "கேள்வி குரலில் வாசிக்கப்படுகிறது...",
    prompt: "தாவரங்கள் தங்களுடைய உணவை எவ்வாறு தயாரிக்கின்றன என்பதை உங்கள் சொந்த வார்த்தைகளில் விளக்குங்கள்.",
    clearStatus: "மைக்ரோஃபோனைத் தொட்டு பேசத் தொடங்குங்கள்",
    noAnswer: "முதலில் பேசவும் அல்லது உங்கள் விளக்கத்தைத் தட்டச்சு செய்யவும்.",
    excellent: "மிகச் சிறந்த விளக்கம்!",
    good: "நல்ல தொடக்கம் — இன்னும் மேம்படுத்தலாம்.",
    starting: "கற்றலுக்கான நல்ல தொடக்கம்.",
    analysis: (found, total) => `உங்கள் விளக்கத்தில் ${total} முக்கிய கருத்துகளில் ${found} கருத்துகள் கண்டறியப்பட்டன. இது உள்ளகச் சொல் பொருத்தச் சோதனை மட்டுமே; AI மதிப்பீடு அல்ல.`,
    emptyUnderstood: "அடுத்த விளக்கத்தில் மேலும் ஒரு விவரத்தைச் சேர்க்க முயற்சிக்கவும்.",
    allCovered: "இந்த மாதிரியின் அனைத்து கருத்துகளையும் குறிப்பிட்டுள்ளீர்கள்!",
    followupHint: "முதலில் பதிலை எழுதுங்கள் அல்லது கீழே உள்ள குறிப்பைப் பயன்படுத்துங்கள்.",
    followupPassed: "நல்ல முயற்சி! உங்கள் பதிலில் தொடர்புடைய கருத்து உள்ளது. அடுத்த முறை முழுமையான வாக்கியமாக விளக்க முயற்சிக்கவும்.",
    followupTry: (label) => `குறிப்பு: இந்த முக்கிய கருத்தைப் பற்றி சிந்தியுங்கள் — ${label}. பதிலைத் திருத்தி மீண்டும் முயற்சிக்கலாம்.`,
    checkFollowup: "தொடர்க் கேள்வி பதிலைச் சரிபார்க்கவும்",
    finishLesson: "பாடத்தை முடிக்கவும்",
    report: (found, total) => `இந்த மாதிரி அமர்வில் ${total} முக்கிய கருத்துகளில் ${found} கருத்துகளை நீங்கள் குறிப்பிட்டுள்ளீர்கள். இது உள்ளகச் சொல் பொருத்தத்தின் அடிப்படையிலான பயிற்சி அறிக்கை மட்டுமே.`,
    revisionEmpty: "அறிவை உறுதிப்படுத்த முழுப் பாடத்தையும் மீண்டும் ஒருமுறை படிக்கவும்.",
    nextStep: (labels) => `ஒளிச்சேர்க்கையை மீண்டும் விளக்கி, இவற்றையும் சேர்க்கவும்: ${labels}.`,
    nextStepAll: "குறிப்புகளைப் பார்க்காமல் ஒளிச்சேர்க்கையை நண்பருக்கு விளக்கிப் பாருங்கள்.",
    understood: "நீங்கள் குறிப்பிட்ட முக்கிய கருத்துகள்",
    missing: "அடுத்து கற்றுக்கொள்ள வேண்டியவை",
    revision: "மீள்பார்வை பரிந்துரைகள்",
    languageReading: "தமிழில் வாசிக்கப்படுகிறது..."
  },
  hi: {
    words: "शब्द",
    word: "शब्द",
    ready: "सीखने के लिए तैयार!",
    listening: "सुन रहा है… स्वाभाविक रूप से बोलें",
    hearing: "सुन रहा है: ",
    recordingEnded: "रिकॉर्डिंग समाप्त हुई। अपना लिखा हुआ उत्तर जाँचें।",
    micDenied: "माइक्रोफ़ोन की अनुमति नहीं मिली। आप उत्तर टाइप कर सकते हैं।",
    noSpeech: "कोई आवाज़ नहीं मिली। फिर से कोशिश करें या टाइप करें।",
    network: "वाक् पहचान सेवा उपलब्ध नहीं है। इस डेमो के लिए उत्तर टाइप करें।",
    noMic: "माइक्रोफ़ोन नहीं मिला। उत्तर टाइप करें।",
    recognitionUnsupported: "इस ब्राउज़र में वाक् पहचान उपलब्ध नहीं है। कृपया उत्तर टाइप करें।",
    micStartFailed: "माइक्रोफ़ोन शुरू नहीं हो सका। फिर से कोशिश करें या टाइप करें।",
    speechUnsupported: "यहाँ आवाज़ में पढ़ने की सुविधा उपलब्ध नहीं है।",
    speechFailed: "आवाज़ में पढ़ना विफल हुआ। ब्राउज़र की भाषा सुविधा जाँचें या टाइप करें।",
    reading: "प्रश्न पढ़ा जा रहा है...",
    prompt: "अपने शब्दों में समझाइए कि पौधे अपना भोजन कैसे बनाते हैं।",
    clearStatus: "माइक्रोफ़ोन दबाएँ और बोलना शुरू करें",
    noAnswer: "पहले बोलकर या टाइप करके अपना उत्तर दें।",
    excellent: "बहुत बढ़िया व्याख्या!",
    good: "अच्छी शुरुआत—इसे और बेहतर बनाते हैं।",
    starting: "सीखने की अच्छी शुरुआत।",
    analysis: (found, total) => `आपके उत्तर में ${total} मुख्य विचारों में से ${found} मिले। यह स्थानीय शब्द-मिलान जाँच है, AI मूल्यांकन नहीं।`,
    emptyUnderstood: "अगली बार अपने उत्तर में एक और जानकारी जोड़ें।",
    allCovered: "आपने डेमो के सभी मुख्य विचार बताए!",
    followupHint: "पहले उत्तर लिखें या नीचे दिए संकेत का उपयोग करें।",
    followupPassed: "अच्छा प्रयास! आपके उत्तर में एक संबंधित विचार है। अगली बार पूरा वाक्य बनाकर समझाएँ।",
    followupTry: (label) => `संकेत: इस मुख्य विचार के बारे में सोचें — ${label}। उत्तर में सुधार करके फिर कोशिश करें।`,
    checkFollowup: "अगले प्रश्न का उत्तर जाँचें",
    finishLesson: "पाठ समाप्त करें",
    report: (found, total) => `इस डेमो सत्र में आपने ${total} मुख्य विचारों में से ${found} बताए। यह रिपोर्ट स्थानीय शब्द-मिलान पर आधारित अभ्यास सहायता है।`,
    revisionEmpty: "अपनी समझ मजबूत करने के लिए पूरा पाठ एक बार फिर पढ़ें।",
    nextStep: (labels) => `प्रकाश संश्लेषण को फिर से समझाएँ और ये बातें शामिल करें: ${labels}।`,
    nextStepAll: "बिना नोट्स देखे किसी मित्र को प्रकाश संश्लेषण समझाने की कोशिश करें।",
    understood: "आपके बताए मुख्य विचार",
    missing: "आगे जानने योग्य बातें",
    revision: "दोहराने के सुझाव",
    languageReading: "हिंदी में पढ़ा जा रहा है..."
  }
};

const concepts = [
  {
    key: "sunlight",
    labels: {
      en: "Sunlight provides energy",
      ta: "சூரிய ஒளி ஆற்றலை வழங்குகிறது",
      hi: "सूर्य का प्रकाश ऊर्जा देता है"
    },
    terms: [
      "sunlight", "sun light", "light", "sun",
      "சூரிய ஒளி", "ஒளி", "சூரியன்",
      "सूर्य का प्रकाश", "धूप", "सूरज की रोशनी"
    ]
  },
  {
    key: "water",
    labels: {
      en: "Water is absorbed by roots",
      ta: "வேர்கள் நீரை உறிஞ்சுகின்றன",
      hi: "जड़ें पानी सोखती हैं"
    },
    terms: [
      "water", "roots", "root",
      "நீர்", "தண்ணீர்", "வேர்கள்", "வேர்",
      "पानी", "जल", "जड़", "जड़ें"
    ]
  },
  {
    key: "carbon",
    labels: {
      en: "Carbon dioxide enters through leaves",
      ta: "இலைகள் கார்பன் டை ஆக்சைடை எடுத்துக்கொள்கின்றன",
      hi: "पत्तियाँ कार्बन डाइऑक्साइड लेती हैं"
    },
    terms: [
      "carbon dioxide", "co2", "carbon",
      "கார்பன் டை ஆக்சைடு", "கரியமில வாயு",
      "कार्बन डाइऑक्साइड", "कार्बन", "co₂"
    ]
  },
  {
    key: "chlorophyll",
    labels: {
      en: "Chlorophyll captures light energy",
      ta: "குளோரோபில் ஒளி ஆற்றலைப் பிடிக்கிறது",
      hi: "क्लोरोफिल प्रकाश ऊर्जा को جذب करता है"
    },
    terms: [
      "chlorophyll", "குளோரோபில்", "பச்சையம்",
      "क्लोरोफिल", "हरितलवक"
    ]
  },
  {
    key: "food",
    labels: {
      en: "Plants produce glucose / food",
      ta: "தாவரங்கள் குளுக்கோஸ் / உணவை உருவாக்குகின்றன",
      hi: "पौधे ग्लूकोज़ / भोजन बनाते हैं"
    },
    terms: [
      "glucose", "sugar", "food",
      "குளுக்கோஸ்", "சர்க்கரை", "உணவு",
      "ग्लूकोज़", "ग्लूकोज", "शर्करा", "भोजन", "खाना"
    ]
  },
  {
    key: "oxygen",
    labels: {
      en: "Oxygen is released",
      ta: "ஆக்சிஜன் வெளியிடப்படுகிறது",
      hi: "ऑक्सीजन बाहर निकलती है"
    },
    terms: [
      "oxygen", "o2", "ஆக்சிஜன்", "பிராணவாயு",
      "ऑक्सीजन", "o₂"
    ]
  }
];

const followupQuestions = {
  sunlight: {
    en: "Why is sunlight important for photosynthesis?",
    ta: "ஒளிச்சேர்க்கைக்கு சூரிய ஒளி ஏன் முக்கியமானது?",
    hi: "प्रकाश संश्लेषण के लिए सूर्य का प्रकाश क्यों ज़रूरी है?"
  },
  water: {
    en: "How does water reach the plant's leaves?",
    ta: "நீர் எவ்வாறு தாவரத்தின் இலைகளைச் சென்றடைகிறது?",
    hi: "पानी पौधे की पत्तियों तक कैसे पहुँचता है?"
  },
  carbon: {
    en: "Which gas do plants take in from the air?",
    ta: "தாவரங்கள் காற்றிலிருந்து எந்த வாயுவை எடுத்துக்கொள்கின்றன?",
    hi: "पौधे हवा से कौन-सी गैस लेते हैं?"
  },
  chlorophyll: {
    en: "What substance in leaves captures light energy?",
    ta: "இலைகளில் ஒளி ஆற்றலைப் பிடிக்கும் பொருள் எது?",
    hi: "पत्तियों में कौन-सा पदार्थ प्रकाश ऊर्जा को ग्रहण करता है?"
  },
  food: {
    en: "What food do plants make during photosynthesis?",
    ta: "ஒளிச்சேர்க்கையின் போது தாவரங்கள் எந்த உணவை உருவாக்குகின்றன?",
    hi: "प्रकाश संश्लेषण के दौरान पौधे कौन-सा भोजन बनाते हैं?"
  },
  oxygen: {
    en: "What gas is released during photosynthesis?",
    ta: "ஒளிச்சேர்க்கையின் போது எந்த வாயு வெளியிடப்படுகிறது?",
    hi: "प्रकाश संश्लेषण के दौरान कौन-सी गैஸ் बाहर निकलती है?"
  }
};

let recognition = null;
let isRecording = false;
let currentEvaluation = null;
let followupConcept = null;
let followupComplete = false;
let sessionAttempts = 0;

function t(key, ...args) {
  const value = translations[currentLanguage()][key];
  return typeof value === "function" ? value(...args) : (value ?? key);
}

function conceptLabel(concept) {
  return concept.labels[currentLanguage()] || concept.labels.en;
}

function updateWordCount() {
  const count = answerBox.value.trim().split(/\s+/).filter(Boolean).length;
  wordCount.textContent = `${count} ${count === 1 ? t("word") : t("words")}`;
}

answerBox.addEventListener("input", updateWordCount);

function setRecording(active, message) {
  isRecording = active;
  micButton.classList.toggle("recording", active);
  wave.classList.toggle("active", active);
  micStatus.textContent = message;
  micButton.setAttribute("aria-label", active ? "Stop voice input" : "Start voice input");
}

function createSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return null;

  const engine = new SpeechRecognition();
  engine.lang = languageSelect.value;
  engine.continuous = false;
  engine.interimResults = true;
  engine.maxAlternatives = 1;

  engine.onstart = () => setRecording(true, t("listening"));

  engine.onresult = (event) => {
    let finalText = "";
    let interimText = "";

    for (let index = event.resultIndex; index < event.results.length; index++) {
      const transcript = event.results[index][0].transcript;
      if (event.results[index].isFinal) finalText += transcript;
      else interimText += transcript;
    }

    if (finalText) {
      answerBox.value = (answerBox.value + " " + finalText).trim();
    }
    if (interimText) micStatus.textContent = t("hearing") + interimText;
    updateWordCount();
  };

  engine.onerror = (event) => {
    const messages = {
      "not-allowed": t("micDenied"),
      "no-speech": t("noSpeech"),
      "network": t("network"),
      "audio-capture": t("noMic")
    };
    setRecording(false, messages[event.error] || t("micStartFailed"));
  };

  engine.onend = () => {
    if (isRecording) setRecording(false, t("recordingEnded"));
  };

  return engine;
}

micButton.addEventListener("click", () => {
  if (isRecording && recognition) {
    recognition.stop();
    return;
  }

  recognition = createSpeechRecognition();
  if (!recognition) {
    setRecording(false, t("recognitionUnsupported"));
    answerBox.focus();
    return;
  }

  try {
    recognition.start();
  } catch (error) {
    setRecording(false, t("micStartFailed"));
  }
});

languageSelect.addEventListener("change", () => {
  if (recognition && isRecording) {
    recognition.stop();
  }
  updateWordCount();

  // Update the visible status in the selected language.
  micStatus.textContent = t("clearStatus");

  // If a result is already visible, refresh its language-specific labels.
  if (currentEvaluation) {
    showFeedback(currentEvaluation, true);
  }
});

const learningPrompts = {
  en: "Explain how plants prepare their food in your own words.",
  ta: "தாவரங்கள் தங்களுடைய உணவை எவ்வாறு தயாரிக்கின்றன என்பதை உங்கள் சொந்த வார்த்தைகளில் விளக்குங்கள்.",
  hi: "अपने शब्दों में समझाइए कि पौधे अपना भोजन कैसे बनाते हैं।"
};

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    micStatus.textContent = t("speechUnsupported");
    return;
  }

  window.speechSynthesis.cancel();

  const selectedLanguage = languageSelect.value;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = selectedLanguage;
  utterance.rate = 0.9;
  utterance.pitch = 1;

  const speakWhenReady = () => {
    const voices = window.speechSynthesis.getVoices();
    const languagePrefix = selectedLanguage.toLowerCase().split("-")[0];
    const selectedVoice = voices.find(
      voice => voice.lang.toLowerCase() === selectedLanguage.toLowerCase()
    ) || voices.find(
      voice => voice.lang.toLowerCase().startsWith(languagePrefix)
    );

    if (selectedVoice) utterance.voice = selectedVoice;

    utterance.onstart = () => {
      micStatus.textContent = t("reading");
    };
    utterance.onend = () => {
      micStatus.textContent = t("ready");
    };
    utterance.onerror = () => {
      micStatus.textContent = t("speechFailed");
    };

    window.speechSynthesis.speak(utterance);
  };

  if (window.speechSynthesis.getVoices().length === 0) {
    const onVoicesChanged = () => {
      window.speechSynthesis.removeEventListener("voiceschanged", onVoicesChanged);
      speakWhenReady();
    };
    window.speechSynthesis.addEventListener("voiceschanged", onVoicesChanged);
    // Avoid waiting indefinitely on browsers that do not fire voiceschanged.
    window.setTimeout(() => {
      window.speechSynthesis.removeEventListener("voiceschanged", onVoicesChanged);
      if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
        speakWhenReady();
      }
    }, 700);
  } else {
    speakWhenReady();
  }
}

$("#readPrompt").addEventListener("click", () => {
  speakText(learningPrompts[currentLanguage()]);
});

$("#clearAnswer").addEventListener("click", () => {
  answerBox.value = "";
  updateWordCount();
  answerBox.focus();
});

function normalizeText(text) {
  return text.toLowerCase()
    .replace(/[.,!?;:()[\]{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function evaluateExplanation(text) {
  const normalized = normalizeText(text);
  const found = concepts.filter((concept) =>
    concept.terms.some((term) => normalized.includes(term.toLowerCase()))
  );
  const missing = concepts.filter((concept) => !found.includes(concept));
  const score = Math.round((found.length / concepts.length) * 100);
  return { found, missing, score, normalized };
}

function chooseFollowup(missing) {
  if (!missing.length) return null;
  const first = missing[0];
  return {
    concept: first,
    question: followupQuestions[first.key][currentLanguage()]
  };
}

function renderList(element, items, emptyMessage) {
  element.innerHTML = "";

  if (!items.length) {
    const li = document.createElement("li");
    li.textContent = emptyMessage;
    element.appendChild(li);
    return;
  }

  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = conceptLabel(item);
    element.appendChild(li);
  });
}

function showFeedback(result, preserveFollowup = false) {
  currentEvaluation = result;
  if (!preserveFollowup) sessionAttempts += 1;

  $("#feedback").classList.remove("hidden");
  $("#score").textContent = result.found.length;
  $("#feedbackTitle").textContent =
    result.score >= 80 ? t("excellent") :
    result.score >= 50 ? t("good") : t("starting");

  $("#feedbackMessage").textContent = t("analysis", result.found.length, concepts.length);

  renderList($("#understoodList"), result.found, t("emptyUnderstood"));
  renderList($("#missingList"), result.missing, t("allCovered"));

  if (!preserveFollowup) {
    followupConcept = chooseFollowup(result.missing);
    followupComplete = false;
    $("#followupResult").classList.add("hidden");
    $("#followupAnswer").value = "";
  } else if (followupConcept) {
    followupConcept.question = followupQuestions[followupConcept.concept.key][currentLanguage()];
  }

  if (followupConcept) {
    $("#followupQuestion").textContent = followupConcept.question;
    $("#followupCard").classList.remove("hidden");
    $("#finalReport").classList.add("hidden");
    $("#submitFollowup").textContent = followupComplete ? t("finishLesson") : t("checkFollowup");
  } else {
    $("#followupCard").classList.add("hidden");
    createReport(result);
  }

  $("#feedback").scrollIntoView({ behavior: "smooth", block: "start" });
}

$("#analyzeButton").addEventListener("click", () => {
  const text = answerBox.value.trim();
  if (!text) {
    micStatus.textContent = t("noAnswer");
    answerBox.focus();
    return;
  }
  showFeedback(evaluateExplanation(text));
});

function checkFollowupAnswer() {
  const response = $("#followupAnswer").value.trim();

  if (!response) {
    $("#followupResult").textContent = t("followupHint");
    $("#followupResult").classList.remove("hidden");
    return;
  }

  const concept = followupConcept.concept;
  const normalized = normalizeText(response);
  const matched = concept.terms.some((term) => normalized.includes(term.toLowerCase()));

  const extraMatches = {
    carbon: /gas|air|leaves|stomata|வாயு|காற்று|இலை|வாயுக்கள்|गैस|हवा|पत्ती|रंध्र/.test(normalized),
    water: /stem|xylem|transport|move|தண்டு|சைலம்|கடத்த|செல்|तना|जाइलम|पहुँच|ले जाना/.test(normalized),
    sunlight: /energy|ஒளி|ஆற்றல்|ऊर्जा|प्रकाश/.test(normalized),
    chlorophyll: /green|இலை|பச்சை|हरा|पत्ती|प्रकाश/.test(normalized),
    food: /make|produce|உருவாக்க|தயாரி|बनाते|बनाना|भोजन/.test(normalized),
    oxygen: /release|வெளியிட|வெளியே|छोड़|निकल|बाहर/.test(normalized)
  };

  const passed = matched || Boolean(extraMatches[concept.key]);
  const resultBox = $("#followupResult");

  resultBox.textContent = passed
    ? t("followupPassed")
    : t("followupTry", conceptLabel(concept).toLowerCase());

  resultBox.classList.remove("hidden");
  followupComplete = passed;
  $("#submitFollowup").textContent = passed ? t("finishLesson") : t("checkFollowup");
}

$("#submitFollowup").addEventListener("click", () => {
  if (followupComplete) {
    finishLesson();
  } else {
    checkFollowupAnswer();
  }
});

function finishLesson() {
  const revised = [...currentEvaluation.found];

  if (followupConcept && followupComplete && !revised.includes(followupConcept.concept)) {
    revised.push(followupConcept.concept);
  }

  const remaining = concepts.filter((concept) => !revised.includes(concept));
  createReport({
    found: revised,
    missing: remaining,
    score: Math.round((revised.length / concepts.length) * 100)
  });
}

function createReport(result) {
  $("#followupCard").classList.add("hidden");
  $("#finalReport").classList.remove("hidden");
  $("#reportSummary").textContent = t("report", result.found.length, concepts.length);
  renderList($("#revisionList"), result.missing, t("revisionEmpty"));

  $("#nextStep").textContent = result.missing.length
    ? t("nextStep", result.missing.map(conceptLabel).join(", "))
    : t("nextStepAll");
}

function resetSession() {
  if (recognition && isRecording) recognition.stop();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();

  answerBox.value = "";
  $("#followupAnswer").value = "";
  $("#feedback").classList.add("hidden");
  $("#followupCard").classList.add("hidden");
  $("#followupResult").classList.add("hidden");
  $("#finalReport").classList.add("hidden");

  $("#submitFollowup").textContent = t("checkFollowup");
  currentEvaluation = null;
  followupConcept = null;
  followupComplete = false;
  sessionAttempts = 0;

  updateWordCount();
  setRecording(false, t("clearStatus"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

$("#resetButton").addEventListener("click", resetSession);
$("#newLesson").addEventListener("click", resetSession);

// Initial UI state.
updateWordCount();
micStatus.textContent = t("clearStatus");
