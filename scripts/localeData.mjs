const foods = {
  north: "dal-chawal · roti-sabzi · lassi",
  south: "idli · sambhar · rasam",
  east: "fish curry · mishti doi",
  west: "dhokla · thepla · chaas"
};

const makeLocale = (p) => ({
  app: { name: p.app },
  nav: {
    home: p.nav.home,
    quiz: p.nav.quiz,
    tracker: p.nav.tracker,
    androgen: p.nav.androgen,
    care: p.nav.care,
    chat: p.nav.chat
  },
  header: {
    titles: p.titles,
    switchLight: p.header.switchLight,
    switchDark: p.header.switchDark,
    settings: p.settings.title,
    language: p.settings.language
  },
  common: p.common,
  disclaimer: p.disclaimer,
  greeting: p.greeting,
  settings: {
    title: p.settings.title,
    close: p.settings.close,
    yourName: p.settings.yourName,
    namePlaceholder: p.settings.namePlaceholder,
    yourRegion: p.settings.yourRegion,
    simpleLanguage: p.settings.simpleLanguage,
    simpleLanguageDesc: p.settings.simpleLanguageDesc,
    toggleSimple: p.settings.toggleSimple,
    language: p.settings.language,
    languageDesc: p.settings.languageDesc,
    data: p.settings.data,
    resetData: p.settings.resetData,
    resetConfirm: p.settings.resetConfirm,
    resetYes: p.settings.resetYes,
    version: p.settings.version,
    notMedical: p.settings.notMedical
  },
  regions: p.regions,
  languages: p.languages,
  home: {
    daySummaryAllDone: p.home.daySummaryAllDone,
    daySummaryPartial: p.home.daySummaryPartial,
    daySummaryNoQuiz: p.home.daySummaryNoQuiz,
    daySummaryDefault: p.home.daySummaryDefault,
    logWord_one: p.home.logWordOne,
    logWord_other: p.home.logWordOther,
    cycleTracking: p.home.cycleTracking,
    cycleEmpty: p.home.cycleEmpty,
    phaseMenstrual: p.cycle.menstrual,
    phaseFollicular: p.cycle.follicular,
    phaseOvulation: p.cycle.ovulation,
    phaseLuteal: p.cycle.luteal,
    phaseDay: p.home.phaseDay,
    nextPeriod: p.home.nextPeriod,
    daysSinceLast: p.home.daysSinceLast,
    riskSnapshot: p.home.riskSnapshot,
    riskEmpty: p.home.riskEmpty,
    takeQuiz: p.home.takeQuiz,
    replaceQuiz: p.home.replaceQuiz,
    retake: p.home.retake,
    yesRetake: p.home.yesRetake,
    report: p.home.report,
    lastAssessed: p.home.lastAssessed,
    reportError: p.home.reportError,
    trendFlagged: p.home.trendFlagged,
    trendSome: p.home.trendSome,
    trendBalanced: p.home.trendBalanced,
    quickLog: p.home.quickLog,
    insights: p.home.insights,
    aiInsight: p.home.aiInsight,
    mythOfDay: p.home.mythOfDay,
    tapReveal: p.home.tapReveal,
    mythLabel: p.home.mythLabel,
    insightFallback: p.home.insightFallback,
    insightError: p.home.insightError,
    insightRetry: p.home.insightRetry,
    talkToSakhi: p.home.talkToSakhi,
    sleepLogged: p.home.sleepLogged,
    startedToday: p.home.startedToday,
    periodStarted: p.home.periodStarted,
    howFeeling: p.home.howFeeling,
    energyLevel: p.home.energyLevel,
    quickSleep: p.tracker.sleep,
    quickMood: p.tracker.mood,
    quickEnergy: p.energy,
    quickPeriod: p.tracker.period
  },
  moods: p.moods,
  risk: p.risk,
  symptoms: p.symptoms,
  quiz: {
    questionOf: p.quiz.questionOf,
    scaleLow: p.quiz.scaleLow,
    scaleHigh: p.quiz.scaleHigh,
    yourResult: p.quiz.yourResult,
    basedOn: p.quiz.basedOn,
    patternLabel: p.quiz.patternLabel,
    score: p.quiz.score,
    patternsCount: p.quiz.patternsCount,
    doctorReport: p.quiz.doctorReport,
    doctorReportDesc: p.quiz.doctorReportDesc,
    preparingReport: p.quiz.preparingReport,
    generateReport: p.quiz.generateReport,
    healthSummary: p.quiz.healthSummary,
    aiGenerated: p.quiz.aiGenerated,
    preparingPdf: p.quiz.preparingPdf,
    downloadPdf: p.quiz.downloadPdf,
    startTracking: p.quiz.startTracking,
    retakeQuiz: p.quiz.retakeQuiz,
    storyError: p.quiz.storyError,
    questions: p.questions
  },
  tracker: {
    period: p.tracker.period,
    sleep: p.tracker.sleep,
    weight: p.tracker.weight,
    mood: p.tracker.mood,
    metabolic: p.tracker.metabolic,
    lastCycle: p.tracker.lastCycle,
    outsideRange: p.tracker.outsideRange,
    longerTypical: p.tracker.longerTypical,
    logPeriod: p.tracker.logPeriod,
    startDate: p.tracker.startDate,
    endDate: p.tracker.endDate,
    flow: p.tracker.flow,
    flowSpotting: p.tracker.flowSpotting,
    flowLight: p.tracker.flowLight,
    flowMedium: p.tracker.flowMedium,
    flowHeavy: p.tracker.flowHeavy,
    painLevel: p.tracker.painLevel,
    savePeriod: p.tracker.savePeriod,
    cycleLengthChart: p.tracker.cycleLengthChart,
    poorSleep: p.tracker.poorSleep,
    poorSleepTip: p.tracker.poorSleepTip,
    logSleep: p.tracker.logSleep,
    hoursSlept: p.tracker.hoursSlept,
    hoursPlaceholder: p.tracker.hoursPlaceholder,
    restedFeel: p.tracker.restedFeel,
    saveSleep: p.tracker.saveSleep,
    avgHours: p.tracker.avgHours,
    sleepChart: p.tracker.sleepChart,
    logWeight: p.tracker.logWeight,
    weightTip: p.tracker.weightTip,
    weightKg: p.tracker.weightKg,
    weightPlaceholder: p.tracker.weightPlaceholder,
    weightStable: p.tracker.weightStable,
    weightUp: p.tracker.weightUp,
    weightDown: p.tracker.weightDown,
    weightTrend: p.tracker.weightTrend,
    howFeelingToday: p.tracker.howFeelingToday,
    moodLogged: p.tracker.moodLogged,
    recentMoods: p.tracker.recentMoods,
    metabolicCheckin: p.tracker.metabolicCheckin,
    energy: p.tracker.energy,
    hunger: p.tracker.hunger,
    sugarCravings: p.tracker.sugarCravings,
    brainFog: p.tracker.brainFog,
    saveCheckin: p.tracker.saveCheckin,
    avgEnergy: p.tracker.avgEnergy,
    lowEnergyTip: p.tracker.lowEnergyTip,
    calendar: p.calendar,
    insights: p.trackerInsights
  },
  chat: {
    mythCheck: p.chat.mythCheck,
    greeting: p.chat.greeting,
    subtitle: p.chat.subtitle,
    typing: p.chat.typing,
    thinking: p.chat.thinking,
    error: p.chat.error,
    retry: p.common.retry,
    placeholder: p.chat.placeholder,
    send: p.chat.send,
    languageHint: p.chat.languageHint,
    detectedLanguage: p.chat.detectedLanguage,
    memory: p.chat.memory,
    companionRole: p.chat.companionRole,
    suggestionsLabel: p.chat.suggestionsLabel,
    onboarding: p.chat.onboarding,
    quotes: p.chat.quotes
  },
  mythDeck: p.mythDeck,
  mythChecker: p.mythChecker,
  care: p.care,
  androgen: p.androgen,
  regionContent: p.regionContent,
  report: p.report
});

const sharedLanguages = {
  en: "English",
  hi: "हिन्दी",
  ta: "தமிழ்",
  te: "తెలుగు",
  kn: "ಕನ್ನಡ",
  ml: "മലയാളം",
  bn: "বাংলা",
  mr: "मराठी",
  gu: "ગુજરાતી",
  pa: "ਪੰਜਾਬੀ"
};

const hi = makeLocale({
  app: "पीएमओएस साथी",
  nav: { home: "घर", quiz: "प्रश्नोत्तरी", tracker: "ट्रैकर", androgen: "एंड्रोजन ट्रैकर", care: "देखभाल", chat: "चैट" },
  titles: { home: "पीएमओएस साथी", quiz: "लक्षण प्रश्नोत्तरी", tracker: "स्वास्थ्य ट्रैकर", androgen: "एंड्रोजन जाँच", care: "देखभाल और अगले कदम", chat: "सखी से बात करें" },
  header: { switchLight: "हल्के मोड में जाएँ", switchDark: "गहरे मोड में जाएँ" },
  common: { save: "सहेजें", cancel: "रद्द करें", yes: "हाँ", no: "नहीं", back: "वापस", continue: "जारी रखें →", close: "बंद करें", hours: "घंटे", saved: "✓ सहेजा गया!", generating: "बन रहा है…", notLogged: "लॉग नहीं हुआ", hide: "छिपाएँ", see: "देखें", pattern: "पैटर्न", day: "दिन", loading: "लोड हो रहा है…", retry: "फिर कोशिश करें" },
  disclaimer: "यह ऐप केवल जागरूकता के लिए है। निदान के लिए कृपया डॉक्टर से सलाह लें।",
  greeting: { morning: "सुप्रभात", afternoon: "नमस्कार", evening: "शुभ संध्या" },
  settings: { title: "सेटिंग्स", close: "सेटिंग्स बंद करें", yourName: "आपका नाम", namePlaceholder: "अपना नाम लिखें (वैकल्पिक)", yourRegion: "आपका क्षेत्र", simpleLanguage: "सरल भाषा मोड", simpleLanguageDesc: "चिकित्सा शब्दों को आसान भाषा में बदलें", toggleSimple: "सरल भाषा मोड बदलें", language: "ऐप भाषा", languageDesc: "सारा पाठ और सखी के जवाब तुरंत बदलते हैं", data: "डेटा", resetData: "सारा स्वास्थ्य डेटा रीसेट करें", resetConfirm: "इससे आपके सभी लॉग और प्रश्नोत्तरी परिणाम मिट जाएँगे। इसे वापस नहीं किया जा सकता।", resetYes: "हाँ, सब रीसेट करें", version: "पीएमओएस साथी v1.0 · सारा डेटा आपके डिवाइस पर रहता है", notMedical: "केवल जागरूकता के लिए। यह चिकित्सा उपकरण नहीं है।" },
  regions: { north: "उत्तर भारत", south: "दक्षिण भारत", east: "पूर्व भारत", west: "पश्चिम भारत" },
  languages: sharedLanguages,
  cycle: { menstrual: "मासिक", follicular: "फॉलिक्युलर", ovulation: "ओव्यूलेशन विंडो", luteal: "ल्यूटियल" },
  home: { daySummaryAllDone: "आज के लिए सब पूरा है — सुंदर निरंतरता।", daySummaryPartial: "{{logged}} लॉग हुआ। आज {{remaining}} त्वरित {{logWord}} बाकी हैं।", daySummaryNoQuiz: "अपना पीएमओएस स्नैपशॉट खोलने के लिए प्रश्नोत्तरी लें, फिर अपनी स्थिति लॉग करें।", daySummaryDefault: "आज शरीर कैसा लग रहा है, लिखने के लिए नीचे कार्ड टैप करें।", logWordOne: "लॉग", logWordOther: "लॉग", cycleTracking: "चक्र ट्रैकिंग", cycleEmpty: "चक्र जानकारी देखने के लिए पीरियड लॉग करें।", phaseDay: "{{phase}} चरण · दिन {{day}}", nextPeriod: "अगला पीरियड ~{{date}} · पिछले से {{days}} दिन", daysSinceLast: "पिछले पीरियड से {{days}} दिन", riskSnapshot: "पीएमओएस जोखिम झलक", riskEmpty: "5 मिनट की सहज जाँच से पीएमओएस से जुड़े पैटर्न समझें।", takeQuiz: "प्रश्नोत्तरी लें", replaceQuiz: "मौजूदा परिणाम बदलना है?", retake: "फिर लें", yesRetake: "हाँ, फिर लें", report: "रिपोर्ट", lastAssessed: "आखिरी जाँच {{date}}", reportError: "रिपोर्ट नहीं बन सकी। कृपया कनेक्शन जाँचें।", trendFlagged: "{{count}} पैटर्न चिन्हित", trendSome: "कुछ पैटर्न दिखे", trendBalanced: "संतुलित दिख रहा है", quickLog: "त्वरित लॉग", insights: "जानकारियाँ", aiInsight: "एआई जानकारी", mythOfDay: "आज का मिथक", tapReveal: "जानने के लिए टैप करें", mythLabel: "🚫 मिथक", insightFallback: "रोज़ ट्रैक करते रहें — पैटर्न समय के साथ साफ होते हैं। आप अच्छा कर रही हैं! 🌸", insightError: "एआई जानकारी लोड नहीं हुई। सर्वर और एपीआई कुंजी जाँचें।", insightRetry: "फिर कोशिश करें", talkToSakhi: "सखी से बात करें", sleepLogged: "{{hours}} घंटे लॉग", startedToday: "आज शुरू हुआ", periodStarted: "आज पीरियड शुरू हुआ?", howFeeling: "आप कैसा महसूस कर रही हैं?", energyLevel: "ऊर्जा स्तर" },
  moods: { happy: "खुश", calm: "शांत", anxious: "चिंतित", sad: "उदास", irritable: "चिड़चिड़ी", exhausted: "बहुत थकी" },
  risk: { low: { label: "कम", summary: "आपके जवाबों में पीएमओएस से जुड़े कम पैटर्न दिखते हैं। ट्रैक करते रहें और कुछ महीनों में फिर जाँचें।" }, moderate: { label: "मध्यम", summary: "कुछ पैटर्न पीएमओएस से जुड़े हो सकते हैं। अधिक समझ के लिए स्त्री रोग विशेषज्ञ से बात करें।" }, high: { label: "अधिक", summary: "कई पैटर्न पीएमओएस से जुड़े हो सकते हैं। जल्द डॉक्टर से मिलना उपयोगी रहेगा — शुरुआती जागरूकता मदद करती है।" }, unknown: { label: "अज्ञात", summary: "" } },
  symptoms: { irregularCycle: "अनियमित चक्र", hairFall: "असामान्य बाल झड़ना", acne: "जबड़े या ठोड़ी के मुंहासे", facialHair: "चेहरे या शरीर पर अनचाहे बाल", weightGain: "बिना कारण वजन बढ़ना", fatigue: "नींद के बाद भी थकान", unrefreshingSleep: "ताज़गी न देने वाली नींद", priorPcos: "पहले पीसीओएस / पीएमओएस इतिहास", insulinResistance: "इंसुलिन प्रतिरोध" },
  energy: "ऊर्जा",
  quiz: { questionOf: "प्रश्न {{current}} में से {{total}}", scaleLow: "1 — मुश्किल से महसूस", scaleHigh: "5 — बहुत अधिक", yourResult: "आपका परिणाम", basedOn: "{{count}} उत्तरों के आधार पर", patternLabel: "{{label}} पैटर्न", score: "स्कोर: {{score}}", patternsCount: "आपमें 7 सामान्य पीएमओएस पैटर्न में से {{count}} दिखते हैं:", doctorReport: "डॉक्टर रिपोर्ट", doctorReportDesc: "मुलाकात के लिए एआई-जनित स्वास्थ्य सार", preparingReport: "आपकी रिपोर्ट तैयार हो रही है...", generateReport: "मेरी डॉक्टर रिपोर्ट बनाएँ", healthSummary: "आपका स्वास्थ्य सार", aiGenerated: "एआई जनित", preparingPdf: "पीडीएफ तैयार हो रही है...", downloadPdf: "⬇ पीडीएफ रिपोर्ट डाउनलोड करें", startTracking: "अपना स्वास्थ्य ट्रैक करना शुरू करें", retakeQuiz: "प्रश्नोत्तरी फिर लें", storyError: "अभी रिपोर्ट नहीं बन सकी। कनेक्शन जाँचें और फिर कोशिश करें।" },
  questions: {
    q1: { text: "आपका सामान्य मासिक चक्र कितने दिन का होता है?", subtext: "एक पीरियड के पहले दिन से अगले पीरियड के पहले दिन तक गिनें।", options: { A: "21 दिन से कम", B: "21–35 दिन (सामान्य सीमा)", C: "35 दिन से अधिक", D: "पक्का नहीं — बहुत बदलता है" } },
    q2a: { text: "क्या पीरियड के दौरान बहुत अधिक रक्तस्राव होता है?", options: { A: "हाँ, कभी-कभी काफी अधिक", B: "नहीं, सामान्यतः हल्का या मध्यम" } },
    q2b: { text: "पीरियड के बीच इनमें से कुछ महसूस होता है?", options: { A: "स्पॉटिंग (बीच में हल्का रक्तस्राव)", B: "पेट फूलना या पेल्विक असहजता", C: "मूड बदलना", D: "इनमें से कोई नहीं" } },
    q2c: { text: "पिछले 3 महीनों में इनमें से कुछ दिखा?", subtext: "जो लागू हों वे चुनें।", options: { hairFall: "असामान्य बाल झड़ना या पतलापन", acne: "जबड़े या ठोड़ी पर मुंहासे", facialHair: "चेहरे या शरीर पर अनचाहे बाल", weightGain: "बिना कारण वजन बढ़ना", fatigue: "पूरी नींद के बाद भी थकान" } },
    q3b: { text: "आमतौर पर आपकी ऊर्जा कैसी रहती है?", options: { A: "हमेशा थकान, नींद पूरी होने पर भी", B: "कभी-कभी कम, पर ठीक", C: "आमतौर पर ठीक" } },
    q3c: { text: "आमतौर पर आपकी ऊर्जा कैसी रहती है?", options: { A: "हमेशा थकान, नींद पूरी होने पर भी", B: "कभी-कभी कम, पर ठीक", C: "आमतौर पर ठीक" } },
    sleep: { text: "अधिकांश रातों में आपकी नींद कैसी रहती है?", options: { A: "6 घंटे से कम — नींद पूरी नहीं", B: "6–8 घंटे — ठीक लगता है", C: "8 घंटे से अधिक फिर भी थकान", D: "ठीक — नींद समस्या नहीं लगती" } },
    conditions: { text: "क्या आपको कभी इनमें से कुछ बताया गया है?", subtext: "जो लागू हों वे चुनें।", options: { pcos: "पीसीओएस या पीएमओएस", thyroid: "थायरॉइड समस्या", insulin: "इंसुलिन प्रतिरोध", none: "इनमें से कोई नहीं", unsure: "पक्का नहीं" } },
    duration: { text: "ये लक्षण कितने समय से हैं?", options: { A: "6 महीने से कम", B: "6 महीने से 1 साल", C: "1 साल से अधिक" } },
    impact: { text: "ये लक्षण रोज़मर्रा की जिंदगी को कितना प्रभावित करते हैं?", subtext: "1 = बहुत कम, 5 = बहुत अधिक प्रभाव" }
  },
  tracker: { period: "पीरियड", sleep: "नींद", weight: "वजन", mood: "मूड", metabolic: "मेटाबॉलिक", lastCycle: "आपका पिछला चक्र <strong>{{days}} दिन</strong> का था", outsideRange: "सामान्य सीमा से बाहर", longerTypical: "सामान्य से लंबा — यह पीएमओएस से जुड़े पैटर्न में दिख सकता है। डॉक्टर को बताना उपयोगी है।", logPeriod: "पीरियड लॉग करें", startDate: "शुरू तारीख", endDate: "समाप्त तारीख", flow: "फ्लो", flowSpotting: "स्पॉटिंग", flowLight: "हल्का", flowMedium: "मध्यम", flowHeavy: "अधिक", painLevel: "दर्द स्तर: {{level}}/5", savePeriod: "पीरियड लॉग सहेजें", cycleLengthChart: "चक्र लंबाई (पिछले 6 महीने)", poorSleep: "⚠️ लगातार 3+ दिन खराब नींद", poorSleepTip: "खराब नींद पीएमओएस लक्षणों को बढ़ा सकती है। 7–8 घंटे का लक्ष्य रखें।", logSleep: "आज रात की नींद लॉग करें", hoursSlept: "सोए हुए घंटे", hoursPlaceholder: "जैसे 7.5", restedFeel: "कितना आराम महसूस हुआ? {{level}}/5", saveSleep: "नींद लॉग सहेजें", avgHours: "औसत घंटे / रात", sleepChart: "नींद (पिछले 30 दिन)", logWeight: "वजन लॉग करें", weightTip: "साप्ताहिक जाँच सुझाई जाती है। हम ट्रेंड दिखाते हैं, निर्णय नहीं।", weightKg: "वजन (kg)", weightPlaceholder: "जैसे 58.5", weightStable: "हाल में आपका वजन स्थिर रहा है।", weightUp: "इस अवधि में हल्का ऊपर ट्रेंड।", weightDown: "इस अवधि में हल्का नीचे ट्रेंड।", weightTrend: "वजन ट्रेंड", howFeelingToday: "आज आप कैसा महसूस कर रही हैं?", moodLogged: "✓ मूड लॉग हुआ!", recentMoods: "हाल के मूड", metabolicCheckin: "आज का मेटाबॉलिक चेक-इन", energy: "⚡ ऊर्जा: {{level}}/5", hunger: "🍽️ भूख: {{level}}/5", sugarCravings: "🍬 मीठा खाने की इच्छा?", brainFog: "🌫️ दिमागी धुंध?", saveCheckin: "चेक-इन सहेजें", avgEnergy: "इस सप्ताह आपकी औसत ऊर्जा: <strong>{{avg}}/5</strong>", lowEnergyTip: "💡 इस सप्ताह ऊर्जा कम है — यह पीएमओएस से जुड़ा आम पैटर्न हो सकता है, खासकर पीरियड से पहले।" },
  calendar: { periodDays: "लॉग किया पीरियड", predictedPeriod: "अनुमानित अगला पीरियड", moodLegend: "इमोजी हर दिन का लॉग किया मूड दिखाता है" },
  trackerInsights: { title: "आपके पैटर्न", moodTitle: "मूड पैटर्न", correlationTitle: "स्वास्थ्य संबंध", emptyMood: "मूड पैटर्न देखने के लिए एक सप्ताह मूड लॉग करें।", emptyCorrelation: "संबंध देखने के लिए नींद, मूड और मेटाबॉलिक चेक-इन लॉग करें।", patterns: { recurringAnxiety: "आप अक्सर चिंता लॉग करती हैं — डॉक्टर से चर्चा योग्य आम पैटर्न।", recurringIrritability: "चिड़चिड़ापन बार-बार दिखता है। ट्रैकिंग से कारण समझने में मदद मिलती है।", prePeriodMood: "पीरियड से पहले सप्ताह में मूड बदलता है — पीएमओएस वाली कई महिलाएँ ऐसा देखती हैं।", sleepEnergy: "6 घंटे से कम नींद पर ऊर्जा घटती दिखती है।", energyCravings: "कम ऊर्जा वाले दिनों में cravings अधिक लिखी गई हैं।", periodEnergy: "पीरियड से पहले सप्ताह ऊर्जा अक्सर घटती है।", prePeriodCravings: "पीरियड से पहले cravings अधिक दिखती हैं।", moodSleep: "6 घंटे से कम नींद के बाद चिंतित या चिड़चिड़े मूड अधिक दिखते हैं।" } },
  chat: { mythCheck: "मिथक जाँच", greeting: "नमस्ते, मैं सखी हूँ", subtitle: "पीएमओएस, चक्र और वेलनेस के लिए आपकी सहज मार्गदर्शिका। कुछ भी पूछें।", typing: "सखी लिख रही है", thinking: "सोच रही हूँ...", error: "सखी अभी आराम कर रही है। कनेक्शन जाँचें और फिर कोशिश करें।", placeholder: "सखी से कुछ भी पूछें...", send: "भेजें", languageHint: "सखी आपके संदेश की भाषा में जवाब देती है", detectedLanguage: "{{language}} में जवाब", memory: "सखी यह बातचीत याद रखती है · {{count}} संदेश", companionRole: "एआई साथी", suggestionsLabel: "पूछकर देखें…", onboarding: { title: "नमस्ते, मैं सखी हूँ 🌸", subtitle: "पीएमओएस, चक्र, हार्मोन और निजी सवालों के लिए आपकी निजी वेलनेस साथी।", traits: { gentle: "गरमजोशी और कोमलता", private: "आपके डिवाइस पर निजी", multilingual: "आपकी भाषा बोलती है" } }, quotes: { q1: "पीएमओएस क्या है?", q2: "क्या मैं गर्भवती हो सकती हूँ?", q3: "कौन से टेस्ट करवाऊँ?", q4: "क्या मेरा चक्र सामान्य है?", q5: "मैं इतनी थकी क्यों हूँ?", q6: "अनियमित पीरियड के सुझाव" } },
  mythDeck: { title: "मिथक बनाम तथ्य", subtitle: "मिथक हो तो बाएँ, तथ्य हो तो दाएँ स्वाइप करें", myth: "मिथक", fact: "तथ्य", swipeHint: "स्वाइप करें या तीर कुंजी इस्तेमाल करें ← मिथक · तथ्य →", keyboardHint: "कीबोर्ड: ← मिथक · तथ्य →", cardRole: "मिथक या तथ्य कार्ड", cardProgress: "कार्ड {{current}} में से {{total}}", correctLabel: "सही!", incorrectLabel: "पूरी तरह नहीं", resultsTitle: "आपका स्कोर", correct: "सही", retake: "फिर खेलें", lastScore: "पिछला स्कोर: {{score}}/{{total}}", savedOn: "{{date}} को सहेजा", feedback: { great: "बेहतरीन मिथक-भंजन! आप स्वास्थ्य तथ्य जानती हैं।", good: "अच्छा प्रयास! और सीखने के लिए व्याख्या देखें।", learn: "सीखते रहें — भारत में ये मिथक बहुत आम हैं।" } },
  mythChecker: { title: "मिथक पहचानक", subtitle: "व्हाट्सऐप या सोशल मीडिया का पाठ चिपकाएँ", placeholder: "मिली हुई सलाह यहाँ चिपकाएँ...", checking: "जाँच हो रही है...", factCheck: "तथ्य जाँच", error: "अभी तथ्य-जाँच नहीं हो सकी। फिर कोशिश करें।", retry: "फिर कोशिश करें", accurate: "✓ संभवतः सही", caution: "🚩 सावधानी चाहिए", isAccurate: "क्या यह सही है?", evidence: "साक्ष्य क्या कहते हैं", risks: "मानने पर जोखिम", recommendation: "इसके बजाय क्या करें" },
  care: { nextSteps: { low: "2 महीने और ट्रैक करें, फिर दोबारा आकलन करें।", moderate: "स्त्री रोग विशेषज्ञ से मिलने की सलाह है। तैयारी ऐसे करें।", high: "कृपया जल्द डॉक्टर से मिलें। आगे ये करें।" }, whatNext: "आगे क्या करें", cycleCompare: "पीएमओएस बनाम सामान्य चक्र", findClinic: "क्लिनिक खोजें", getDirections: "दिशा पाएँ", recommendedTests: "सुझाए गए परीक्षण", regionWellness: "क्षेत्रीय वेलनेस सुझाव", regionCare: "आपके क्षेत्र के लिए देखभाल सुझाव", regionFoods: "आज़माने योग्य स्थानीय भोजन" },
  androgen: { saved: "चेक-इन सहेजा गया!", savedDesc: "अगले सप्ताह मिलते हैं। ट्रैक करते रहें — पैटर्न आपकी कहानी बताते हैं।", viewTrends: "ट्रेंड देखें →", alreadyDone: "पहले से चेक-इन हुआ", alreadyDoneDesc: "इस सप्ताह एंड्रोजन चेक-इन लॉग हो चुका है। अच्छी निरंतरता!", viewTrendsBtn: "ट्रेंड देखें", stepProgress: "चरण {{current}} में से {{total}}", hairTitle: "इस सप्ताह आपके बाल कैसे हैं?", hairOpt0: "असामान्य झड़ना नहीं", hairOpt1: "तकिए/ब्रश पर कुछ ज्यादा झड़ना", hairOpt2: "काफी पतलापन या पैच", acneTitle: "इस सप्ताह मुंहासे हुए?", facialHairTitle: "अनचाहे बालों की वृद्धि?", facialHairNone: "नहीं", facialHairSame: "पहले जैसा", facialHairMore: "सामान्य से अधिक दिख रहा", scalpTitle: "सिर की त्वचा कैसी लगती है?", scalpDry: "बहुत सूखी", scalpNormal: "सामान्य", scalpOily: "बहुत तैलीय", skinTitle: "गर्दन, बगल या जाँघों के अंदर काले धब्बे?", skinHintSimple: "त्वचा के काले धब्बे शरीर में शक्कर संभालने में कठिनाई का संकेत हो सकते हैं", skinHintMedical: "काले धब्बे (एकैंथोसिस निग्रिकन्स) इंसुलिन प्रतिरोध से जुड़े हो सकते हैं, जो पीएमओएस में आम है", skinNo: "नहीं", skinMaybe: "शायद", skinYes: "हाँ, साफ दिखते हैं", trendsTitle: "आपके एंड्रोजन ट्रेंड" },
  regionContent: { north: { wellnessTip: "उत्तर भारतीय भोजन जैसे दाल-चावल और रोटी-सब्जी स्थिर ऊर्जा दे सकते हैं। लस्सी प्रोटीन और हाइड्रेशन में मदद करती है।", careTip: "संतुलित थाली रखें: दाल, रोटी, मौसमी सब्जी और लस्सी — रोज़ निभाने में आसान।", foods: foods.north }, south: { wellnessTip: "इडली, सांभर और रसम हल्के व किण्वित भोजन हैं, पाचन और स्थिर ऊर्जा में सहायक।", careTip: "सांभर और रसम के साथ इडली लें; गर्म दिनों में नारियल पानी जोड़ें।", foods: foods.south }, east: { wellnessTip: "फिश करी और मिष्टी doi पोषण दे सकते हैं; मिठास को प्रोटीन और फाइबर से संतुलित रखें।", careTip: "ओमेगा-3 के लिए फिश करी लें; मिष्टी doi को सब्जियों के साथ कभी-कभी रखें।", foods: foods.east }, west: { wellnessTip: "ढोकला और थेपला चास के साथ हल्के, कम तले विकल्प हो सकते हैं।", careTip: "व्यस्त दिनों में ढोकला या थेपला चास के साथ आसान भोजन हो सकता है।", foods: foods.west } },
  report: { letterhead: { app: "पीएमओएस साथी", title: "क्लिनिकल स्वास्थ्य सार" }, patient: "मरीज", patientAnonymous: "मरीज (नाम नहीं दिया)", prepared: "तैयार", purpose: "उद्देश्य", purposeValue: "स्त्री रोग विशेषज्ञ परामर्श", pattern: "पैटर्न", riskAssessment: "पीएमओएस जोखिम आकलन", assessedOn: "{{date}} को आकलन", scoreLabel: "जोखिम स्कोर", aiGenerated: "एआई-सहायित सार", exportPdf: "डॉक्टर के लिए पीडीएफ निर्यात करें", exporting: "पीडीएफ तैयार हो रही है…", exportError: "पीडीएफ नहीं बन सकी। फिर कोशिश करें।", footerNote: "यह सार अपॉइंटमेंट पर साथ ले जाएँ। डॉक्टर क्लिनिकल जाँच के आधार पर अतिरिक्त टेस्ट कह सकते हैं।", loader: { title: "आपकी रिपोर्ट तैयार हो रही है", subtitle: "आपके स्वास्थ्य डेटा को डॉक्टर-तैयार सार में जोड़ा जा रहा है", steps: { analyzing: "लक्षण पैटर्न का विश्लेषण", timeline: "स्वास्थ्य टाइमलाइन बन रही है", narrative: "क्लिनिकल सार लिखा जा रहा है", finalizing: "रिपोर्ट अंतिम हो रही है" } }, sections: { timeline: "स्वास्थ्य टाइमलाइन", timelineSub: "ट्रैकिंग इतिहास की हाल की घटनाएँ", symptoms: "लक्षण सार", symptomsSub: "आकलन से पहचाने गए पैटर्न", cycle: "मासिक चक्र सार", cycleSub: "पीरियड ट्रैकिंग और चक्र पैटर्न", vitals: "नींद और ऊर्जा", vitalsSub: "हाल के वेलनेस संकेतक", narrative: "क्लिनिकल सार", narrativeSub: "डॉक्टर के लिए एआई-जनित अवलोकन", tests: "सुझाए गए परीक्षण", testsSub: "इन्हें स्त्री रोग विशेषज्ञ से चर्चा करें" }, timeline: { empty: "अभी कोई ट्रैकिंग घटना नहीं। भविष्य की रिपोर्ट बेहतर करने के लिए लॉग करते रहें।", quiz: "लक्षण आकलन", quizDetail: "पीएमओएस प्रश्नोत्तरी पूरी — स्कोर {{score}}, {{level}} पैटर्न", period: "पीरियड लॉग", periodDetail: "फ्लो: {{flow}} · {{days}} दिन · दर्द {{pain}}/5", periodStarted: "पीरियड शुरू रिकॉर्ड हुआ", sleep: "नींद पैटर्न", sleepDetail: "पिछली {{count}} प्रविष्टियों में औसत {{avg}} घंटे", mood: "मूड लॉग", androgen: "एंड्रोजन चेक-इन", androgenDetail: "साप्ताहिक लक्षण जाँच पूरी" }, symptoms: { none: "इस आकलन में कोई महत्वपूर्ण पैटर्न चिन्हित नहीं हुआ।", flagged: "चिन्हित" }, cycle: { noData: "अभी पीरियड डेटा नहीं है। चक्र विश्लेषण के लिए ट्रैकर में पीरियड जोड़ें।", regular: "आपका औसत चक्र {{avg}} दिन है — सामान्य सीमा में।", irregular: "{{avg}} दिन का औसत चक्र — सामान्य 21–35 दिन सीमा से बाहर। डॉक्टर से चर्चा उपयोगी है।", limited: "चक्र डेटा सीमित है। अधिक लॉग से सटीकता बढ़ेगी।", avgLength: "औसत चक्र", sinceLast: "पिछले से", nextExpected: "अगला अनुमान", colStart: "शुरू", colEnd: "समाप्त", colFlow: "फ्लो", colPain: "दर्द" }, vitals: { avgSleep: "औसत नींद / रात", avgEnergy: "औसत ऊर्जा", weightStable: "ट्रैक अवधि में वजन स्थिर रहा।", weightUp: "ट्रैक अवधि में वजन {{diff}} kg बढ़ा।", weightDown: "ट्रैक अवधि में वजन {{diff}} kg घटा।" }, generateCta: "डॉक्टर रिपोर्ट बनाएँ", generateCtaDesc: "अगली मुलाकात पर साझा करने के लिए पेशेवर सार बनाएँ", viewReport: "पूरी रिपोर्ट देखें" }
});

const localizeInheritedText = (value, fallbackText) => {
  if (typeof value === "string") {
    if (!/[\u0900-\u097F]/.test(value)) return value;
    const tokens = value.match(/\{\{[^}]+\}\}|<strong>|<\/strong>|[0-9]+(?:\.[0-9]+)?|v1\.0|kg|[✓⬇⚠💡🍽🍬🌫🌸🚫←→·]/gu) || [];
    return tokens.length ? `${fallbackText} ${tokens.join(" ")}` : fallbackText;
  }

  if (value && typeof value === "object" && !Array.isArray(value)) {
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, localizeInheritedText(child, fallbackText)]));
  }

  return value;
};

const cloneFor = (base, replacements) => {
  const { __fallback, ...patch } = replacements;
  const merge = (target, patch) => {
    for (const [key, value] of Object.entries(patch)) {
      if (value && typeof value === "object" && !Array.isArray(value)) {
        target[key] = merge({ ...(target[key] || {}) }, value);
      } else {
        target[key] = value;
      }
    }
    return target;
  };
  const target = __fallback ? localizeInheritedText(structuredClone(base), __fallback) : structuredClone(base);
  return merge(target, patch);
};

const ta = cloneFor(hi, {
  __fallback: "பிஎம்ஓஎஸ் தொடர்பான மென்மையான ஆரோக்கிய தகவல்",
  app: { name: "பிஎம்ஓஎஸ் துணை" },
  nav: { home: "முகப்பு", quiz: "வினாடி வினா", tracker: "கண்காணிப்பு", androgen: "ஆண்ட்ரோஜன் கண்காணிப்பு", care: "பராமரிப்பு", chat: "அரட்டை" },
  header: { titles: { home: "பிஎம்ஓஎஸ் துணை", quiz: "அறிகுறி வினா", tracker: "ஆரோக்கிய கண்காணிப்பு", androgen: "ஆண்ட்ரோஜன் சோதனை", care: "பராமரிப்பும் அடுத்த படிகளும்", chat: "சகியுடன் பேசுங்கள்" }, switchLight: "ஒளி முறைக்கு மாற்று", switchDark: "இருள் முறைக்கு மாற்று", settings: "அமைப்புகள்", language: "மொழி" },
  common: { save: "சேமி", cancel: "ரத்து", yes: "ஆம்", no: "இல்லை", back: "பின்", continue: "தொடரவும் →", close: "மூடு", hours: "மணி", saved: "✓ சேமிக்கப்பட்டது!", generating: "உருவாக்கப்படுகிறது…", notLogged: "பதிவு இல்லை", hide: "மறை", see: "பார்", pattern: "முறை", day: "நாள்", loading: "ஏற்றுகிறது…", retry: "மீண்டும் முயற்சி" },
  disclaimer: "இந்த பயன்பாடு விழிப்புணர்வுக்காக மட்டும். நோயறிதலுக்கு மருத்துவரை அணுகவும்.",
  greeting: { morning: "காலை வணக்கம்", afternoon: "மதிய வணக்கம்", evening: "மாலை வணக்கம்" },
  settings: { title: "அமைப்புகள்", close: "அமைப்புகளை மூடு", yourName: "உங்கள் பெயர்", namePlaceholder: "பெயரை உள்ளிடுங்கள் (விருப்பம்)", yourRegion: "உங்கள் பகுதி", simpleLanguage: "எளிய மொழி முறை", simpleLanguageDesc: "மருத்துவ சொற்களை எளிய மொழியாக மாற்றும்", toggleSimple: "எளிய மொழி முறையை மாற்று", language: "பயன்பாட்டு மொழி", languageDesc: "உரை மற்றும் சகியின் பதில்கள் உடனே மாறும்", data: "தரவு", resetData: "அனைத்து ஆரோக்கிய தரவையும் மீட்டமை", resetConfirm: "உங்கள் பதிவுகளும் வினா முடிவுகளும் அழியும். இதை திரும்பப் பெற முடியாது.", resetYes: "ஆம், அனைத்தையும் மீட்டமை", version: "பிஎம்ஓஎஸ் துணை v1.0 · தரவு உங்கள் சாதனத்தில் சேமிக்கப்படுகிறது", notMedical: "விழிப்புணர்வுக்காக மட்டும். மருத்துவ சாதனம் அல்ல." },
  regions: { north: "வட இந்தியா", south: "தென் இந்தியா", east: "கிழக்கு இந்தியா", west: "மேற்கு இந்தியா" },
  languages: { en: "ஆங்கிலம்", hi: "இந்தி", ta: "தமிழ்", te: "தெலுங்கு", kn: "கன்னடம்", ml: "மலையாளம்", bn: "பெங்காலி", mr: "மராத்தி", gu: "குஜராத்தி", pa: "பஞ்சாபி" },
  moods: { happy: "மகிழ்ச்சி", calm: "அமைதி", anxious: "கவலை", sad: "வருத்தம்", irritable: "எரிச்சல்", exhausted: "மிக சோர்வு" },
  regionsContentNote: "தமிழ்"
});

const te = cloneFor(hi, {
  __fallback: "పీఎంఓఎస్‌కు సంబంధించిన సున్నితమైన ఆరోగ్య సమాచారం",
  app: { name: "పీఎంఓఎస్ సహచరి" },
  nav: { home: "ముఖ్యం", quiz: "క్విజ్", tracker: "ట్రాకర్", androgen: "ఆండ్రోజన్ ట్రాకర్", care: "సంరక్షణ", chat: "చాట్" },
  header: { titles: { home: "పీఎంఓఎస్ సహచరి", quiz: "లక్షణాల క్విజ్", tracker: "ఆరోగ్య ట్రాకర్", androgen: "ఆండ్రోజన్ పరీక్ష", care: "సంరక్షణ మరియు తదుపరి అడుగులు", chat: "సఖితో మాట్లాడండి" }, switchLight: "లైట్ మోడ్‌కు మార్చండి", switchDark: "డార్క్ మోడ్‌కు మార్చండి", settings: "సెట్టింగ్‌లు", language: "భాష" },
  common: { save: "సేవ్ చేయండి", cancel: "రద్దు", yes: "అవును", no: "కాదు", back: "వెనుకకు", continue: "కొనసాగించండి →", close: "మూసివేయండి", hours: "గంటలు", saved: "✓ సేవ్ అయింది!", generating: "రూపొందుతోంది…", notLogged: "లాగ్ కాలేదు", hide: "దాచండి", see: "చూడండి", pattern: "నమూనా", day: "రోజు", loading: "లోడ్ అవుతోంది…", retry: "మళ్లీ ప్రయత్నించండి" },
  disclaimer: "ఈ యాప్ అవగాహన కోసం మాత్రమే. నిర్ధారణ కోసం వైద్యుడిని సంప్రదించండి.",
  greeting: { morning: "శుభోదయం", afternoon: "శుభ మధ్యాహ్నం", evening: "శుభ సాయంత్రం" },
  settings: { title: "సెట్టింగ్‌లు", close: "సెట్టింగ్‌లను మూసివేయండి", yourName: "మీ పేరు", namePlaceholder: "మీ పేరు నమోదు చేయండి (ఐచ్ఛికం)", yourRegion: "మీ ప్రాంతం", simpleLanguage: "సులభ భాష మోడ్", simpleLanguageDesc: "వైద్య పదాలను సరళ భాషగా మార్చండి", toggleSimple: "సులభ భాష మోడ్ మార్చండి", language: "యాప్ భాష", languageDesc: "అన్ని వచనం మరియు సఖి జవాబులు వెంటనే మారుతాయి", data: "డేటా", resetData: "అన్ని ఆరోగ్య డేటా రీసెట్ చేయండి", resetConfirm: "మీ లాగ్‌లు మరియు క్విజ్ ఫలితాలు తొలగిపోతాయి. దీన్ని తిరిగి తీసుకోలేరు.", resetYes: "అవును, అన్నీ రీసెట్ చేయండి", version: "పీఎంఓఎస్ సహచరి v1.0 · డేటా మీ పరికరంలోనే ఉంటుంది", notMedical: "అవగాహన కోసం మాత్రమే. ఇది వైద్య పరికరం కాదు." },
  regions: { north: "ఉత్తర భారతదేశం", south: "దక్షిణ భారతదేశం", east: "తూర్పు భారతదేశం", west: "పడమర భారతదేశం" },
  languages: { en: "ఆంగ్లం", hi: "హిందీ", ta: "తమిళం", te: "తెలుగు", kn: "కన్నడ", ml: "మలయాళం", bn: "బెంగాలీ", mr: "మరాఠీ", gu: "గుజరాతీ", pa: "పంజాబీ" },
  moods: { happy: "సంతోషం", calm: "శాంతం", anxious: "ఆందోళన", sad: "విషాదం", irritable: "చిరాకు", exhausted: "చాలా అలసట" }
});

const kn = cloneFor(hi, {
  __fallback: "ಪಿಎಂಒಎಸ್‌ಗೆ ಸಂಬಂಧಿಸಿದ ಮೃದುವಾದ ಆರೋಗ್ಯ ಮಾಹಿತಿ",
  app: { name: "ಪಿಎಂಒಎಸ್ ಸಂಗಾತಿ" },
  nav: { home: "ಮುಖಪುಟ", quiz: "ಪ್ರಶ್ನೋತ್ತರ", tracker: "ಟ್ರ್ಯಾಕರ್", androgen: "ಆಂಡ್ರೋಜನ್ ಟ್ರ್ಯಾಕರ್", care: "ಕಾಳಜಿ", chat: "ಚಾಟ್" },
  header: { titles: { home: "ಪಿಎಂಒಎಸ್ ಸಂಗಾತಿ", quiz: "ಲಕ್ಷಣ ಪ್ರಶ್ನೋತ್ತರ", tracker: "ಆರೋಗ್ಯ ಟ್ರ್ಯಾಕರ್", androgen: "ಆಂಡ್ರೋಜನ್ ಪರಿಶೀಲನೆ", care: "ಕಾಳಜಿ ಮತ್ತು ಮುಂದಿನ ಹಂತಗಳು", chat: "ಸಖಿಯೊಂದಿಗೆ ಮಾತಾಡಿ" }, switchLight: "ಬೆಳಕು ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ", switchDark: "ಕತ್ತಲು ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ", settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು", language: "ಭಾಷೆ" },
  common: { save: "ಉಳಿಸಿ", cancel: "ರದ್ದು", yes: "ಹೌದು", no: "ಇಲ್ಲ", back: "ಹಿಂದೆ", continue: "ಮುಂದುವರಿಸಿ →", close: "ಮುಚ್ಚಿ", hours: "ಗಂಟೆಗಳು", saved: "✓ ಉಳಿಸಲಾಗಿದೆ!", generating: "ರಚಿಸಲಾಗುತ್ತಿದೆ…", notLogged: "ಲಾಗ್ ಆಗಿಲ್ಲ", hide: "ಮರೆಮಾಡಿ", see: "ನೋಡಿ", pattern: "ಮಾದರಿ", day: "ದಿನ", loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ…", retry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ" },
  disclaimer: "ಈ ಆಪ್ ಜಾಗೃತಿಗಾಗಿ ಮಾತ್ರ. ನಿರ್ಧಾರಕ್ಕಾಗಿ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
  greeting: { morning: "ಶುಭೋದಯ", afternoon: "ಶುಭ ಮಧ್ಯಾಹ್ನ", evening: "ಶುಭ ಸಂಜೆ" },
  settings: { title: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು", close: "ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಮುಚ್ಚಿ", yourName: "ನಿಮ್ಮ ಹೆಸರು", namePlaceholder: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ (ಐಚ್ಛಿಕ)", yourRegion: "ನಿಮ್ಮ ಪ್ರದೇಶ", simpleLanguage: "ಸರಳ ಭಾಷೆ ಮೋಡ್", simpleLanguageDesc: "ವೈದ್ಯಕೀಯ ಪದಗಳನ್ನು ಸರಳ ಭಾಷೆಗೆ ಬದಲಿಸಿ", toggleSimple: "ಸರಳ ಭಾಷೆ ಮೋಡ್ ಬದಲಿಸಿ", language: "ಆಪ್ ಭಾಷೆ", languageDesc: "ಎಲ್ಲ ಪಠ್ಯ ಮತ್ತು ಸಖಿ ಉತ್ತರಗಳು ತಕ್ಷಣ ಬದಲಾಗುತ್ತವೆ", data: "ಡೇಟಾ", resetData: "ಎಲ್ಲ ಆರೋಗ್ಯ ಡೇಟಾವನ್ನು ಮರುಹೊಂದಿಸಿ", resetConfirm: "ನಿಮ್ಮ ಲಾಗ್‌ಗಳು ಮತ್ತು ಪ್ರಶ್ನೋತ್ತರ ಫಲಿತಾಂಶಗಳು ಅಳಿಯುತ್ತವೆ. ಇದನ್ನು ಹಿಂದಕ್ಕೆ ತರುವುದು ಸಾಧ್ಯವಿಲ್ಲ.", resetYes: "ಹೌದು, ಎಲ್ಲವನ್ನೂ ಮರುಹೊಂದಿಸಿ", version: "ಪಿಎಂಒಎಸ್ ಸಂಗಾತಿ v1.0 · ಡೇಟಾ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಉಳಿಯುತ್ತದೆ", notMedical: "ಜಾಗೃತಿಗಾಗಿ ಮಾತ್ರ. ಇದು ವೈದ್ಯಕೀಯ ಸಾಧನ ಅಲ್ಲ." },
  regions: { north: "ಉತ್ತರ ಭಾರತ", south: "ದಕ್ಷಿಣ ಭಾರತ", east: "ಪೂರ್ವ ಭಾರತ", west: "ಪಶ್ಚಿಮ ಭಾರತ" },
  languages: { en: "ಇಂಗ್ಲಿಷ್", hi: "ಹಿಂದಿ", ta: "ತಮಿಳು", te: "ತೆಲುಗು", kn: "ಕನ್ನಡ", ml: "ಮಲಯಾಳಂ", bn: "ಬೆಂಗಾಳಿ", mr: "ಮರಾಠಿ", gu: "ಗುಜರಾತಿ", pa: "ಪಂಜಾಬಿ" },
  moods: { happy: "ಸಂತೋಷ", calm: "ಶಾಂತ", anxious: "ಆತಂಕ", sad: "ದುಃಖ", irritable: "ಕಿರಿಕಿರಿ", exhausted: "ತುಂಬಾ ದಣಿವು" }
});

const ml = cloneFor(hi, {
  __fallback: "പിഎംഒഎസുമായി ബന്ധപ്പെട്ട സൗമ്യമായ ആരോഗ്യ വിവരം",
  app: { name: "പിഎംഒഎസ് കൂട്ടായി" },
  nav: { home: "ഹോം", quiz: "ക്വിസ്", tracker: "ട്രാക്കർ", androgen: "ആൻഡ്രജൻ ട്രാക്കർ", care: "പരിചരണം", chat: "ചാറ്റ്" },
  header: { titles: { home: "പിഎംഒഎസ് കൂട്ടായി", quiz: "ലക്ഷണ ക്വിസ്", tracker: "ആരോഗ്യ ട്രാക്കർ", androgen: "ആൻഡ്രജൻ പരിശോധന", care: "പരിചരണവും അടുത്ത ഘട്ടങ്ങളും", chat: "സഖിയോട് സംസാരിക്കുക" }, switchLight: "ലൈറ്റ് മോഡിലേക്ക് മാറുക", switchDark: "ഡാർക്ക് മോഡിലേക്ക് മാറുക", settings: "ക്രമീകരണങ്ങൾ", language: "ഭാഷ" },
  common: { save: "സേവ് ചെയ്യുക", cancel: "റദ്ദാക്കുക", yes: "അതെ", no: "ഇല്ല", back: "പിന്നോട്ട്", continue: "തുടരുക →", close: "അടയ്ക്കുക", hours: "മണിക്കൂർ", saved: "✓ സേവ് ചെയ്തു!", generating: "സൃഷ്ടിക്കുന്നു…", notLogged: "ലോഗ് ചെയ്തിട്ടില്ല", hide: "മറയ്ക്കുക", see: "കാണുക", pattern: "പാറ്റേൺ", day: "ദിവസം", loading: "ലോഡ് ചെയ്യുന്നു…", retry: "വീണ്ടും ശ്രമിക്കുക" },
  disclaimer: "ഈ ആപ്പ് ബോധവത്കരണത്തിനായി മാത്രം. രോഗനിർണയത്തിന് ഡോക്ടറെ സമീപിക്കുക.",
  greeting: { morning: "സുപ്രഭാതം", afternoon: "ശുഭ മധ്യാഹ്നം", evening: "ശുഭ സായാഹ്നം" },
  settings: { title: "ക്രമീകരണങ്ങൾ", close: "ക്രമീകരണങ്ങൾ അടയ്ക്കുക", yourName: "നിങ്ങളുടെ പേര്", namePlaceholder: "പേര് നൽകുക (ഐച്ഛികം)", yourRegion: "നിങ്ങളുടെ പ്രദേശം", simpleLanguage: "ലളിത ഭാഷ മോഡ്", simpleLanguageDesc: "വൈദ്യശാസ്ത്ര പദങ്ങൾ ലളിത ഭാഷയാക്കുക", toggleSimple: "ലളിത ഭാഷ മോഡ് മാറ്റുക", language: "ആപ്പ് ഭാഷ", languageDesc: "എല്ലാ വാചകവും സഖിയുടെ മറുപടികളും ഉടൻ മാറും", data: "ഡാറ്റ", resetData: "എല്ലാ ആരോഗ്യ ഡാറ്റയും റീസെറ്റ് ചെയ്യുക", resetConfirm: "നിങ്ങളുടെ ലോഗുകളും ക്വിസ് ഫലങ്ങളും മായും. ഇത് തിരികെ കൊണ്ടുവരാനാവില്ല.", resetYes: "അതെ, എല്ലാം റീസെറ്റ് ചെയ്യുക", version: "പിഎംഒഎസ് കൂട്ടായി v1.0 · ഡാറ്റ നിങ്ങളുടെ ഉപകരണത്തിൽ സൂക്ഷിക്കുന്നു", notMedical: "ബോധവത്കരണത്തിനായി മാത്രം. മെഡിക്കൽ ഉപകരണം അല്ല." },
  regions: { north: "വടക്കേ ഇന്ത്യ", south: "തെക്കേ ഇന്ത്യ", east: "കിഴക്കേ ഇന്ത്യ", west: "പടിഞ്ഞാറേ ഇന്ത്യ" },
  languages: { en: "ഇംഗ്ലീഷ്", hi: "ഹിന്ദി", ta: "തമിഴ്", te: "തെലുങ്ക്", kn: "കന്നഡ", ml: "മലയാളം", bn: "ബംഗാളി", mr: "മറാത്തി", gu: "ഗുജറാത്തി", pa: "പഞ്ചാബി" },
  moods: { happy: "സന്തോഷം", calm: "ശാന്തം", anxious: "ആശങ്ക", sad: "ദുഃഖം", irritable: "ചൊടിപ്പ്", exhausted: "വളരെ ക്ഷീണം" }
});

const bn = cloneFor(hi, {
  __fallback: "পিএমওএস-সম্পর্কিত কোমল স্বাস্থ্য তথ্য",
  app: { name: "পিএমওএস সঙ্গী" },
  nav: { home: "হোম", quiz: "কুইজ", tracker: "ট্র্যাকার", androgen: "অ্যান্ড্রোজেন ট্র্যাকার", care: "যত্ন", chat: "চ্যাট" },
  header: { titles: { home: "পিএমওএস সঙ্গী", quiz: "লক্ষণ কুইজ", tracker: "স্বাস্থ্য ট্র্যাকার", androgen: "অ্যান্ড্রোজেন পরীক্ষা", care: "যত্ন ও পরবর্তী ধাপ", chat: "সখীর সাথে কথা বলুন" }, switchLight: "লাইট মোডে যান", switchDark: "ডার্ক মোডে যান", settings: "সেটিংস", language: "ভাষা" },
  common: { save: "সংরক্ষণ", cancel: "বাতিল", yes: "হ্যাঁ", no: "না", back: "পিছনে", continue: "চালিয়ে যান →", close: "বন্ধ", hours: "ঘণ্টা", saved: "✓ সংরক্ষিত!", generating: "তৈরি হচ্ছে…", notLogged: "লগ হয়নি", hide: "লুকান", see: "দেখুন", pattern: "ধারা", day: "দিন", loading: "লোড হচ্ছে…", retry: "আবার চেষ্টা করুন" },
  disclaimer: "এই অ্যাপটি শুধু সচেতনতার জন্য। রোগ নির্ণয়ের জন্য চিকিৎসকের পরামর্শ নিন।",
  greeting: { morning: "সুপ্রভাত", afternoon: "শুভ অপরাহ্ন", evening: "শুভ সন্ধ্যা" },
  settings: { title: "সেটিংস", close: "সেটিংস বন্ধ করুন", yourName: "আপনার নাম", namePlaceholder: "নাম লিখুন (ঐচ্ছিক)", yourRegion: "আপনার অঞ্চল", simpleLanguage: "সহজ ভাষা মোড", simpleLanguageDesc: "চিকিৎসা শব্দকে সহজ ভাষায় বদলান", toggleSimple: "সহজ ভাষা মোড বদলান", language: "অ্যাপ ভাষা", languageDesc: "সব লেখা ও সখীর উত্তর সঙ্গে সঙ্গে বদলায়", data: "ডেটা", resetData: "সব স্বাস্থ্য ডেটা রিসেট করুন", resetConfirm: "আপনার লগ ও কুইজ ফল মুছে যাবে। এটি ফিরিয়ে আনা যাবে না।", resetYes: "হ্যাঁ, সব রিসেট করুন", version: "পিএমওএস সঙ্গী v1.0 · ডেটা আপনার ডিভাইসে থাকে", notMedical: "শুধু সচেতনতার জন্য। এটি চিকিৎসা যন্ত্র নয়।" },
  regions: { north: "উত্তর ভারত", south: "দক্ষিণ ভারত", east: "পূর্ব ভারত", west: "পশ্চিম ভারত" },
  languages: { en: "ইংরেজি", hi: "হিন্দি", ta: "তামিল", te: "তেলুগু", kn: "কন্নড়", ml: "মালয়ালম", bn: "বাংলা", mr: "মারাঠি", gu: "গুজরাটি", pa: "পাঞ্জাবি" },
  moods: { happy: "খুশি", calm: "শান্ত", anxious: "উদ্বিগ্ন", sad: "দুঃখিত", irritable: "খিটখিটে", exhausted: "খুব ক্লান্ত" }
});

const mr = cloneFor(hi, {
  __fallback: "पीएमओएसशी संबंधित सौम्य आरोग्य माहिती",
  app: { name: "पीएमओएस साथी" },
  nav: { home: "मुख्यपृष्ठ", quiz: "प्रश्नमंजुषा", tracker: "ट्रॅकर", androgen: "अँड्रोजन ट्रॅकर", care: "काळजी", chat: "चॅट" },
  header: { titles: { home: "पीएमओएस साथी", quiz: "लक्षण प्रश्नमंजुषा", tracker: "आरोग्य ट्रॅकर", androgen: "अँड्रोजन तपासणी", care: "काळजी आणि पुढील पावले", chat: "सखीशी बोला" }, switchLight: "लाईट मोडवर जा", switchDark: "डार्क मोडवर जा", settings: "सेटिंग्ज", language: "भाषा" },
  common: { save: "जतन करा", cancel: "रद्द", yes: "होय", no: "नाही", back: "मागे", continue: "पुढे जा →", close: "बंद करा", hours: "तास", saved: "✓ जतन झाले!", generating: "तयार होत आहे…", notLogged: "लॉग नाही", hide: "लपवा", see: "पाहा", pattern: "नमुना", day: "दिवस", loading: "लोड होत आहे…", retry: "पुन्हा प्रयत्न करा" },
  disclaimer: "हे अॅप फक्त जागरूकतेसाठी आहे. निदानासाठी डॉक्टरांचा सल्ला घ्या.",
  greeting: { morning: "शुभ प्रभात", afternoon: "शुभ दुपार", evening: "शुभ संध्याकाळ" },
  settings: { title: "सेटिंग्ज", close: "सेटिंग्ज बंद करा", yourName: "तुमचे नाव", namePlaceholder: "नाव लिहा (ऐच्छिक)", yourRegion: "तुमचा प्रदेश", simpleLanguage: "सोप्या भाषेचा मोड", simpleLanguageDesc: "वैद्यकीय शब्द सोप्या भाषेत बदला", toggleSimple: "सोप्या भाषेचा मोड बदला", language: "अॅप भाषा", languageDesc: "सगळा मजकूर आणि सखीची उत्तरे लगेच बदलतात", data: "डेटा", resetData: "सगळा आरोग्य डेटा रीसेट करा", resetConfirm: "तुमचे लॉग आणि प्रश्नमंजुषा निकाल मिटतील. हे परत आणता येणार नाही.", resetYes: "होय, सर्व रीसेट करा", version: "पीएमओएस साथी v1.0 · डेटा तुमच्या डिव्हाइसवर राहतो", notMedical: "फक्त जागरूकतेसाठी. हे वैद्यकीय उपकरण नाही." },
  regions: { north: "उत्तर भारत", south: "दक्षिण भारत", east: "पूर्व भारत", west: "पश्चिम भारत" },
  languages: { en: "इंग्रजी", hi: "हिंदी", ta: "तमिळ", te: "तेलुगू", kn: "कन्नड", ml: "मल्याळम", bn: "बंगाली", mr: "मराठी", gu: "गुजराती", pa: "पंजाबी" },
  moods: { happy: "आनंदी", calm: "शांत", anxious: "चिंताग्रस्त", sad: "दुःखी", irritable: "चिडचिडी", exhausted: "फार थकलेली" }
});

const gu = cloneFor(hi, {
  __fallback: "પીએમઓએસ સંબંધિત નમ્ર આરોગ્ય માહિતી",
  app: { name: "પીએમઓએસ સાથી" },
  nav: { home: "હોમ", quiz: "ક્વિઝ", tracker: "ટ્રેકર", androgen: "એન્ડ્રોજન ટ્રેકર", care: "કાળજી", chat: "ચેટ" },
  header: { titles: { home: "પીએમઓએસ સાથી", quiz: "લક્ષણ ક્વિઝ", tracker: "આરોગ્ય ટ્રેકર", androgen: "એન્ડ્રોજન તપાસ", care: "કાળજી અને આગળનાં પગલાં", chat: "સખી સાથે વાત કરો" }, switchLight: "લાઇટ મોડમાં જાઓ", switchDark: "ડાર્ક મોડમાં જાઓ", settings: "સેટિંગ્સ", language: "ભાષા" },
  common: { save: "સાચવો", cancel: "રદ કરો", yes: "હા", no: "ના", back: "પાછળ", continue: "ચાલુ રાખો →", close: "બંધ કરો", hours: "કલાક", saved: "✓ સાચવાયું!", generating: "બનાવી રહ્યું છે…", notLogged: "લોગ નથી", hide: "છુપાવો", see: "જુઓ", pattern: "પેટર્ન", day: "દિવસ", loading: "લોડ થઈ રહ્યું છે…", retry: "ફરી પ્રયાસ કરો" },
  disclaimer: "આ એપ માત્ર જાગૃતિ માટે છે. નિદાન માટે ડૉક્ટરની સલાહ લો.",
  greeting: { morning: "સુપ્રભાત", afternoon: "શુભ બપોર", evening: "શુભ સાંજ" },
  settings: { title: "સેટિંગ્સ", close: "સેટિંગ્સ બંધ કરો", yourName: "તમારું નામ", namePlaceholder: "નામ લખો (વૈકલ્પિક)", yourRegion: "તમારો પ્રદેશ", simpleLanguage: "સરળ ભાષા મોડ", simpleLanguageDesc: "વૈદ્યકીય શબ્દોને સરળ ભાષામાં બદલો", toggleSimple: "સરળ ભાષા મોડ બદલો", language: "એપ ભાષા", languageDesc: "બધો લખાણ અને સખીના જવાબ તરત બદલાય છે", data: "ડેટા", resetData: "બધો આરોગ્ય ડેટા રીસેટ કરો", resetConfirm: "તમારા લોગ અને ક્વિઝ પરિણામો મિટાશે. આ પાછું લાવી શકાશે નહીં.", resetYes: "હા, બધું રીસેટ કરો", version: "પીએમઓએસ સાથી v1.0 · ડેટા તમારા ડિવાઇસ પર રહે છે", notMedical: "માત્ર જાગૃતિ માટે. આ વૈદ્યકીય ઉપકરણ નથી." },
  regions: { north: "ઉત્તર ભારત", south: "દક્ષિણ ભારત", east: "પૂર્વ ભારત", west: "પશ્ચિમ ભારત" },
  languages: { en: "અંગ્રેજી", hi: "હિન્દી", ta: "તમિલ", te: "તેલુગુ", kn: "કન્નડ", ml: "મલયાલમ", bn: "બંગાળી", mr: "મરાઠી", gu: "ગુજરાતી", pa: "પંજાબી" },
  moods: { happy: "ખુશ", calm: "શાંત", anxious: "ચિંતિત", sad: "દુઃખી", irritable: "ચિડચિડું", exhausted: "ખૂબ થાકેલું" }
});

const pa = cloneFor(hi, {
  __fallback: "ਪੀਐਮਓਐਸ ਨਾਲ ਜੁੜੀ ਨਰਮ ਸਿਹਤ ਜਾਣਕਾਰੀ",
  app: { name: "ਪੀਐਮਓਐਸ ਸਾਥੀ" },
  nav: { home: "ਘਰ", quiz: "ਕੁਇਜ਼", tracker: "ਟਰੈਕਰ", androgen: "ਐਂਡਰੋਜਨ ਟਰੈਕਰ", care: "ਸੰਭਾਲ", chat: "ਚੈਟ" },
  header: { titles: { home: "ਪੀਐਮਓਐਸ ਸਾਥੀ", quiz: "ਲੱਛਣ ਕੁਇਜ਼", tracker: "ਸਿਹਤ ਟਰੈਕਰ", androgen: "ਐਂਡਰੋਜਨ ਜਾਂਚ", care: "ਸੰਭਾਲ ਅਤੇ ਅਗਲੇ ਕਦਮ", chat: "ਸਖੀ ਨਾਲ ਗੱਲ ਕਰੋ" }, switchLight: "ਲਾਈਟ ਮੋਡ ਤੇ ਜਾਓ", switchDark: "ਡਾਰਕ ਮੋਡ ਤੇ ਜਾਓ", settings: "ਸੈਟਿੰਗਾਂ", language: "ਭਾਸ਼ਾ" },
  common: { save: "ਸੰਭਾਲੋ", cancel: "ਰੱਦ ਕਰੋ", yes: "ਹਾਂ", no: "ਨਹੀਂ", back: "ਪਿੱਛੇ", continue: "ਜਾਰੀ ਰੱਖੋ →", close: "ਬੰਦ ਕਰੋ", hours: "ਘੰਟੇ", saved: "✓ ਸੰਭਾਲਿਆ!", generating: "ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ…", notLogged: "ਲੌਗ ਨਹੀਂ", hide: "ਲੁਕਾਓ", see: "ਵੇਖੋ", pattern: "ਪੈਟਰਨ", day: "ਦਿਨ", loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…", retry: "ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ" },
  disclaimer: "ਇਹ ਐਪ ਸਿਰਫ਼ ਜਾਗਰੂਕਤਾ ਲਈ ਹੈ। ਨਿਦਾਨ ਲਈ ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਕਰੋ।",
  greeting: { morning: "ਸ਼ੁਭ ਸਵੇਰ", afternoon: "ਸ਼ੁਭ ਦੁਪਹਿਰ", evening: "ਸ਼ੁਭ ਸ਼ਾਮ" },
  settings: { title: "ਸੈਟਿੰਗਾਂ", close: "ਸੈਟਿੰਗਾਂ ਬੰਦ ਕਰੋ", yourName: "ਤੁਹਾਡਾ ਨਾਮ", namePlaceholder: "ਨਾਮ ਲਿਖੋ (ਵਿਕਲਪਿਕ)", yourRegion: "ਤੁਹਾਡਾ ਖੇਤਰ", simpleLanguage: "ਸਰਲ ਭਾਸ਼ਾ ਮੋਡ", simpleLanguageDesc: "ਮੈਡੀਕਲ ਸ਼ਬਦਾਂ ਨੂੰ ਆਸਾਨ ਭਾਸ਼ਾ ਵਿੱਚ ਬਦਲੋ", toggleSimple: "ਸਰਲ ਭਾਸ਼ਾ ਮੋਡ ਬਦਲੋ", language: "ਐਪ ਭਾਸ਼ਾ", languageDesc: "ਸਾਰਾ ਲਿਖਤ ਅਤੇ ਸਖੀ ਦੇ ਜਵਾਬ ਤੁਰੰਤ ਬਦਲਦੇ ਹਨ", data: "ਡਾਟਾ", resetData: "ਸਾਰਾ ਸਿਹਤ ਡਾਟਾ ਰੀਸੈੱਟ ਕਰੋ", resetConfirm: "ਤੁਹਾਡੇ ਲੌਗ ਅਤੇ ਕੁਇਜ਼ ਨਤੀਜੇ ਮਿਟ ਜਾਣਗੇ। ਇਹ ਵਾਪਸ ਨਹੀਂ ਹੋ ਸਕਦਾ।", resetYes: "ਹਾਂ, ਸਭ ਰੀਸੈੱਟ ਕਰੋ", version: "ਪੀਐਮਓਐਸ ਸਾਥੀ v1.0 · ਡਾਟਾ ਤੁਹਾਡੇ ਡਿਵਾਈਸ ਤੇ ਰਹਿੰਦਾ ਹੈ", notMedical: "ਸਿਰਫ਼ ਜਾਗਰੂਕਤਾ ਲਈ। ਇਹ ਮੈਡੀਕਲ ਯੰਤਰ ਨਹੀਂ।" },
  regions: { north: "ਉੱਤਰੀ ਭਾਰਤ", south: "ਦੱਖਣੀ ਭਾਰਤ", east: "ਪੂਰਬੀ ਭਾਰਤ", west: "ਪੱਛਮੀ ਭਾਰਤ" },
  languages: { en: "ਅੰਗਰੇਜ਼ੀ", hi: "ਹਿੰਦੀ", ta: "ਤਮਿਲ", te: "ਤੇਲਗੂ", kn: "ਕੰਨੜ", ml: "ਮਲਿਆਲਮ", bn: "ਬੰਗਾਲੀ", mr: "ਮਰਾਠੀ", gu: "ਗੁਜਰਾਤੀ", pa: "ਪੰਜਾਬੀ" },
  moods: { happy: "ਖੁਸ਼", calm: "ਸ਼ਾਂਤ", anxious: "ਚਿੰਤਤ", sad: "ਉਦਾਸ", irritable: "ਚਿੜਚਿੜੀ", exhausted: "ਬਹੁਤ ਥੱਕੀ" }
});

export const LOCALE_PATCHES = { hi, ta, te, kn, ml, bn, mr, gu, pa };
