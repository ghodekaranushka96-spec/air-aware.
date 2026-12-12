import type { AQICategoryKey, HealthGroup, Language, PollutantKey } from '../types/air';

export interface QuizItem {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface TranslationBundle {
  appName: string;
  tagline: string;
  nav: {
    home: string;
    compare: string;
    map: string;
    quiz: string;
    reports: string;
    tips: string;
    language: string;
    lightMode: string;
    darkMode: string;
    menu: string;
  };
  search: {
    placeholder: string;
    button: string;
    detectLocation: string;
    detecting: string;
    quickCities: string;
    liveLabel: string;
    sampleLabel: string;
    locationError: string;
    notFound: string;
  };
  aqi: {
    title: string;
    scaleLabel: string;
    updatedAt: string;
    mainPollutant: string;
    categories: Record<AQICategoryKey, { label: string; summary: string }>;
  };
  weather: {
    title: string;
    temperature: string;
    feelsLike: string;
    humidity: string;
    windSpeed: string;
    windDirection: string;
  };
  dailyReport: {
    title: string;
    average: string;
    peakHour: string;
    peakAqi: string;
    mainPollutant: string;
    bestTimeTitle: string;
    bestTimeWindow: string;
    expectedAqi: string;
    bestTimeNote: string;
  };
  alerts: {
    title: string;
    thresholdLabel: string;
    enableAlerts: string;
    browserNotifications: string;
    browserSupported: string;
    browserDenied: string;
    activeWarningTitle: string;
    activeWarningBody: string;
    dismiss: string;
    withinLimit: string;
  };
  pollutants: {
    title: string;
    subtitle: string;
    unitUg: string;
    items: Record<PollutantKey, { name: string; fullName: string; description: string }>;
  };
  charts: {
    forecastTitle: string;
    forecastSubtitle: string;
    historyTitle: string;
    historySubtitle: string;
    hours24: string;
    hours48: string;
    hours72: string;
    days7: string;
    days30: string;
    aqiLabel: string;
    avgAqiLabel: string;
    maxAqiLabel: string;
  };
  health: {
    title: string;
    subtitle: string;
    groups: Record<HealthGroup, string>;
    advice: Record<HealthGroup, Record<'low' | 'elevated' | 'high', string>>;
  };
  compare: {
    title: string;
    subtitle: string;
    selectHint: string;
    selectedCount: string;
    chartTitle: string;
    tableTitle: string;
    cityCol: string;
    aqiCol: string;
    categoryCol: string;
    mainCol: string;
    tempCol: string;
    minWarning: string;
    maxWarning: string;
  };
  map: {
    title: string;
    subtitle: string;
    legendTitle: string;
    inspectCity: string;
    setActiveCity: string;
    activeBadge: string;
    stationListTitle: string;
  };
  quiz: {
    title: string;
    subtitle: string;
    questionProgress: string;
    nextQuestion: string;
    finishQuiz: string;
    correctFeedback: string;
    incorrectFeedback: string;
    scoreTitle: string;
    scoreSummary: string;
    retake: string;
    tierExcellent: string;
    tierGood: string;
    tierKeepLearning: string;
    questions: QuizItem[];
  };
  reports: {
    title: string;
    subtitle: string;
    downloadPdf: string;
    downloading: string;
    downloadSuccess: string;
    includeForecast: string;
    includeHealth: string;
    previewTitle: string;
    generatedOn: string;
    cityReportFor: string;
  };
  tips: {
    title: string;
    subtitle: string;
    sourcesTitle: string;
    sourcesSubtitle: string;
    actionsTitle: string;
    actionsSubtitle: string;
    sources: Array<{ title: string; share: string; detail: string }>;
    actions: Array<{ title: string; impact: string; detail: string }>;
  };
  footer: {
    disclaimer: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    appName: 'AirAware',
    tagline: 'Real-time air quality intelligence, forecasts, and practical health guidance.',
    nav: {
      home: 'Home',
      compare: 'Compare',
      map: 'Map',
      quiz: 'Quiz',
      reports: 'Reports',
      tips: 'Tips',
      language: 'Language',
      lightMode: 'Switch to light mode',
      darkMode: 'Switch to dark mode',
      menu: 'Toggle navigation menu',
    },
    search: {
      placeholder: 'Search any city (e.g., Pune, Mumbai, Tokyo, London)',
      button: 'Search',
      detectLocation: 'Auto-Detect',
      detecting: 'Locating...',
      quickCities: 'Quick Stations',
      liveLabel: 'Live API',
      sampleLabel: 'Sample Station Data',
      locationError: 'Location access denied or unavailable. Showing nearest station.',
      notFound: 'Could not reach live station; showing estimated monitoring data.',
    },
    aqi: {
      title: 'Air Quality Index',
      scaleLabel: 'US-EPA Scale (0–500)',
      updatedAt: 'Updated',
      mainPollutant: 'Main Pollutant',
      categories: {
        good: { label: 'Good', summary: 'Air quality is satisfactory with minimal health risk.' },
        moderate: { label: 'Moderate', summary: 'Acceptable air quality; unusually sensitive people should stay mindful.' },
        sensitive: { label: 'Unhealthy for Sensitive Groups', summary: 'Sensitive groups may experience effects; general public is less likely to be affected.' },
        unhealthy: { label: 'Unhealthy', summary: 'Everyone may begin to experience health effects; limit prolonged exertion.' },
        veryUnhealthy: { label: 'Very Unhealthy', summary: 'Health alert: risk of respiratory irritation increases for everyone.' },
        hazardous: { label: 'Hazardous', summary: 'Health warning of emergency conditions; avoid outdoor exposure.' },
      },
    },
    weather: {
      title: 'Local Weather',
      temperature: 'Temperature',
      feelsLike: 'Feels Like',
      humidity: 'Humidity',
      windSpeed: 'Wind Speed',
      windDirection: 'Wind Direction',
    },
    dailyReport: {
      title: 'Daily AQI Report',
      average: 'Day Average',
      peakHour: 'Peak Hour',
      peakAqi: 'Peak AQI',
      mainPollutant: 'Primary Pollutant',
      bestTimeTitle: 'Best Time to Go Outside',
      bestTimeWindow: 'Recommended Window',
      expectedAqi: 'Expected Avg AQI',
      bestTimeNote: 'Lowest projected 3-hour pollution concentration in the next 24 hours.',
    },
    alerts: {
      title: 'AQI Threshold Alerts',
      thresholdLabel: 'Alert Threshold (AQI)',
      enableAlerts: 'In-App Alerts',
      browserNotifications: 'Browser Alerts',
      browserSupported: 'Enabled',
      browserDenied: 'Permission blocked in browser',
      activeWarningTitle: 'Air Quality Threshold Exceeded',
      activeWarningBody: 'Current AQI exceeds your configured threshold.',
      dismiss: 'Dismiss',
      withinLimit: 'Air quality is within your alert threshold.',
    },
    pollutants: {
      title: 'Pollutant Breakdown',
      subtitle: 'Measured surface concentrations and what each pollutant means for your lungs.',
      unitUg: 'µg/m³',
      items: {
        pm25: {
          name: 'PM2.5',
          fullName: 'Fine Particulate Matter',
          description: 'Microscopic particles (≤2.5 µm) from vehicles and smoke that penetrate deep into lungs and bloodstream.',
        },
        pm10: {
          name: 'PM10',
          fullName: 'Coarse Particulate Matter',
          description: 'Inhalable dust, pollen, and construction particles (≤10 µm) that irritate airways and eyes.',
        },
        no2: {
          name: 'NO2',
          fullName: 'Nitrogen Dioxide',
          description: 'Traffic and power-plant gas that inflames airway linings and increases asthma sensitivity.',
        },
        so2: {
          name: 'SO2',
          fullName: 'Sulfur Dioxide',
          description: 'Pungent gas released by fossil-fuel combustion and industry; triggers bronchospasm.',
        },
        co: {
          name: 'CO',
          fullName: 'Carbon Monoxide',
          description: 'Colorless gas from incomplete combustion that reduces oxygen delivery to vital organs.',
        },
        o3: {
          name: 'O3',
          fullName: 'Ground-Level Ozone',
          description: 'Formed when sunlight reacts with vehicle and industrial vapors; causes chest tightness.',
        },
      },
    },
    charts: {
      forecastTitle: 'AQI Forecast',
      forecastSubtitle: 'Projected air quality over the upcoming 24 to 72 hours.',
      historyTitle: 'Historical AQI Trend',
      historySubtitle: 'Daily average and peak AQI patterns across recent days.',
      hours24: '24 Hours',
      hours48: '48 Hours',
      hours72: '72 Hours',
      days7: '7 Days',
      days30: '30 Days',
      aqiLabel: 'Forecast AQI',
      avgAqiLabel: 'Daily Avg AQI',
      maxAqiLabel: 'Daily Peak AQI',
    },
    health: {
      title: 'Personalized Health Guidance',
      subtitle: 'Select a profile to tailor precautions for current local air conditions.',
      groups: {
        general: 'General Public',
        children: 'Children',
        elderly: 'Elderly',
        respiratory: 'Asthma & Heart',
        athletes: 'Athletes',
      },
      advice: {
        general: {
          low: 'Great day for walking, cycling, and open-window ventilation.',
          elevated: 'Normal routines are fine; take breaks if you notice mild throat irritation near busy roads.',
          high: 'Reduce outdoor exertion, keep windows closed during peak traffic, and wear an N95 mask outside.',
        },
        children: {
          low: 'Outdoor playground time and school sports are safe and beneficial.',
          elevated: 'Choose parks away from highways and watch for coughing during active play.',
          high: 'Move recess and sports indoors; use an indoor air purifier in bedrooms if available.',
        },
        elderly: {
          low: 'Ideal air quality for morning walks and gentle outdoor errands.',
          elevated: 'Schedule walks during the recommended low-AQI window and avoid dusty intersections.',
          high: 'Stay indoors as much as possible, monitor blood pressure/breathing, and wear a well-fitted mask outdoors.',
        },
        respiratory: {
          low: 'Low trigger risk; continue prescribed controller medications as usual.',
          elevated: 'Keep a rescue inhaler handy and avoid prolonged time near combustion or traffic.',
          high: 'Avoid outdoor activity, run HEPA filtration indoors, and consult a doctor if symptoms worsen.',
        },
        athletes: {
          low: 'Optimal conditions for endurance training, intervals, and outdoor competition.',
          elevated: 'Shift high-intensity intervals to cleaner morning or afternoon windows.',
          high: 'Move cardio and strength sessions indoors; high breathing rates multiply particle intake.',
        },
      },
    },
    compare: {
      title: 'Compare Cities',
      subtitle: 'Select 2 to 4 cities to compare current AQI, dominant pollutants, and weather side by side.',
      selectHint: 'Toggle cities below (2–4 selected):',
      selectedCount: 'selected',
      chartTitle: 'Side-by-Side AQI & PM2.5 Comparison',
      tableTitle: 'Detailed City Metrics',
      cityCol: 'City',
      aqiCol: 'AQI',
      categoryCol: 'Category',
      mainCol: 'Main Pollutant',
      tempCol: 'Temp / Humidity',
      minWarning: 'Keep at least 2 cities selected for comparison.',
      maxWarning: 'Maximum 4 cities can be compared at once.',
    },
    map: {
      title: 'Interactive Air Quality Map',
      subtitle: 'Explore regional monitoring stations color-coded by AQI category. Click a marker to inspect.',
      legendTitle: 'AQI Color Scale',
      inspectCity: 'Selected Station',
      setActiveCity: 'Open in Dashboard',
      activeBadge: 'Active on Dashboard',
      stationListTitle: 'Monitored Stations',
    },
    quiz: {
      title: 'Pollution Awareness Quiz',
      subtitle: 'Test your knowledge across 10 practical questions on air quality, health, and clean air habits.',
      questionProgress: 'Question',
      nextQuestion: 'Next Question',
      finishQuiz: 'View Results',
      correctFeedback: 'Correct!',
      incorrectFeedback: 'Not quite.',
      scoreTitle: 'Quiz Complete',
      scoreSummary: 'You answered',
      retake: 'Retake Quiz',
      tierExcellent: 'Clean Air Champion! You have a strong grasp of air pollution science and protection.',
      tierGood: 'Well Informed! Review the missed explanations to sharpen your air quality awareness.',
      tierKeepLearning: 'Good Start! Explore the Pollutant Breakdown and Tips sections to learn more.',
      questions: [
        {
          id: 1,
          question: 'Which particle size is small enough to pass deep into the lungs and enter the bloodstream?',
          options: ['PM10', 'PM2.5', 'Visible road dust', 'Pollen grains'],
          correctIndex: 1,
          explanation: 'PM2.5 particles are 2.5 micrometers or smaller—about 30 times finer than a human hair—allowing them to reach alveoli and circulation.',
        },
        {
          id: 2,
          question: 'Which AQI range is classified as "Good" on the US-EPA scale?',
          options: ['0 to 50', '51 to 100', '101 to 150', '151 to 200'],
          correctIndex: 0,
          explanation: 'An AQI between 0 and 50 indicates clean air with minimal or no risk to public health.',
        },
        {
          id: 3,
          question: 'Ground-level ozone (O3) is primarily formed when:',
          options: ['Ocean waves spray salt', 'Sunlight reacts with NOx and volatile organic vapors', 'Trees release oxygen at night', 'Rain washes away dust'],
          correctIndex: 1,
          explanation: 'Unlike the protective stratospheric ozone layer, ground-level ozone forms via photochemical reactions in sunlight from traffic and industrial vapors.',
        },
        {
          id: 4,
          question: 'Which mask type filters fine PM2.5 particles most effectively?',
          options: ['Loose cloth scarf', 'Single-layer cotton mask', 'Properly fitted N95 / FFP2 respirator', 'Plastic face shield alone'],
          correctIndex: 2,
          explanation: 'Certified N95 or FFP2 respirators filter at least 95% of airborne particles when sealed snugly against the face.',
        },
        {
          id: 5,
          question: 'Why does air pollution often worsen during calm winter mornings?',
          options: ['Strong winds blow pollution away', 'Temperature inversion traps pollutants near the ground', 'Sunlight destroys particulates', 'High humidity turns CO into oxygen'],
          correctIndex: 1,
          explanation: 'Cool air trapped under a warmer upper layer prevents vertical mixing, concentrating exhaust and smoke at breathing height.',
        },
        {
          id: 6,
          question: 'What is the primary source of Nitrogen Dioxide (NO2) in urban areas?',
          options: ['Fuel combustion in vehicles and power plants', 'Indoor houseplants', 'Solar panels', 'Drinking water pipes'],
          correctIndex: 0,
          explanation: 'High-temperature combustion in cars, trucks, and thermal plants produces the majority of urban NO2.',
        },
        {
          id: 7,
          question: 'Why should athletes avoid intense outdoor workouts when AQI exceeds 150?',
          options: ['Air gets colder', 'Heavy breathing multiplies pollutant intake deep into the lungs', 'Shoes wear out faster', 'UV light stops working'],
          correctIndex: 1,
          explanation: 'During vigorous exercise, breathing volume can increase 10x or more, pulling far greater doses of particles and ozone into the respiratory tract.',
        },
        {
          id: 8,
          question: 'Which indoor habit helps reduce particulate buildup at home?',
          options: ['Burning incense with closed windows', 'Using kitchen exhaust hoods and HEPA air filtration', 'Dry sweeping dusty floors without ventilation', 'Running diesel generators indoors'],
          correctIndex: 1,
          explanation: 'Exhaust ventilation during cooking and HEPA air cleaners capture fine smoke particles instead of letting them linger indoors.',
        },
        {
          id: 9,
          question: 'Carbon Monoxide (CO) is especially dangerous because it:',
          options: ['Smells strongly like sulfur', 'Is colorless, odorless, and blocks oxygen transport in blood', 'Turns rainwater green', 'Only affects plants'],
          correctIndex: 1,
          explanation: 'CO binds to hemoglobin over 200 times more strongly than oxygen, starving tissues of oxygen without any warning odor.',
        },
        {
          id: 10,
          question: 'Which commute choice produces the lowest per-passenger tailpipe emissions?',
          options: ['Solo idling in traffic', 'Public transit, cycling, or walking on low-traffic routes', 'Frequent hard acceleration', 'Keeping tires under-inflated'],
          correctIndex: 1,
          explanation: 'Active transport and electric or shared public transit dramatically reduce per-person fuel combustion and urban PM/NO2.',
        },
      ],
    },
    reports: {
      title: 'Air Quality Reports & PDF Export',
      subtitle: 'Review the full station report and download a formatted PDF summary for records or sharing.',
      downloadPdf: 'Download PDF Report',
      downloading: 'Generating PDF...',
      downloadSuccess: 'PDF report downloaded successfully.',
      includeForecast: 'Include 24h Forecast & Best Window',
      includeHealth: 'Include Health Recommendations',
      previewTitle: 'Report Summary Preview',
      generatedOn: 'Generated on',
      cityReportFor: 'AirAware Environmental Report',
    },
    tips: {
      title: 'Pollution Sources & Reduction Tips',
      subtitle: 'Understand where urban air pollution originates and practical steps everyone can take.',
      sourcesTitle: 'Major Pollution Sources',
      sourcesSubtitle: 'Typical contributors to urban particulate and gaseous pollution.',
      actionsTitle: 'Practical Steps to Reduce Pollution',
      actionsSubtitle: 'High-impact habits for cleaner air at home, on the road, and in your neighborhood.',
      sources: [
        { title: 'Vehicular Exhaust & Braking Dust', share: '~35%', detail: 'Diesel trucks, two-wheelers, idling cars, and brake/tire wear release PM2.5, NO2, and CO along corridors.' },
        { title: 'Construction & Road Dust', share: '~22%', detail: 'Uncovered soil, demolition, and unpaved shoulders resuspend coarse PM10 particles during dry, windy hours.' },
        { title: 'Industrial & Power Emissions', share: '~20%', detail: 'Coal boilers, manufacturing kilns, and backup generators emit SO2, NOx, and soot particulates.' },
        { title: 'Waste & Biomass Burning', share: '~15%', detail: 'Open leaf/trash burning and seasonal agricultural stubble fires cause sharp spikes in fine smoke.' },
        { title: 'Indoor Cooking & Heating', share: '~8%', detail: 'Solid fuels, poorly vented stoves, and harsh chemical aerosols elevate indoor PM2.5 and VOC levels.' },
      ],
      actions: [
        { title: 'Shift Short Trips to Walking, Cycling, or Transit', impact: 'High Impact', detail: 'Cold-start short car trips emit disproportionately high NOx and particulates per kilometer.' },
        { title: 'Never Burn Leaves, Plastics, or Household Waste', impact: 'High Impact', detail: 'Open burning releases toxic dioxins and fine smoke; compost garden waste instead.' },
        { title: 'Use Kitchen Exhaust & Wet-Mop Dust', impact: 'Indoor Health', detail: 'Vent cooking fumes outside and wet-wipe surfaces so settled dust is removed rather than resuspended.' },
        { title: 'Maintain Tire Pressure & Turn Off Idling Engines', impact: 'Immediate', detail: 'Switching off engines at signals over 30 seconds saves fuel and trims intersection pollution.' },
        { title: 'Support Urban Tree Canopy & Covered Construction', impact: 'Community', detail: 'Green buffers trap particulate matter and shade streets, reducing ground-level ozone formation.' },
        { title: 'Check Daily Forecast Before Outdoor Exercise', impact: 'Personal Health', detail: 'Time runs or errands during the cleanest 3-hour window identified on your AirAware dashboard.' },
      ],
    },
    footer: {
      disclaimer: 'AirAware provides environmental monitoring and educational guidance. For medical emergencies, consult a healthcare professional.',
      copyright: '© 2026 AirAware · Clean Air Intelligence',
    },
  },
  hi: {
    appName: 'AirAware',
    tagline: 'रीयल-टाइम वायु गुणवत्ता निगरानी, पूर्वानुमान और व्यावहारिक स्वास्थ्य मार्गदर्शन।',
    nav: {
      home: 'होम',
      compare: 'तुलना',
      map: 'मानचित्र',
      quiz: 'क्विज़',
      reports: 'रिपोर्ट',
      tips: 'सुझाव',
      language: 'भाषा',
      lightMode: 'लाइट मोड पर स्विच करें',
      darkMode: 'डार्क मोड पर स्विच करें',
      menu: 'नेविगेशन मेनू खोलें',
    },
    search: {
      placeholder: 'कोई भी शहर खोजें (जैसे पुणे, मुंबई, दिल्ली, टोक्यो)',
      button: 'खोजें',
      detectLocation: 'लोकेशन पहचानें',
      detecting: 'खोज रहे हैं...',
      quickCities: 'प्रमुख स्टेशन',
      liveLabel: 'लाइव डेटा',
      sampleLabel: 'सैंपल स्टेशन डेटा',
      locationError: 'लोकेशन अनुमति नहीं मिली। निकटतम स्टेशन दिखाया जा रहा है।',
      notFound: 'लाइव स्टेशन उपलब्ध नहीं; अनुमानित निगरानी डेटा दिखाया जा रहा है।',
    },
    aqi: {
      title: 'वायु गुणवत्ता सूचकांक (AQI)',
      scaleLabel: 'US-EPA पैमाना (0–500)',
      updatedAt: 'अपडेटेड',
      mainPollutant: 'मुख्य प्रदूषक',
      categories: {
        good: { label: 'अच्छा (Good)', summary: 'वायु गुणवत्ता संतोषजनक है और स्वास्थ्य जोखिम न्यूनतम है।' },
        moderate: { label: 'मध्यम (Moderate)', summary: 'हवा स्वीकार्य है; अत्यधिक संवेदनशील लोग सावधानी बरतें।' },
        sensitive: { label: 'संवेदनशील समूहों के लिए अस्वस्थ', summary: 'बच्चों, बुजुर्गों और श्वसन रोगियों को असुविधा हो सकती है।' },
        unhealthy: { label: 'अस्वस्थ (Unhealthy)', summary: 'सभी को स्वास्थ्य प्रभाव महसूस हो सकते हैं; बाहर अधिक श्रम सीमित करें।' },
        veryUnhealthy: { label: 'बहुत अस्वस्थ', summary: 'स्वास्थ्य चेतावनी: सभी के लिए श्वसन जलन का जोखिम बढ़ जाता है।' },
        hazardous: { label: 'खतरनाक (Hazardous)', summary: 'आपातकालीन स्थिति; बाहर जाने से बचें और घर के अंदर रहें।' },
      },
    },
    weather: {
      title: 'स्थानीय मौसम',
      temperature: 'तापमान',
      feelsLike: 'महसूस तापमान',
      humidity: 'नमी (आर्द्रता)',
      windSpeed: 'हवा की गति',
      windDirection: 'हवा की दिशा',
    },
    dailyReport: {
      title: 'दैनिक AQI रिपोर्ट',
      average: 'दैनिक औसत',
      peakHour: 'चरम समय',
      peakAqi: 'अधिकतम AQI',
      mainPollutant: 'प्रमुख प्रदूषक',
      bestTimeTitle: 'बाहर जाने का सर्वोत्तम समय',
      bestTimeWindow: 'अनुशंसित समय विंडो',
      expectedAqi: 'अनुमानित औसत AQI',
      bestTimeNote: 'अगले 24 घंटों में सबसे कम प्रदूषण वाली 3-घंटे की अवधि।',
    },
    alerts: {
      title: 'AQI सीमा अलर्ट',
      thresholdLabel: 'अलर्ट सीमा (AQI)',
      enableAlerts: 'ऐप अलर्ट',
      browserNotifications: 'ब्राउज़र अलर्ट',
      browserSupported: 'सक्रिय',
      browserDenied: 'ब्राउज़र में अनुमति अवरुद्ध',
      activeWarningTitle: 'वायु गुणवत्ता सीमा पार हो गई',
      activeWarningBody: 'वर्तमान AQI आपकी निर्धारित सीमा से अधिक है।',
      dismiss: 'बंद करें',
      withinLimit: 'वायु गुणवत्ता आपकी निर्धारित सीमा के भीतर है।',
    },
    pollutants: {
      title: 'प्रदूषक विवरण',
      subtitle: 'मापी गई सांद्रता और प्रत्येक प्रदूषक का स्वास्थ्य पर प्रभाव।',
      unitUg: 'µg/m³',
      items: {
        pm25: {
          name: 'PM2.5',
          fullName: 'सूक्ष्म कण (Fine Particulates)',
          description: 'वाहन धुएं और धुंध के ≤2.5 µm कण जो फेफड़ों की गहराई और रक्तप्रवाह में प्रवेश करते हैं।',
        },
        pm10: {
          name: 'PM10',
          fullName: 'स्थूल कण (Coarse Particulates)',
          description: 'धूल, पराग और निर्माण कण (≤10 µm) जो श्वसन मार्ग और आंखों में जलन पैदा करते हैं।',
        },
        no2: {
          name: 'NO2',
          fullName: 'नाइट्रोजन डाइऑक्साइड',
          description: 'ट्रैफिक और बिजली संयंत्रों से निकलने वाली गैस जो श्वसन नलियों में सूजन बढ़ाती है।',
        },
        so2: {
          name: 'SO2',
          fullName: 'सल्फर डाइऑक्साइड',
          description: 'कोयला और औद्योगिक दहन से निकलने वाली तीखी गैस जो दमा को ट्रिगर कर सकती है।',
        },
        co: {
          name: 'CO',
          fullName: 'कार्बन मोनोऑक्साइड',
          description: 'अपूर्ण दहन से बनने वाली रंगहीन गैस जो शरीर में ऑक्सीजन पहुंचाने की क्षमता घटाती है।',
        },
        o3: {
          name: 'O3',
          fullName: 'जमीनी ओज़ोन',
          description: 'धूप और वाहन वाष्प की रासायनिक क्रिया से बनती है; सीने में जकड़न पैदा कर सकती है।',
        },
      },
    },
    charts: {
      forecastTitle: 'AQI पूर्वानुमान',
      forecastSubtitle: 'आने वाले 24 से 72 घंटों की अनुमानित वायु गुणवत्ता।',
      historyTitle: 'ऐतिहासिक AQI रुझान',
      historySubtitle: 'पिछले दिनों का दैनिक औसत और अधिकतम AQI पैटर्न।',
      hours24: '24 घंटे',
      hours48: '48 घंटे',
      hours72: '72 घंटे',
      days7: '7 दिन',
      days30: '30 दिन',
      aqiLabel: 'अनुमानित AQI',
      avgAqiLabel: 'दैनिक औसत AQI',
      maxAqiLabel: 'दैनिक अधिकतम AQI',
    },
    health: {
      title: 'व्यक्तिगत स्वास्थ्य सलाह',
      subtitle: 'वर्तमान वायु स्थिति के अनुसार सटीक सावधानियां देखने के लिए समूह चुनें।',
      groups: {
        general: 'सामान्य नागरिक',
        children: 'बच्चे',
        elderly: 'बुजुर्ग',
        respiratory: 'दमा व हृदय रोगी',
        athletes: 'खिलाड़ी',
      },
      advice: {
        general: {
          low: 'पैदल चलने, साइकिल चलाने और खिड़कियां खोलने के लिए बेहतरीन दिन है।',
          elevated: 'सामान्य गतिविधियां सुरक्षित हैं; व्यस्त सड़कों के पास गले में हल्की खराश हो तो विश्राम करें।',
          high: 'बाहरी श्रम कम करें, ट्रैफिक के समय खिड़कियां बंद रखें और बाहर N95 मास्क पहनें।',
        },
        children: {
          low: 'बाहर खेलना और स्कूल की खेलकूद गतिविधियां पूरी तरह सुरक्षित हैं।',
          elevated: 'मुख्य सड़कों से दूर पार्क चुनें और खेलते समय खांसी पर ध्यान दें।',
          high: 'खेल और गतिविधियां घर के अंदर रखें; संभव हो तो कमरे में एयर प्यूरीफायर चलाएं।',
        },
        elderly: {
          low: 'सुबह की सैर और बाहर के सामान्य कार्यों के लिए हवा अनुकूल है।',
          elevated: 'सैर के लिए अनुशंसित कम-AQI समय चुनें और धूल भरे चौराहों से बचें।',
          high: 'अधिकांश समय घर के अंदर रहें, सांस व रक्तचाप पर ध्यान दें और बाहर मास्क अवश्य लगाएं।',
        },
        respiratory: {
          low: 'प्रदूषण जोखिम कम है; अपनी नियमित दवाएं समय पर लेते रहें।',
          elevated: 'रिलीवर इनहेलर साथ रखें और धुएं या भारी ट्रैफिक के पास अधिक समय न रुकें।',
          high: 'बाहर जाने से बचें, घर के अंदर HEPA फिल्टर का उपयोग करें और लक्षण बढ़ने पर डॉक्टर से मिलें।',
        },
        athletes: {
          low: 'कठिन प्रशिक्षण, दौड़ और बाहरी अभ्यास के लिए उत्तम परिस्थितियां हैं।',
          elevated: 'तेज़ अभ्यास को दिन के सबसे स्वच्छ घंटों में स्थानांतरित करें।',
          high: 'कार्डियो और अभ्यास घर या जिम के अंदर करें; तेज़ सांस लेने से अधिक कण फेफड़ों में जाते हैं।',
        },
      },
    },
    compare: {
      title: 'शहरों की तुलना',
      subtitle: '2 से 4 शहरों को चुनकर AQI, मुख्य प्रदूषक और मौसम की तुलना साथ-साथ करें।',
      selectHint: 'नीचे शहर चुनें (2–4 चयनित):',
      selectedCount: 'चयनित',
      chartTitle: 'AQI और PM2.5 तुलना चार्ट',
      tableTitle: 'विस्तृत शहर तालिका',
      cityCol: 'शहर',
      aqiCol: 'AQI',
      categoryCol: 'श्रेणी',
      mainCol: 'मुख्य प्रदूषक',
      tempCol: 'तापमान / नमी',
      minWarning: 'तुलना के लिए कम से कम 2 शहर चुनें।',
      maxWarning: 'एक बार में अधिकतम 4 शहरों की तुलना की जा सकती है।',
    },
    map: {
      title: 'इंटरैक्टिव वायु गुणवत्ता मानचित्र',
      subtitle: 'AQI रंगों के साथ निगरानी स्टेशनों को देखें। विवरण देखने के लिए किसी भी मार्कर पर क्लिक करें।',
      legendTitle: 'AQI रंग पैमाना',
      inspectCity: 'चयनित स्टेशन',
      setActiveCity: 'डैशबोर्ड में खोलें',
      activeBadge: 'डैशबोर्ड पर सक्रिय',
      stationListTitle: 'निगरानी स्टेशन',
    },
    quiz: {
      title: 'प्रदूषण जागरूकता क्विज़',
      subtitle: 'वायु गुणवत्ता, स्वास्थ्य और स्वच्छ हवा की आदतों पर 10 प्रश्नों से अपना ज्ञान परखें।',
      questionProgress: 'प्रश्न',
      nextQuestion: 'अगला प्रश्न',
      finishQuiz: 'परिणाम देखें',
      correctFeedback: 'सही उत्तर!',
      incorrectFeedback: 'सही नहीं है।',
      scoreTitle: 'क्विज़ पूर्ण',
      scoreSummary: 'आपने सही उत्तर दिए:',
      retake: 'फिर से खेलें',
      tierExcellent: 'स्वच्छ वायु चैंपियन! आपको वायु प्रदूषण और सुरक्षा की उत्कृष्ट समझ है।',
      tierGood: 'अच्छी जानकारी! अपनी समझ और मजबूत करने के लिए स्पष्टीकरण पढ़ें।',
      tierKeepLearning: 'अच्छी शुरुआत! अधिक जानने के लिए प्रदूषक विवरण और सुझाव पृष्ठ देखें।',
      questions: [
        {
          id: 1,
          question: 'कौन-सा कण आकार इतना सूक्ष्म होता है कि फेफड़ों की गहराई और रक्त में जा सकता है?',
          options: ['PM10', 'PM2.5', 'सड़क की मोटी धूल', 'पराग कण'],
          correctIndex: 1,
          explanation: 'PM2.5 कण 2.5 माइक्रोमीटर या उससे छोटे होते हैं, जो मानव बाल से लगभग 30 गुना पतले होते हैं।',
        },
        {
          id: 2,
          question: 'US-EPA पैमाने पर किस AQI श्रेणी को "अच्छा (Good)" माना जाता है?',
          options: ['0 से 50', '51 से 100', '101 से 150', '151 से 200'],
          correctIndex: 0,
          explanation: '0 से 50 के बीच AQI स्वच्छ हवा और न्यूनतम स्वास्थ्य जोखिम को दर्शाता है।',
        },
        {
          id: 3,
          question: 'जमीनी ओज़ोन (O3) मुख्य रूप से कैसे बनती है?',
          options: ['समुद्री लहरों से', 'धूप की NOx और वाष्पशील गैसों के साथ क्रिया से', 'रात में पेड़ों से', 'बारिश से'],
          correctIndex: 1,
          explanation: 'ट्रैफिक और उद्योगों की गैसें तेज धूप में क्रिया कर जमीनी ओज़ोन बनाती हैं।',
        },
        {
          id: 4,
          question: 'PM2.5 से बचाव के लिए कौन-सा मास्क सबसे प्रभावी है?',
          options: ['ढीला कपड़ा', 'सिंगल-लेयर कॉटन मास्क', 'ठीक से फिट N95 / FFP2 मास्क', 'केवल प्लास्टिक फेस शील्ड'],
          correctIndex: 2,
          explanation: 'प्रमाणित N95 या FFP2 मास्क चेहरे पर सही फिट होने पर 95% तक सूक्ष्म कणों को रोकते हैं।',
        },
        {
          id: 5,
          question: 'शांत सर्दियों की सुबह वायु प्रदूषण अक्सर क्यों बढ़ जाता है?',
          options: ['तेज़ हवा से', 'तापमान व्युत्क्रमण (Inversion) धुएं को जमीन के पास रोक लेता है', 'धूप कणों को बढ़ाती है', 'अधिक नमी ऑक्सीजन बनाती है'],
          correctIndex: 1,
          explanation: 'ठंडी हवा ऊपर की गर्म परत के नीचे फंस जाती है जिससे धुआं और धूल ऊपर नहीं उठ पाते।',
        },
        {
          id: 6,
          question: 'शहरों में नाइट्रोजन डाइऑक्साइड (NO2) का मुख्य स्रोत क्या है?',
          options: ['वाहनों और बिजली संयंत्रों में ईंधन दहन', 'घर के पौधे', 'सोलर पैनल', 'पानी के पाइप'],
          correctIndex: 0,
          explanation: 'वाहनों के इंजन और थर्मल पावर प्लांट में उच्च तापमान दहन से NO2 निकलती है।',
        },
        {
          id: 7,
          question: '150 से अधिक AQI में बाहर कठिन व्यायाम से क्यों बचना चाहिए?',
          options: ['हवा ठंडी हो जाती है', 'तेज़ सांस लेने से फेफड़ों में कई गुना अधिक प्रदूषक जाते हैं', 'जूते घिसते हैं', 'धूप रुक जाती है'],
          correctIndex: 1,
          explanation: 'तेज़ व्यायाम में सांस लेने की दर 10 गुना तक बढ़ जाती है जिससे अधिक प्रदूषण अंदर जाता है।',
        },
        {
          id: 8,
          question: 'घर के अंदर सूक्ष्म कणों को कम करने की अच्छी आदत कौन-सी है?',
          options: ['बंद कमरे में अगरबत्ती जलाना', 'रसोई की चिमनी व HEPA एयर फिल्टर का उपयोग', 'बिना हवा के सूखी झाड़ू लगाना', 'अंदर डीजल जनरेटर चलाना'],
          correctIndex: 1,
          explanation: 'खाना पकाते समय एग्जॉस्ट और HEPA फिल्टर बारीक धुएं के कणों को हटाने में मदद करते हैं।',
        },
        {
          id: 9,
          question: 'कार्बन मोनोऑक्साइड (CO) विशेष रूप से खतरनाक क्यों है?',
          options: ['इसकी तेज गंध होती है', 'यह रंगहीन, गंधहीन है और रक्त में ऑक्सीजन रोकती है', 'यह बारिश को हरा करती है', 'केवल पौधों को नुकसान पहुंचाती है'],
          correctIndex: 1,
          explanation: 'CO हीमोग्लोबिन से ऑक्सीजन की तुलना में 200 गुना तेजी से जुड़ती है और बिना गंध के नुकसान पहुंचाती है।',
        },
        {
          id: 10,
          question: 'प्रति व्यक्ति सबसे कम वाहन प्रदूषण किस यात्रा विकल्प से होता है?',
          options: ['अकेले ट्रैफिक में कार चलाना', 'सार्वजनिक परिवहन, साइकिल या पैदल चलना', 'बार-बार तेज एक्सीलरेट करना', 'कम हवा वाले टायर से चलना'],
          correctIndex: 1,
          explanation: 'पैदल, साइकिल और सार्वजनिक परिवहन प्रति व्यक्ति ईंधन दहन और उत्सर्जन को काफी कम करते हैं।',
        },
      ],
    },
    reports: {
      title: 'वायु गुणवत्ता रिपोर्ट और PDF निर्यात',
      subtitle: 'वर्तमान शहर की पूर्ण रिपोर्ट देखें और रिकॉर्ड या साझा करने के लिए PDF डाउनलोड करें।',
      downloadPdf: 'PDF रिपोर्ट डाउनलोड करें',
      downloading: 'PDF तैयार हो रही है...',
      downloadSuccess: 'PDF रिपोर्ट सफलतापूर्वक डाउनलोड हुई।',
      includeForecast: '24 घंटे का पूर्वानुमान और सर्वोत्तम समय शामिल करें',
      includeHealth: 'स्वास्थ्य सलाह शामिल करें',
      previewTitle: 'रिपोर्ट पूर्वावलोकन',
      generatedOn: 'निर्माण तिथि',
      cityReportFor: 'AirAware पर्यावरण रिपोर्ट',
    },
    tips: {
      title: 'प्रदूषण के स्रोत और बचाव के उपाय',
      subtitle: 'जानें कि शहरी वायु प्रदूषण कहां से आता है और हर व्यक्ति इसे कम करने में कैसे मदद कर सकता है।',
      sourcesTitle: 'प्रमुख प्रदूषण स्रोत',
      sourcesSubtitle: 'शहरी कण और गैसीय प्रदूषण के मुख्य योगदानकर्ता।',
      actionsTitle: 'प्रदूषण कम करने के व्यावहारिक उपाय',
      actionsSubtitle: 'घर, सड़क और मोहल्ले में स्वच्छ हवा के लिए प्रभावी आदतें।',
      sources: [
        { title: 'वाहन धुआं और ब्रेक धूल', share: '~35%', detail: 'डीजल ट्रक, दोपहिया वाहन, ट्रैफिक में खड़े इंजन और टायर-ब्रेक घिसाव से PM2.5, NO2 व CO निकलते हैं।' },
        { title: 'निर्माण और सड़क की धूल', share: '~22%', detail: 'खुली मिट्टी, तोड़फोड़ और कच्चे किनारों से सूखे दिनों में PM10 धूल हवा में उड़ती है।' },
        { title: 'औद्योगिक व बिजली उत्पादन उत्सर्जन', share: '~20%', detail: 'कोयला बॉयलर, भट्ठियां और बैकअप जनरेटर SO2, NOx व कालिख छोड़ते हैं।' },
        { title: 'कचरा और पराली जलाना', share: '~15%', detail: 'खुले में सूखे पत्ते, प्लास्टिक या फसल अवशेष जलाने से धुएं में अचानक भारी उछाल आता है।' },
        { title: 'घरेलू ईंधन और रसोई धुआं', share: '~8%', detail: 'बिना वेंटिलेशन वाले चूल्हे और रासायनिक स्प्रे घर के अंदर PM2.5 बढ़ाते हैं।' },
      ],
      actions: [
        { title: 'छोटी दूरी के लिए पैदल, साइकिल या मेट्रो चुनें', impact: 'उच्च प्रभाव', detail: 'कम दूरी की कार यात्रा में प्रति किलोमीटर प्रदूषण सबसे अधिक होता है।' },
        { title: 'पत्ते, प्लास्टिक या कचरा कभी न जलाएं', impact: 'उच्च प्रभाव', detail: 'खुले में जलाने से जहरीला धुआं फैलता है; जैविक कचरे से खाद बनाएं।' },
        { title: 'किचन एग्जॉस्ट और गीला पोंछा अपनाएं', impact: 'घरेलू स्वास्थ्य', detail: 'रसोई का धुआं बाहर निकालें और सूखी झाड़ू के बजाय गीले कपड़े से धूल साफ करें।' },
        { title: 'टायर प्रेशर सही रखें और सिग्नल पर इंजन बंद करें', impact: 'तुरंत लाभ', detail: '30 सेकंड से अधिक रुकने पर इंजन बंद करने से ईंधन बचता है और चौराहों की हवा साफ रहती है।' },
        { title: 'शहरी हरियाली और ढके हुए निर्माण का समर्थन करें', impact: 'सामुदायिक', detail: 'पेड़ धूल के कणों को रोकते हैं और तापमान कम रखकर ओज़ोन निर्माण घटाते हैं।' },
        { title: 'व्यायाम से पहले दैनिक AQI पूर्वानुमान देखें', impact: 'व्यक्तिगत स्वास्थ्य', detail: 'AirAware डैशबोर्ड पर बताए गए सबसे स्वच्छ 3-घंटे के समय में बाहर निकलें।' },
      ],
    },
    footer: {
      disclaimer: 'AirAware पर्यावरणीय निगरानी और शैक्षिक जानकारी प्रदान करता है। चिकित्सीय आपात स्थिति में डॉक्टर से परामर्श लें।',
      copyright: '© 2026 AirAware · स्वच्छ वायु जानकारी',
    },
  },
  mr: {
    appName: 'AirAware',
    tagline: 'रिअल-टाइम हवा गुणवत्ता निरीक्षण, अंदाज आणि उपयुक्त आरोग्य मार्गदर्शन.',
    nav: {
      home: 'मुख्यपृष्ठ',
      compare: 'तुलना',
      map: 'नकाशा',
      quiz: 'प्रश्नमंजुषा',
      reports: 'अहवाल',
      tips: 'उपाय',
      language: 'भाषा',
      lightMode: 'लाइट मोड सुरू करा',
      darkMode: 'डार्क मोड सुरू करा',
      menu: 'मेनू उघडा',
    },
    search: {
      placeholder: 'कोणतेही शहर शोधा (उदा. पुणे, मुंबई, दिल्ली, टोकियो)',
      button: 'शोधा',
      detectLocation: 'स्थान ओळखा',
      detecting: 'शोधत आहे...',
      quickCities: 'प्रमुख केंद्रे',
      liveLabel: 'थेट डेटा',
      sampleLabel: 'नमुना केंद्र डेटा',
      locationError: 'स्थान परवानगी नाकारली आहे. जवळचे केंद्र दाखवत आहोत.',
      notFound: 'थेट केंद्र उपलब्ध नाही; अंदाजे हवा गुणवत्ता डेटा दाखवत आहोत.',
    },
    aqi: {
      title: 'हवा गुणवत्ता निर्देशांक (AQI)',
      scaleLabel: 'US-EPA प्रमाण (0–500)',
      updatedAt: 'अद्ययावत',
      mainPollutant: 'मुख्य प्रदूषक',
      categories: {
        good: { label: 'चांगली (Good)', summary: 'हवेची गुणवत्ता समाधानकारक असून आरोग्यास धोका नाही.' },
        moderate: { label: 'मध्यम (Moderate)', summary: 'हवा स्वीकारार्ह आहे; अतिसंवेदनशील लोकांनी काळजी घ्यावी.' },
        sensitive: { label: 'संवेदनशील गटांसाठी अयोग्य', summary: 'मुले, ज्येष्ठ आणि श्वसन विकार असलेल्यांना त्रास होऊ शकतो.' },
        unhealthy: { label: 'अस्वस्थ (Unhealthy)', summary: 'सर्वांवर आरोग्याचा परिणाम होऊ शकतो; बाहेरील श्रम कमी करा.' },
        veryUnhealthy: { label: 'अतिशय अस्वस्थ', summary: 'आरोग्य इशारा: सर्वांसाठी श्वसनाचा त्रास वाढू शकतो.' },
        hazardous: { label: 'धोकादायक (Hazardous)', summary: 'आणीबाणीची स्थिती; घराबाहेर पडणे टाळा.' },
      },
    },
    weather: {
      title: 'स्थानिक हवामान',
      temperature: 'तापमान',
      feelsLike: 'जाणवणारे तापमान',
      humidity: 'आर्द्रता',
      windSpeed: 'वाऱ्याचा वेग',
      windDirection: 'वाऱ्याची दिशा',
    },
    dailyReport: {
      title: 'दैनिक AQI अहवाल',
      average: 'दैनिक सरासरी',
      peakHour: 'उच्चांक वेळ',
      peakAqi: 'कमाल AQI',
      mainPollutant: 'प्रमुख प्रदूषक',
      bestTimeTitle: 'बाहेर जाण्याची सर्वोत्तम वेळ',
      bestTimeWindow: 'शिफारस केलेली वेळ',
      expectedAqi: 'अपेक्षित सरासरी AQI',
      bestTimeNote: 'पुढील २४ तासांतील सर्वात कमी प्रदूषणाचा ३ तासांचा कालावधी.',
    },
    alerts: {
      title: 'AQI मर्यादा सूचना',
      thresholdLabel: 'सूचना मर्यादा (AQI)',
      enableAlerts: 'अ‍ॅप सूचना',
      browserNotifications: 'ब्राउझर सूचना',
      browserSupported: 'सक्रिय',
      browserDenied: 'ब्राउझरमध्ये परवानगी नाकारली',
      activeWarningTitle: 'हवा गुणवत्ता मर्यादा ओलांडली',
      activeWarningBody: 'सध्याचा AQI तुमच्या ठरवलेल्या मर्यादेपेक्षा जास्त आहे.',
      dismiss: 'बंद करा',
      withinLimit: 'हवेची गुणवत्ता तुमच्या ठरवलेल्या मर्यादेत आहे.',
    },
    pollutants: {
      title: 'प्रदूषक तपशील',
      subtitle: 'हवेतील प्रदूषकांचे प्रमाण आणि प्रत्येक घटकाचा फुफ्फुसांवर होणारा परिणाम.',
      unitUg: 'µg/m³',
      items: {
        pm25: {
          name: 'PM2.5',
          fullName: 'सूक्ष्म धूलिकण',
          description: 'वाहन धूर आणि धुरातील ≤2.5 µm कण जे फुफ्फुसांत खोलवर आणि रक्तात प्रवेश करतात.',
        },
        pm10: {
          name: 'PM10',
          fullName: 'स्थूल धूलिकण',
          description: 'धूळ, परागकण आणि बांधकामातील कण (≤10 µm) ज्यामुळे घसा व डोळ्यांची जळजळ होते.',
        },
        no2: {
          name: 'NO2',
          fullName: 'नायट्रोजन डायऑक्साइड',
          description: 'वाहतूक आणि वीज प्रकल्पांतून येणारा वायू जो श्वसनमार्गात दाह निर्माण करतो.',
        },
        so2: {
          name: 'SO2',
          fullName: 'सल्फर डायऑक्साइड',
          description: 'कोळसा व औद्योगिक इंधनातून बाहेर पडणारा तीव्र वायू; दम्याचा त्रास वाढवतो.',
        },
        co: {
          name: 'CO',
          fullName: 'कार्बन मोनोऑक्साइड',
          description: 'अपूर्ण ज्वलनातून तयार होणारा रंगहीन वायू जो रक्तातील ऑक्सिजन वहन कमी करतो.',
        },
        o3: {
          name: 'O3',
          fullName: 'भू-स्तरीय ओझोन',
          description: 'सूर्यप्रकाश आणि वाहन वायूंच्या अभिक्रियेतून तयार होतो; छातीत जडपणा आणतो.',
        },
      },
    },
    charts: {
      forecastTitle: 'AQI अंदाज',
      forecastSubtitle: 'पुढील २४ ते ७२ तासांतील अपेक्षित हवा गुणवत्ता.',
      historyTitle: 'ऐतिहासिक AQI कल',
      historySubtitle: 'मागील दिवसांतील दैनिक सरासरी आणि कमाल AQI कल.',
      hours24: '२४ तास',
      hours48: '४८ तास',
      hours72: '७२ तास',
      days7: '७ दिवस',
      days30: '३० दिवस',
      aqiLabel: 'अंदाजित AQI',
      avgAqiLabel: 'दैनिक सरासरी AQI',
      maxAqiLabel: 'दैनिक कमाल AQI',
    },
    health: {
      title: 'वैयक्तिक आरोग्य सल्ला',
      subtitle: 'सध्याच्या हवेच्या स्थितीनुसार योग्य खबरदारी पाहण्यासाठी गट निवडा.',
      groups: {
        general: 'सर्वसामान्य नागरिक',
        children: 'लहान मुले',
        elderly: 'ज्येष्ठ नागरिक',
        respiratory: 'दमा व हृदयविकार',
        athletes: 'खेळाडू',
      },
      advice: {
        general: {
          low: 'चालणे, सायकल चालवणे आणि खिडक्या उघड्या ठेवण्यासाठी उत्तम दिवस आहे.',
          elevated: 'नियमित कामे सुरक्षित आहेत; गर्दीच्या रस्त्याजवळ घसा खवखवल्यास विश्रांती घ्या.',
          high: 'बाहेरील कष्टाची कामे कमी करा, गर्दीच्या वेळी खिडक्या बंद ठेवा आणि बाहेर N95 मास्क वापरा.',
        },
        children: {
          low: 'मैदानावर खेळणे आणि शाळेतील क्रीडा उपक्रम पूर्णपणे सुरक्षित आहेत.',
          elevated: 'मुख्य रस्त्यांपासून दूर बाग निवडा आणि खेळताना खोकल्यावर लक्ष ठेवा.',
          high: 'खेळ घरामध्ये ठेवा; शक्य असल्यास खोलीत एअर प्युरिफायर वापरा.',
        },
        elderly: {
          low: 'सकाळच्या फिरण्यासाठी आणि दैनंदिन कामांसाठी हवा अनुकूल आहे.',
          elevated: 'फिरण्यासाठी शिफारस केलेली कमी-AQI वेळ निवडा आणि धूळयुक्त चौक टाळा.',
          high: 'शक्यतो घरातच राहा, श्वास व रक्तदाबावर लक्ष ठेवा आणि बाहेर जाताना मास्क लावा.',
        },
        respiratory: {
          low: 'प्रदूषणाचा धोका कमी आहे; नियमित औषधे डॉक्टरांच्या सल्ल्याने सुरू ठेवा.',
          elevated: 'इनहेलर सोबत ठेवा आणि धूर किंवा जास्त वाहतुकीजवळ जास्त वेळ थांबू नका.',
          high: 'बाहेर जाणे टाळा, घरात HEPA फिल्टर वापरा आणि लक्षणे वाढल्यास डॉक्टरांचा सल्ला घ्या.',
        },
        athletes: {
          low: 'सहनशक्तीचा सराव, धावणे आणि बाहेरील स्पर्धांसाठी सर्वोत्तम हवामान आहे.',
          elevated: 'कठीण सराव दिवसातील सर्वात स्वच्छ वेळेमध्ये करा.',
          high: 'व्यायाम इनडोअर जिममध्ये करा; वेगाने श्वास घेतल्याने जास्त धूलिकण फुफ्फुसांत जातात.',
        },
      },
    },
    compare: {
      title: 'शहरांची तुलना',
      subtitle: '२ ते ४ शहरे निवडून AQI, मुख्य प्रदूषक आणि हवामानाची एकत्रित तुलना करा.',
      selectHint: 'खाली शहरे निवडा (२–४ निवडलेली):',
      selectedCount: 'निवडलेली',
      chartTitle: 'AQI आणि PM2.5 तुलनात्मक आलेख',
      tableTitle: 'सविस्तर शहर तक्ता',
      cityCol: 'शहर',
      aqiCol: 'AQI',
      categoryCol: 'श्रेणी',
      mainCol: 'मुख्य प्रदूषक',
      tempCol: 'तापमान / आर्द्रता',
      minWarning: 'तुलनेसाठी किमान २ शहरे निवडा.',
      maxWarning: 'एका वेळी कमाल ४ शहरांची तुलना करता येते.',
    },
    map: {
      title: 'संवादात्मक हवा गुणवत्ता नकाशा',
      subtitle: 'AQI रंगानुसार केंद्रे पहा. तपशील पाहण्यासाठी कोणत्याही चिन्हावर क्लिक करा.',
      legendTitle: 'AQI रंग प्रमाण',
      inspectCity: 'निवडलेले केंद्र',
      setActiveCity: 'डॅशबोर्डवर उघडा',
      activeBadge: 'डॅशबोर्डवर सक्रिय',
      stationListTitle: 'निरीक्षण केंद्रे',
    },
    quiz: {
      title: 'प्रदूषण जनजागृती प्रश्नमंजुषा',
      subtitle: 'हवेची गुणवत्ता, आरोग्य आणि स्वच्छ हवेच्या सवयींवरील १० प्रश्नांद्वारे तुमचे ज्ञान तपासा.',
      questionProgress: 'प्रश्न',
      nextQuestion: 'पुढील प्रश्न',
      finishQuiz: 'निकाल पहा',
      correctFeedback: 'बरोबर उत्तर!',
      incorrectFeedback: 'चूक उत्तर.',
      scoreTitle: 'प्रश्नमंजुषा पूर्ण',
      scoreSummary: 'तुमची बरोबर उत्तरे:',
      retake: 'पुन्हा सोडवा',
      tierExcellent: 'स्वच्छ हवा विजेता! तुम्हाला हवा प्रदूषण व संरक्षणाची उत्तम माहिती आहे.',
      tierGood: 'चांगली माहिती! तुमचे ज्ञान अधिक पक्के करण्यासाठी स्पष्टीकरणे वाचा.',
      tierKeepLearning: 'छान सुरुवात! अधिक माहितीसाठी प्रदूषक तपशील आणि उपाय विभाग पहा.',
      questions: [
        {
          id: 1,
          question: 'कोणत्या आकाराचे धूलिकण फुफ्फुसांत खोलवर आणि रक्तात प्रवेश करू शकतात?',
          options: ['PM10', 'PM2.5', 'रस्त्यावरील मोठी धूळ', 'फुलांचे परागकण'],
          correctIndex: 1,
          explanation: 'PM2.5 कण 2.5 मायक्रोमीटरपेक्षा लहान असतात—मानवी केसापेक्षा सुमारे 30 पट बारीक.',
        },
        {
          id: 2,
          question: 'US-EPA प्रमाणावर कोणती AQI श्रेणी "चांगली (Good)" मानली जाते?',
          options: ['0 ते 50', '51 ते 100', '101 ते 150', '151 ते 200'],
          correctIndex: 0,
          explanation: '0 ते 50 दरम्यान AQI स्वच्छ हवा आणि कमीतकमी आरोग्य धोका दर्शवतो.',
        },
        {
          id: 3,
          question: 'भू-स्तरीय ओझोन (O3) प्रामुख्याने कशामुळे तयार होतो?',
          options: ['समुद्राच्या लाटांमुळे', 'सूर्यप्रकाश आणि NOx व बाष्पशील वायूंच्या अभिक्रियेने', 'रात्री झाडांमुळे', 'पावसामुळे'],
          correctIndex: 1,
          explanation: 'वाहतूक आणि उद्योगांतील वायू सूर्यप्रकाशात रासायनिक अभिक्रिया करून जमिनीजवळ ओझोन तयार करतात.',
        },
        {
          id: 4,
          question: 'PM2.5 कणांपासून बचावासाठी कोणता मास्क सर्वाधिक प्रभावी आहे?',
          options: ['सैल कापडी स्कार्फ', 'एकेरी सुती मास्क', 'योग्य बसवलेला N95 / FFP2 मास्क', 'फक्त प्लास्टिक फेस शील्ड'],
          correctIndex: 2,
          explanation: 'प्रमाणित N95 किंवा FFP2 मास्क चेहऱ्यावर नीट बसल्यास 95% पर्यंत सूक्ष्म कण अडवतात.',
        },
        {
          id: 5,
          question: 'थंड हिवाळ्याच्या सकाळी हवा प्रदूषण जास्त का वाढते?',
          options: ['जोराच्या वाऱ्यामुळे', 'तापमान व्युत्क्रमणामुळे (Inversion) धूर जमिनीजवळ अडकतो', 'उन्हामुळे कण वाढतात', 'आर्द्रतेमुळे ऑक्सिजन तयार होतो'],
          correctIndex: 1,
          explanation: 'वरील उबदार थराखाली थंड हवा अडकल्याने वाहतूक आणि चूल-धूर वर पसरू शकत नाही.',
        },
        {
          id: 6,
          question: 'शहरांमध्ये नायट्रोजन डायऑक्साइड (NO2) चा मुख्य स्रोत कोणता?',
          options: ['वाहने आणि वीज प्रकल्पांतील इंधन ज्वलन', 'घरातील झाडे', 'सौर पॅनेल', 'पाण्याचे नळ'],
          correctIndex: 0,
          explanation: 'वाहनांची इंजिने आणि औष्णिक वीज केंद्रे यांतील उच्च तापमान ज्वलनातून NO2 तयार होतो.',
        },
        {
          id: 7,
          question: 'AQI 150 पेक्षा जास्त असताना बाहेर जोराचा व्यायाम का टाळावा?',
          options: ['हवा थंड होते म्हणून', 'वेगाने श्वास घेतल्याने अनेक पटींनी अधिक प्रदूषक फुफ्फुसांत जातात', 'बूट लवकर झिजतात', 'सूर्यप्रकाश थांबतो'],
          correctIndex: 1,
          explanation: 'व्यायामादरम्यान श्वासोच्छ्वासाचा वेग 10 पटींपर्यंत वाढतो, ज्यामुळे जास्त कण शरीरात जातात.',
        },
        {
          id: 8,
          question: 'घरातील हवेतील सूक्ष्म कण कमी करण्याची उत्तम सवय कोणती?',
          options: ['खिडक्या बंद ठेवून धूप जाळणे', 'स्वयंपाकघरातील चिमणी व HEPA फिल्टर वापरणे', 'हवेशिवाय कोरडी झाडू मारणे', 'घरात डिझेल जनरेटर चालवणे'],
          correctIndex: 1,
          explanation: 'स्वयंपाकाचा धूर बाहेर काढणारा एक्झॉस्ट आणि HEPA फिल्टर घरातील हवा स्वच्छ ठेवतात.',
        },
        {
          id: 9,
          question: 'कार्बन मोनोऑक्साइड (CO) विशेष धोकादायक का आहे?',
          options: ['त्याला तीव्र वास असतो', 'तो रंगहीन, गंधहीन असून रक्तातील ऑक्सिजन वहन थांबवतो', 'पाऊस हिरवा करतो', 'फक्त झाडांना बाधक आहे'],
          correctIndex: 1,
          explanation: 'CO हिमोग्लोबिनशी ऑक्सिजनपेक्षा 200 पट वेगाने जोडला जातो आणि कोणत्याही वासाशिवाय धोका निर्माण करतो.',
        },
        {
          id: 10,
          question: 'प्रवासासाठी प्रति व्यक्ती सर्वात कमी प्रदूषण कशामुळे होते?',
          options: ['एकट्याने ट्रॅफिकमध्ये कार चालवणे', 'सार्वजनिक वाहतूक, सायकल किंवा पायी प्रवास', 'वारंवार जोरात वेग वाढवणे', 'कमी हवा असलेल्या टायरने चालवणे'],
          correctIndex: 1,
          explanation: 'पायी, सायकल आणि सार्वजनिक वाहतूक प्रति प्रवासी इंधन ज्वलन आणि उत्सर्जन लक्षणीयरीत्या घटवतात.',
        },
      ],
    },
    reports: {
      title: 'हवा गुणवत्ता अहवाल आणि PDF डाउनलोड',
      subtitle: 'निवडलेल्या शहराचा संपूर्ण अहवाल पहा आणि नोंदीसाठी PDF डाउनलोड करा.',
      downloadPdf: 'PDF अहवाल डाउनलोड करा',
      downloading: 'PDF तयार होत आहे...',
      downloadSuccess: 'PDF अहवाल यशस्वीरित्या डाउनलोड झाला.',
      includeForecast: '२४ तासांचा अंदाज आणि सर्वोत्तम वेळ समाविष्ट करा',
      includeHealth: 'आरोग्य सल्ला समाविष्ट करा',
      previewTitle: 'अहवाल पूर्वावलोकन',
      generatedOn: 'तयार दिनांक',
      cityReportFor: 'AirAware पर्यावरण अहवाल',
    },
    tips: {
      title: 'प्रदूषणाचे स्रोत आणि कमी करण्याचे उपाय',
      subtitle: 'शहरातील हवा प्रदूषण कशामुळे होते आणि ते कमी करण्यासाठी प्रत्येकजण काय करू शकतो ते जाणून घ्या.',
      sourcesTitle: 'प्रदूषणाचे प्रमुख स्रोत',
      sourcesSubtitle: 'शहरी धूलिकण आणि वायू प्रदूषणातील मुख्य घटक.',
      actionsTitle: 'प्रदूषण कमी करण्याचे व्यावहारिक उपाय',
      actionsSubtitle: 'घर, रस्ता आणि परिसरात स्वच्छ हवेसाठी प्रभावी सवयी.',
      sources: [
        { title: 'वाहनांचा धूर आणि ब्रेक धूळ', share: '~35%', detail: 'डिझेल ट्रक, दुचाकी, सिग्नलवर सुरू असलेली इंजिने आणि टायर-ब्रेक घासण्यामुळे PM2.5, NO2 आणि CO वाढतात.' },
        { title: 'बांधकाम आणि रस्त्यावरील धूळ', share: '~22%', detail: 'उघडी माती, पाडकाम आणि कच्चे रस्ते यांमुळे कोरड्या वाऱ्यात PM10 कण हवेत पसरतात.' },
        { title: 'उद्योग आणि वीज प्रकल्प उत्सर्जन', share: '~20%', detail: 'कोळसा बॉयलर, भट्ट्या आणि जनरेटर यांतून SO2, NOx आणि काजळी बाहेर पडते.' },
        { title: 'कचरा आणि पालापाचोळा जाळणे', share: '~15%', detail: 'उघड्यावर कचरा, प्लास्टिक किंवा शेतीचे अवशेष जाळल्याने धुराची तीव्र पातळी वाढते.' },
        { title: 'घरगुती इंधन आणि स्वयंपाक धूर', share: '~8%', detail: 'अपुरी हवा खेळती असलेली चूल आणि रासायनिक स्प्रे घरातील PM2.5 वाढवतात.' },
      ],
      actions: [
        { title: 'जवळच्या प्रवासासाठी चालणे, सायकल किंवा बस निवडा', impact: 'मोठा परिणाम', detail: 'कमी अंतराच्या कार प्रवासात प्रति किलोमीटर सर्वात जास्त प्रदूषण होते.' },
        { title: 'पालापाचोळा, प्लास्टिक किंवा कचरा कधीही जाळू नका', impact: 'मोठा परिणाम', detail: 'उघड्यावर जाळल्याने विषारी धूर पसरतो; ओल्या कचऱ्यापासून कंपोस्ट खत बनवा.' },
        { title: 'स्वयंपाकघरात एक्झॉस्ट आणि ओले पुसणे वापरा', impact: 'घरगुती आरोग्य', detail: 'स्वयंपाकाचा धूर बाहेर सोडा आणि कोरड्या झाडूऐवजी ओल्या फडक्याने धूळ काढा.' },
        { title: 'टायर हवा योग्य ठेवा आणि सिग्नलवर इंजिन बंद करा', impact: 'त्वरित फायदा', detail: '३० सेकंदांपेक्षा जास्त थांबल्यास इंजिन बंद केल्याने इंधन वाचते आणि चौकातील धूर कमी होतो.' },
        { title: 'शहरी वृक्षलागवड आणि झाकलेल्या बांधकामास पाठिंबा द्या', impact: 'सामूहिक', detail: 'झाडे धूलिकण अडवतात आणि उष्णता कमी ठेवून भू-स्तरीय ओझोन घटवतात.' },
        { title: 'व्यायामापूर्वी दैनिक AQI अंदाज तपासा', impact: 'वैयक्तिक आरोग्य', detail: 'AirAware डॅशबोर्डवर दाखवलेल्या सर्वात स्वच्छ ३ तासांच्या वेळेत बाहेर पडा.' },
      ],
    },
    footer: {
      disclaimer: 'AirAware पर्यावरणीय निरीक्षण आणि शैक्षणिक मार्गदर्शन देते. वैद्यकीय आणीबाणीसाठी डॉक्टरांचा सल्ला घ्या.',
      copyright: '© 2026 AirAware · स्वच्छ हवा माहिती',
    },
  },
};
