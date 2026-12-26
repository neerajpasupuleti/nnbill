import type { LangCode } from './i18n'

export type OptionLabels = {
  business: Record<string, { label: string; desc: string; example: string }>
  goals: Record<string, { label: string; desc: string }>
  sizes: Record<string, { label: string; desc: string }>
  workflowTitles: Record<string, string>
  workflowSummaries: Record<string, string>
  workflowStepLabels: Record<string, string[]>
  goalSummary: Record<string, string>
  sizeSummary: Record<string, string>
}

const en: OptionLabels = {
  business: {
    restaurant: { label: 'Restaurant / Cafe', desc: 'Tables, orders & menus', example: 'a busy cafe' },
    retail: { label: 'Retail store', desc: 'Products, checkout & sales', example: 'a retail counter' },
    grocery: { label: 'Grocery / Supermarket', desc: 'Fast billing & stock', example: 'a neighborhood supermarket' },
    salon: { label: 'Salon / Wellness', desc: 'Appointments & services', example: 'a modern salon' },
    services: { label: 'Services', desc: 'Clients, jobs & invoices', example: 'a service business' },
    other: { label: 'Something else', desc: 'We will adapt to you', example: 'your business' },
  },
  goals: {
    billing: { label: 'Faster billing', desc: 'Clean invoices and quick checkout' },
    inventory: { label: 'Stock control', desc: 'Know what is in, low, or moving' },
    customers: { label: 'Customer relationships', desc: 'Remember the people behind every sale' },
    insights: { label: 'Business insights', desc: 'See what is working at a glance' },
  },
  sizes: {
    solo: { label: 'Just me', desc: 'I run it myself' },
    small: { label: '2 - 5 people', desc: 'A small, tight team' },
    growing: { label: '6 - 20 people', desc: 'Growing and moving fast' },
    multi: { label: '20+ / multiple locations', desc: 'Built to scale' },
  },
  workflowTitles: {
    restaurant: 'A smoother shift for your restaurant',
    retail: 'A cleaner day at the counter',
    grocery: 'Built for the rush hour',
    salon: 'A calmer day at your salon',
    services: 'Professional, from quote to paid',
    other: 'A workflow that fits you',
  },
  workflowSummaries: {
    restaurant: 'From the first order to the end-of-day total, everything stays in one flow.',
    retail: 'Scan, bill, and track every sale without juggling tools.',
    grocery: 'Fast billing and clear stock for a store that never slows down.',
    salon: 'Services, clients, and billing - beautifully in sync.',
    services: 'Manage clients and invoices without the messy back-and-forth.',
    other: 'NN BILL adapts to the way your business actually runs.',
  },
  workflowStepLabels: {
    restaurant: ['Take the order', 'Bill in seconds', 'Stock updates itself', 'See the day clearly'],
    retail: ['Add products to bill', 'Checkout, your way', 'Inventory stays accurate', 'Know what sells'],
    grocery: ['Quick-scan billing', 'Professional receipts', 'Track fast-moving stock', 'Margins at a glance'],
    salon: ['Book the appointment', 'Know your client', 'Bill with ease', 'Grow with insight'],
    services: ['Capture the job', 'Send a sharp invoice', 'Track every client', 'See your momentum'],
    other: ['Set up your way', 'Bill with confidence', 'Track what matters', 'Decide with clarity'],
  },
  goalSummary: { billing: 'Faster billing', inventory: 'Stock control', customers: 'Customer relationships', insights: 'Business insights' },
  sizeSummary: { solo: 'Solo', small: '2-5 people', growing: '6-20 people', multi: '20+ / multi-location' },
}

const hi: OptionLabels = {
  business: {
    restaurant: { label: 'रेस्टोरेंट / कैफे', desc: 'टेबल, ऑर्डर और मेन्यू', example: 'एक व्यस्त कैफे' },
    retail: { label: 'रिटेल स्टोर', desc: 'उत्पाद, कैश काउंटर और बिक्री', example: 'एक रिटेल काउंटर' },
    grocery: { label: 'किराना / सुपरमार्केट', desc: 'तेज़ बिलिंग और स्टॉक', example: 'एक आस-पास का सुपरमार्केट' },
    salon: { label: 'सैलून / वेलनेस', desc: 'अपॉइंटमेंट और सेवाएँ', example: 'एक आधुनिक सैलून' },
    services: { label: 'सेवाएँ', desc: 'ग्राहक, काम और इनवॉइस', example: 'एक सेवा व्यवसाय' },
    other: { label: 'कुछ और', desc: 'हम आपके अनुसार ढलेंगे', example: 'आपका व्यवसाय' },
  },
  goals: {
    billing: { label: 'तेज़ बिलिंग', desc: 'साफ़ इनवॉइस और तुरंत चेकआउट' },
    inventory: { label: 'स्टॉक नियंत्रण', desc: 'जानें क्या है, क्या कम है, क्या बिक रहा है' },
    customers: { label: 'ग्राहक संबंध', desc: 'हर बिक्री के पीछे के ग्राहक को याद रखें' },
    insights: { label: 'व्यवसाय की जानकारी', desc: 'एक नज़र में देखें क्या काम कर रहा है' },
  },
  sizes: {
    solo: { label: 'सिर्फ़ मैं', desc: 'मैं खुद चलाता/चलाती हूँ' },
    small: { label: '2 - 5 लोग', desc: 'एक छोटी, मिली-जुली टीम' },
    growing: { label: '6 - 20 लोग', desc: 'बढ़ रहे हैं, तेज़ी से आगे' },
    multi: { label: '20+ / कई जगहें', desc: 'बढ़ने के लिए बना' },
  },
  workflowTitles: {
    restaurant: 'आपके रेस्टोरेंट के लिए आसान शिफ्ट',
    retail: 'काउंटर पर एक साफ़ दिन',
    grocery: 'व्यस्त समय के लिए तैयार',
    salon: 'आपके सैलून के लिए शांत दिन',
    services: 'कोटेशन से पेमेंट तक, सब व्यवस्थित',
    other: 'आपके अनुकूल एक वर्कफ़्लो',
  },
  workflowSummaries: {
    restaurant: 'पहले ऑर्डर से दिन का अंतिम हिसाब तक, सब एक ही प्रवाह में।',
    retail: 'स्कैन करें, बिल बनाएँ और हर बिक्री को ट्रैक करें।',
    grocery: 'तेज़ बिलिंग और स्पष्ट स्टॉक, बिना रुके।',
    salon: 'सेवाएँ, ग्राहक और बिलिंग - एक साथ तालमेल में।',
    services: 'ग्राहक और इनवॉइस बिना उलझन के संभालें।',
    other: 'NN BILL आपके व्यवसाय के चलने के तरीके के अनुसार ढलता है।',
  },
  workflowStepLabels: {
    restaurant: ['ऑर्डर लें', 'सेकंडों में बिल बनाएँ', 'स्टॉक अपने आप अपडेट', 'दिन का हिसाब साफ़'],
    retail: ['बिल में उत्पाद जोड़ें', 'अपने तरीके से चेकआउट', 'स्टॉक हमेशा सही', 'जानें क्या बिकता है'],
    grocery: ['त्वरित स्कैन बिलिंग', 'साफ़ रसीदें', 'तेज़ बिकने वाला स्टॉक', 'मार्जिन एक नज़र में'],
    salon: ['अपॉइंटमेंट बुक करें', 'ग्राहक को जानें', 'आसानी से बिल बनाएँ', 'जानकारी के साथ बढ़ें'],
    services: ['काम दर्ज करें', 'साफ़ इनवॉइस भेजें', 'हर ग्राहक को ट्रैक करें', 'अपनी प्रगति देखें'],
    other: ['अपने तरीके से सेट करें', 'भरोसे के साथ बिल बनाएँ', 'ज़रूरी चीज़ें ट्रैक करें', 'स्पष्टता से निर्णय लें'],
  },
  goalSummary: { billing: 'तेज़ बिलिंग', inventory: 'स्टॉक नियंत्रण', customers: 'ग्राहक संबंध', insights: 'व्यवसाय की जानकारी' },
  sizeSummary: { solo: 'अकेले', small: '2-5 लोग', growing: '6-20 लोग', multi: '20+ / कई जगहें' },
}

const te: OptionLabels = {
  business: {
    restaurant: { label: 'రెస్టారెంట్ / కేఫ్', desc: 'టేబుళ్లు, ఆర్డర్లు & మెనూలు', example: 'ఒక రద్దీగా ఉండే కేఫ్' },
    retail: { label: 'రిటైల్ దుకాణం', desc: 'ఉత్పత్తులు, చెకౌట్ & అమ్మకాలు', example: 'ఒక రిటైల్ కౌంటర్' },
    grocery: { label: 'కిరాణా / సూపర్ మార్కెట్', desc: 'వేగవంతమైన బిల్లింగ్ & స్టాక్', example: 'ఒక స్థానిక సూపర్ మార్కెట్' },
    salon: { label: 'సెలూన్ / వెల్నెస్', desc: 'అపాయింట్‌మెంట్లు & సేవలు', example: 'ఒక ఆధునిక సెలూన్' },
    services: { label: 'సేవలు', desc: 'కస్టమర్లు, పనులు & ఇన్‌వాయిస్‌లు', example: 'ఒక సేవా వ్యాపారం' },
    other: { label: 'వేరేదైనా', desc: 'మేము మీకు అనుగుణంగా మారుతాం', example: 'మీ వ్యాపారం' },
  },
  goals: {
    billing: { label: 'వేగవంతమైన బిల్లింగ్', desc: 'స్పష్టమైన ఇన్‌వాయిస్‌లు, త్వరిత చెకౌట్' },
    inventory: { label: 'స్టాక్ నియంత్రణ', desc: 'ఏది ఉంది, ఏది తక్కువ, ఏది అమ్ముడవుతోందో తెలుసుకోండి' },
    customers: { label: 'కస్టమర్ సంబంధాలు', desc: 'ప్రతి అమ్మకం వెనుక ఉన్నవారిని గుర్తుంచుకోండి' },
    insights: { label: 'వ్యాపార అంతర్దృష్టి', desc: 'ఏది పనిచేస్తోందో ఒక చూపులో చూడండి' },
  },
  sizes: {
    solo: { label: 'నేను మాత్రమే', desc: 'నేనే అంతా నడుపుతాను' },
    small: { label: '2 - 5 మంది', desc: 'చిన్న, దగ్గరి బృందం' },
    growing: { label: '6 - 20 మంది', desc: 'వేగంగా పెరుగుతోంది' },
    multi: { label: '20+ / అనేక శాఖలు', desc: 'పెరగడానికి రూపొందినది' },
  },
  workflowTitles: {
    restaurant: 'మీ రెస్టారెంట్‌కు సున్నితమైన షిఫ్ట్',
    retail: 'కౌంటర్ వద్ద స్పష్టమైన రోజు',
    grocery: 'రద్దీ సమయానికి సిద్ధంగా',
    salon: 'మీ సెలూన్‌కు ప్రశాంతమైన రోజు',
    services: 'కోట్ నుంచి చెల్లింపు వరకు, అంతా క్రమంగా',
    other: 'మీకు సరిపోయే వర్క్‌ఫ్లో',
  },
  workflowSummaries: {
    restaurant: 'మొదటి ఆర్డర్ నుంచి రోజు చివరి లెక్క వరకు అంతా ఒకే ప్రవాహంలో.',
    retail: 'స్కాన్ చేయండి, బిల్ చేయండి, ప్రతి అమ్మకాన్ని ట్రాక్ చేయండి.',
    grocery: 'వేగవంతమైన బిల్లింగ్ మరియు స్పష్టమైన స్టాక్, ఎప్పుడూ ఆగకుండా.',
    salon: 'సేవలు, కస్టమర్లు, బిల్లింగ్ - అన్నీ కలిసి సామరస్యంగా.',
    services: 'కస్టమర్లు మరియు ఇన్‌వాయిస్‌లను సులభంగా నిర్వహించండి.',
    other: 'NN BILL మీ వ్యాపారం నడిచే విధానానికి అనుగుణంగా మారుతుంది.',
  },
  workflowStepLabels: {
    restaurant: ['ఆర్డర్ తీసుకోండి', 'సెకన్లలో బిల్ చేయండి', 'స్టాక్ స్వయంగా అప్‌డేట్', 'రోజు లెక్క స్పష్టంగా'],
    retail: ['బిల్లులో ఉత్పత్తులు జోడించండి', 'మీ పద్ధతిలో చెకౌట్', 'స్టాక్ ఎల్లప్పుడూ ఖచ్చితం', 'ఏది అమ్ముడవుతుందో తెలుసుకోండి'],
    grocery: ['త్వరిత స్కాన్ బిల్లింగ్', 'నమ్మకమైన రసీదులు', 'వేగంగా అమ్ముడయ్యే స్టాక్', 'లాభం ఒక చూపులో'],
    salon: ['అపాయింట్‌మెంట్ బుక్ చేయండి', 'కస్టమర్‌ను తెలుసుకోండి', 'సులభంగా బిల్ చేయండి', 'అంతర్దృష్టితో పెరగండి'],
    services: ['పని నమోదు చేయండి', 'స్పష్టమైన ఇన్‌వాయిస్ పంపండి', 'ప్రతి కస్టమర్‌ను ట్రాక్ చేయండి', 'మీ పురోగతి చూడండి'],
    other: ['మీ పద్ధతిలో సెట్ చేయండి', 'నమ్మకంగా బిల్ చేయండి', 'కీలకమైన వాటిని ట్రాక్ చేయండి', 'స్పష్టతతో నిర్ణయం తీసుకోండి'],
  },
  goalSummary: { billing: 'వేగవంతమైన బిల్లింగ్', inventory: 'స్టాక్ నియంత్రణ', customers: 'కస్టమర్ సంబంధాలు', insights: 'వ్యాపార అంతర్దృష్టి' },
  sizeSummary: { solo: 'ఒక్కరే', small: '2-5 మంది', growing: '6-20 మంది', multi: '20+ / అనేక శాఖలు' },
}

const ta: OptionLabels = {
  business: {
    restaurant: { label: 'உணவகம் / கஃபே', desc: 'மேசைகள், ஆர்டர்கள் & பட்டியல்', example: 'பரபரப்பான ஒரு கஃபே' },
    retail: { label: 'சில்லறைக் கடை', desc: 'பொருட்கள், கடைநிலை & விற்பனை', example: 'ஒரு சில்லறை மையம்' },
    grocery: { label: 'மளிகை / சூப்பர்மார்க்கெட்', desc: 'விரைவு பில்லிங் & இருப்பு', example: 'அக்கம் பக்கத்து சூப்பர்மார்க்கெட்' },
    salon: { label: 'சலூன் / நலம்', desc: 'நேர முன்பதிவு & சேவைகள்', example: 'நவீன ஒரு சலூன்' },
    services: { label: 'சேவைகள்', desc: 'வாடிக்கையாளர்கள், பணிகள் & விலைப்பட்டியல்', example: 'ஒரு சேவை வணிகம்' },
    other: { label: 'வேறு ஏதாவது', desc: 'உங்களுக்கு ஏற்றபடி மாறுவோம்', example: 'உங்கள் வணிகம்' },
  },
  goals: {
    billing: { label: 'விரைவு பில்லிங்', desc: 'தெளிவான விலைப்பட்டியல், விரைவு கடைநிலை' },
    inventory: { label: 'இருப்பு கட்டுப்பாடு', desc: 'எது உள்ளது, எது குறைவு, எது விற்கிறது என அறியுங்கள்' },
    customers: { label: 'வாடிக்கையாளர் உறவுகள்', desc: 'ஒவ்வொரு விற்பனைக்கும் பின்னால் உள்ளவர்களை நினைவில் கொள்ளுங்கள்' },
    insights: { label: 'வணிக நுண்ணறிவு', desc: 'எது நன்கு செயல்படுகிறது என்பதை ஒரு பார்வையில் காணுங்கள்' },
  },
  sizes: {
    solo: { label: 'நான் மட்டும்', desc: 'அனைத்தையும் நானே நடத்துகிறேன்' },
    small: { label: '2 - 5 பேர்', desc: 'சிறிய, நெருக்கமான குழு' },
    growing: { label: '6 - 20 பேர்', desc: 'வேகமாக வளர்ந்து வருகிறது' },
    multi: { label: '20+ / பல கிளைகள்', desc: 'வளர வடிவமைக்கப்பட்டது' },
  },
  workflowTitles: {
    restaurant: 'உங்கள் உணவகத்திற்கு மென்மையான நாள்',
    retail: 'கடைநிலையில் தெளிவான நாள்',
    grocery: 'பரபரப்பு நேரத்திற்குத் தயார்',
    salon: 'உங்கள் சலூனுக்கு அமைதியான நாள்',
    services: 'மதிப்பீட்டிலிருந்து கட்டணம் வரை, அனைத்தும் ஒழுங்காக',
    other: 'உங்களுக்கு ஏற்ற பணிப்பாய்வு',
  },
  workflowSummaries: {
    restaurant: 'முதல் ஆர்டரிலிருந்து நாளின் இறுதி கணக்கு வரை அனைத்தும் ஒரே பாய்வில்.',
    retail: 'ஸ்கேன் செய்யுங்கள், பில் செய்யுங்கள், ஒவ்வொரு விற்பனையையும் கண்காணியுங்கள்.',
    grocery: 'விரைவு பில்லிங் மற்றும் தெளிவான இருப்பு, எப்போதும் தடையின்றி.',
    salon: 'சேவைகள், வாடிக்கையாளர்கள், பில்லிங் - அனைத்தும் ஒன்றிணைந்து.',
    services: 'வாடிக்கையாளர்கள் மற்றும் விலைப்பட்டியல்களை எளிதாக நிர்வகியுங்கள்.',
    other: 'NN BILL உங்கள் வணிகத்தின் இயங்கும் முறைக்கு ஏற்றபடி மாறும்.',
  },
  workflowStepLabels: {
    restaurant: ['ஆர்டர் எடுக்கவும்', 'நொடிகளில் பில் செய்யவும்', 'இருப்பு தானாகப் புதுப்பி', 'நாள் கணக்கு தெளிவாக'],
    retail: ['பில்லில் பொருட்களைச் சேர்க்கவும்', 'உங்கள் வழியில் கடைநிலை', 'இருப்பு எப்போதும் துல்லியம்', 'எது விற்கிறது என அறியவும்'],
    grocery: ['விரைவு ஸ்கேன் பில்லிங்', 'நம்பகமான ரசீதுகள்', 'வேகமாக விற்கும் இருப்பு', 'லாபம் ஒரு பார்வையில்'],
    salon: ['நேர முன்பதிவு செய்யவும்', 'வாடிக்கையாளரை அறியவும்', 'எளிதாக பில் செய்யவும்', 'நுண்ணறிவுடன் வளரவும்'],
    services: ['பணியைப் பதிவு செய்யவும்', 'தெளிவான விலைப்பட்டியல் அனுப்பவும்', 'ஒவ்வொரு வாடிக்கையாளரையும் கண்காணி', 'உங்கள் முன்னேற்றத்தைக் காணவும்'],
    other: ['உங்கள் வழியில் அமைக்கவும்', 'நம்பிக்கையுடன் பில் செய்யவும்', 'முக்கியமானவற்றைக் கண்காணி', 'தெளிவுடன் முடிவெடுக்கவும்'],
  },
  goalSummary: { billing: 'விரைவு பில்லிங்', inventory: 'இருப்பு கட்டுப்பாடு', customers: 'வாடிக்கையாளர் உறவுகள்', insights: 'வணிக நுண்ணறிவு' },
  sizeSummary: { solo: 'ஒருவரே', small: '2-5 பேர்', growing: '6-20 பேர்', multi: '20+ / பல கிளைகள்' },
}

const kn: OptionLabels = {
  business: {
    restaurant: { label: 'ರೆಸ್ಟಾರಂಟ್ / ಕೆಫೆ', desc: 'ಮೇಜುಗಳು, ಆರ್ಡರ್‌ಗಳು & ಮೆನುಗಳು', example: 'ಜನನಿಬಿಡ ಒಂದು ಕೆಫೆ' },
    retail: { label: 'ಚಿಲ್ಲರೆ ಅಂಗಡಿ', desc: 'ಉತ್ಪನ್ನಗಳು, ಬಿಲ್ಲಿಂಗ್ & ಮಾರಾಟ', example: 'ಒಂದು ಚಿಲ್ಲರೆ ಕೌಂಟರ್' },
    grocery: { label: 'ಕಿರಾಣಿ / ಸೂಪರ್‌ಮಾರ್ಕೆಟ್', desc: 'ವೇಗದ ಬಿಲ್ಲಿಂಗ್ & ಸ್ಟಾಕ್', example: 'ಹತ್ತಿರದ ಒಂದು ಸೂಪರ್‌ಮಾರ್ಕೆಟ್' },
    salon: { label: 'ಸಲೂನ್ / ವೆಲ್‌ನೆಸ್', desc: 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು & ಸೇವೆಗಳು', example: 'ಆಧುನಿಕ ಒಂದು ಸಲೂನ್' },
    services: { label: 'ಸೇವೆಗಳು', desc: 'ಗ್ರಾಹಕರು, ಕೆಲಸಗಳು & ಇನ್‌ವಾಯ್ಸ್‌ಗಳು', example: 'ಒಂದು ಸೇವಾ ವ್ಯವಹಾರ' },
    other: { label: 'ಬೇರೇನಾದರೂ', desc: 'ನಿಮಗೆ ಅನುಗುಣವಾಗಿ ಹೊಂದಿಕೊಳ್ಳುತ್ತೇವೆ', example: 'ನಿಮ್ಮ ವ್ಯವಹಾರ' },
  },
  goals: {
    billing: { label: 'ವೇಗದ ಬಿಲ್ಲಿಂಗ್', desc: 'ಸ್ಪಷ್ಟ ಇನ್‌ವಾಯ್ಸ್‌ಗಳು, ತ್ವರಿತ ಚೆಕ್‌ಔಟ್' },
    inventory: { label: 'ಸ್ಟಾಕ್ ನಿಯಂತ್ರಣ', desc: 'ಏನಿದೆ, ಏನು ಕಡಿಮೆ, ಏನು ಮಾರಾಟವಾಗುತ್ತದೆ ಎಂದು ತಿಳಿಯಿರಿ' },
    customers: { label: 'ಗ್ರಾಹಕ ಸಂಬಂಧಗಳು', desc: 'ಪ್ರತಿ ಮಾರಾಟದ ಹಿಂದಿನ ಗ್ರಾಹಕರನ್ನು ನೆನಪಿನಲ್ಲಿಡಿ' },
    insights: { label: 'ವ್ಯವಹಾರ ಒಳನೋಟಗಳು', desc: 'ಏನು ಕೆಲಸ ಮಾಡುತ್ತದೆ ಎಂಬುದನ್ನು ಒಂದು ನೋಟದಲ್ಲಿ ನೋಡಿ' },
  },
  sizes: {
    solo: { label: 'ನಾನು ಮಾತ್ರ', desc: 'ಎಲ್ಲವನ್ನೂ ನಾನೇ ನಡೆಸುತ್ತೇನೆ' },
    small: { label: '2 - 5 ಜನರು', desc: 'ಚಿಕ್ಕ, ಒಗ್ಗಟ್ಟಿನ ತಂಡ' },
    growing: { label: '6 - 20 ಜನರು', desc: 'ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತಿದೆ' },
    multi: { label: '20+ / ಹಲವು ಶಾಖೆಗಳು', desc: 'ಬೆಳೆಯಲು ನಿರ್ಮಿತ' },
  },
  workflowTitles: {
    restaurant: 'ನಿಮ್ಮ ರೆಸ್ಟಾರಂಟ್‌ಗೆ ಸುಗಮ ದಿನ',
    retail: 'ಕೌಂಟರ್‌ನಲ್ಲಿ ಸ್ಪಷ್ಟವಾದ ದಿನ',
    grocery: 'ಗಿಟ್ಟಿಸುವ ಸಮಯಕ್ಕೆ ಸಿದ್ಧ',
    salon: 'ನಿಮ್ಮ ಸಲೂನ್‌ಗೆ ಶಾಂತಿಯುತ ದಿನ',
    services: 'ಕೋಟ್‌ನಿಂದ ಪಾವತಿಯವರೆಗೆ, ಎಲ್ಲವೂ ಕ್ರಮಬದ್ಧ',
    other: 'ನಿಮಗೆ ಸರಿಹೊಂದುವ ಕೆಲಸದ ಹರಿವು',
  },
  workflowSummaries: {
    restaurant: 'ಮೊದಲ ಆರ್ಡರ್‌ನಿಂದ ದಿನದ ಅಂತಿಮ ಲೆಕ್ಕದವರೆಗೆ ಎಲ್ಲವೂ ಒಂದೇ ಹರಿವಿನಲ್ಲಿ.',
    retail: 'ಸ್ಕ್ಯಾನ್ ಮಾಡಿ, ಬಿಲ್ ಮಾಡಿ, ಪ್ರತಿ ಮಾರಾಟವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.',
    grocery: 'ವೇಗದ ಬಿಲ್ಲಿಂಗ್ ಮತ್ತು ಸ್ಪಷ್ಟ ಸ್ಟಾಕ್, ಎಂದೂ ನಿಲ್ಲದೆ.',
    salon: 'ಸೇವೆಗಳು, ಗ್ರಾಹಕರು, ಬಿಲ್ಲಿಂಗ್ - ಎಲ್ಲವೂ ಒಟ್ಟಿಗೆ ಸಾಮರಸ್ಯದಿಂದ.',
    services: 'ಗ್ರಾಹಕರು ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್‌ಗಳನ್ನು ಸುಲಭವಾಗಿ ನಿರ್ವಹಿಸಿ.',
    other: 'NN BILL ನಿಮ್ಮ ವ್ಯವಹಾರ ನಡೆಯುವ ರೀತಿಗೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ.',
  },
  workflowStepLabels: {
    restaurant: ['ಆರ್ಡರ್ ತೆಗೆದುಕೊಳ್ಳಿ', 'ಕ್ಷಣಗಳಲ್ಲಿ ಬಿಲ್ ಮಾಡಿ', 'ಸ್ಟಾಕ್ ತಾನೇ ಅಪ್‌ಡೇಟ್', 'ದಿನದ ಲೆಕ್ಕ ಸ್ಪಷ್ಟ'],
    retail: ['ಬಿಲ್ಲಿಗೆ ಉತ್ಪನ್ನಗಳನ್ನು ಸೇರಿಸಿ', 'ನಿಮ್ಮ ರೀತಿಯಲ್ಲಿ ಚೆಕ್‌ಔಟ್', 'ಸ್ಟಾಕ್ ಯಾವಾಗಲೂ ನಿಖರ', 'ಏನು ಮಾರಾಟವಾಗುತ್ತದೆ ತಿಳಿಯಿರಿ'],
    grocery: ['ತ್ವರಿತ ಸ್ಕ್ಯಾನ್ ಬಿಲ್ಲಿಂಗ್', 'ವಿಶ್ವಾಸಾರ್ಹ ರಶೀದಿಗಳು', 'ವೇಗವಾಗಿ ಮಾರಾಟವಾಗುವ ಸ್ಟಾಕ್', 'ಲಾಭ ಒಂದು ನೋಟದಲ್ಲಿ'],
    salon: ['ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ', 'ಗ್ರಾಹಕರನ್ನು ತಿಳಿದುಕೊಳ್ಳಿ', 'ಸುಲಭವಾಗಿ ಬಿಲ್ ಮಾಡಿ', 'ಒಳನೋಟದೊಂದಿಗೆ ಬೆಳೆಯಿರಿ'],
    services: ['ಕೆಲಸವನ್ನು ದಾಖಲಿಸಿ', 'ಸ್ಪಷ್ಟ ಇನ್‌ವಾಯ್ಸ್ ಕಳುಹಿಸಿ', 'ಪ್ರತಿ ಗ್ರಾಹಕರನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ', 'ನಿಮ್ಮ ಪ್ರಗತಿಯನ್ನು ನೋಡಿ'],
    other: ['ನಿಮ್ಮ ರೀತಿಯಲ್ಲಿ ಹೊಂದಿಸಿ', 'ವಿಶ್ವಾಸದಿಂದ ಬಿಲ್ ಮಾಡಿ', 'ಮುಖ್ಯವಾದುದನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ', 'ಸ್ಪಷ್ಟತೆಯಿಂದ ನಿರ್ಧರಿಸಿ'],
  },
  goalSummary: { billing: 'ವೇಗದ ಬಿಲ್ಲಿಂಗ್', inventory: 'ಸ್ಟಾಕ್ ನಿಯಂತ್ರಣ', customers: 'ಗ್ರಾಹಕ ಸಂಬಂಧಗಳು', insights: 'ವ್ಯವಹಾರ ಒಳನೋಟಗಳು' },
  sizeSummary: { solo: 'ಒಬ್ಬರೇ', small: '2-5 ಜನರು', growing: '6-20 ಜನರು', multi: '20+ / ಹಲವು ಶಾಖೆಗಳು' },
}

const ml: OptionLabels = {
  business: {
    restaurant: { label: 'റെസ്റ്റോറന്റ് / കഫേ', desc: 'മേശകൾ, ഓർഡറുകൾ & മെനുകൾ', example: 'തിരക്കേറിയ ഒരു കഫേ' },
    retail: { label: 'ചില്ലറ വ്യാപാരം', desc: 'ഉൽപ്പന്നങ്ങൾ, ചെക്കൗട്ട് & വിൽപ്പന', example: 'ഒരു ചില്ലറ കൗണ്ടർ' },
    grocery: { label: 'പലചരക്ക് / സൂപ്പർമാർക്കറ്റ്', desc: 'വേഗത്തിലുള്ള ബില്ലിംഗ് & സ്റ്റോക്ക്', example: 'ഒരു പ്രദേശത്തെ സൂപ്പർമാർക്കറ്റ്' },
    salon: { label: 'സലൂൺ / വെൽനസ്', desc: 'അപ്പോയിന്റ്മെന്റുകൾ & സേവനങ്ങൾ', example: 'ഒരു ആധുനിക സലൂൺ' },
    services: { label: 'സേവനങ്ങൾ', desc: 'ഉപഭോക്താക്കൾ, ജോലികൾ & ഇൻവോയ്സുകൾ', example: 'ഒരു സേവന ബിസിനസ്സ്' },
    other: { label: 'മറ്റేదെങ്കിലും', desc: 'ഞങ്ങൾ നിങ്ങൾക്ക് അനുയോജ്യമാകും', example: 'നിങ്ങളുടെ ബിസിനസ്സ്' },
  },
  goals: {
    billing: { label: 'വേഗത്തിലുള്ള ബില്ലിംഗ്', desc: 'വ്യക്തമായ ഇൻവോയ്സ്, വേഗത്തിലുള്ള ചെക്കൗട്ട്' },
    inventory: { label: 'സ്റ്റോക്ക് നിയന്ത്രണം', desc: 'എന്ത് ഉണ്ട്, എന്ത് കുറവ്, എന്ത് വിൽക്കുന്നുവെന്ന് അറിയുക' },
    customers: { label: 'ഉപഭോക്തൃ ബന്ധങ്ങൾ', desc: 'ഓരോ വിൽപ്പനയ്ക്കും പിന്നിലുള്ളവരെ ഓർമ്മിക്കുക' },
    insights: { label: 'ബിസിനസ്സ് ഉൾക്കാഴ്ചകൾ', desc: 'എന്ത് നന്നായി പ്രവർത്തിക്കുന്നുവെന്ന് ഒറ്റനോട്ടത്തിൽ കാണുക' },
  },
  sizes: {
    solo: { label: 'ഞാൻ മാത്രം', desc: 'എല്ലാം ഞാൻ തനിച്ച് നടത്തുന്നു' },
    small: { label: '2 - 5 പേർ', desc: 'ചെറിയ, ഒറ്റക്കെട്ടായ ടീം' },
    growing: { label: '6 - 20 പേർ', desc: 'വേഗത്തിൽ വളരുന്നു' },
    multi: { label: '20+ / ഒന്നിലധികം ശാഖകൾ', desc: 'വളരാനായി നിർമ്മിതം' },
  },
  workflowTitles: {
    restaurant: 'നിങ്ങളുടെ റെസ്റ്റോറന്റിന് സുഗമമായ ദിവസം',
    retail: 'കൗണ്ടറിൽ വ്യക്തമായ ദിവസം',
    grocery: 'തിരക്ക് നേരത്തിന് തയ്യാറാണ്',
    salon: 'നിങ്ങളുടെ സലൂണിന് ശാന്തമായ ദിവസം',
    services: 'ക്വോട്ട് മുതൽ പേമെന്റ് വരെ, എല്ലാം ക്രമത്തിൽ',
    other: 'നിങ്ങൾക്ക് യോജിക്കുന്ന പ്രവാഹം',
  },
  workflowSummaries: {
    restaurant: 'ആദ്യ ഓർഡർ മുതൽ ദിവസാവസാന തുക വരെ എല്ലാം ഒരൊറ്റ ഒഴുക്കിൽ.',
    retail: 'സ്കാൻ ചെയ്യുക, ബിൽ ചെയ്യുക, ഓരോ വിൽപ്പനയും ട്രാക്ക് ചെയ്യുക.',
    grocery: 'വേഗത്തിലുള്ള ബില്ലിംഗും വ്യക്തമായ സ്റ്റോക്കും, ഒരിക്കലും നിലയ്ക്കാതെ.',
    salon: 'സേവനങ്ങൾ, ഉപഭോക്താക്കൾ, ബില്ലിംഗ് - എല്ലാം ഒന്നിച്ച് ചേർന്ന്.',
    services: 'ഉപഭോക്താക്കളെയും ഇൻവോയ്സുകളെയും എളുപ്പത്തിൽ കൈകാര്യം ചെയ്യുക.',
    other: 'NN BILL നിങ്ങളുടെ ബിസിനസ്സ് നടക്കുന്ന രീതിക്ക് അനുയോജ്യമാകുന്നു.',
  },
  workflowStepLabels: {
    restaurant: ['ഓർഡർ എടുക്കുക', 'നിമിഷങ്ങളിൽ ബിൽ ചെയ്യുക', 'സ്റ്റോക്ക് സ്വയം അപ്ഡേറ്റ്', 'ദിവസത്തെ തുക വ്യക്തമായി'],
    retail: ['ബില്ലിൽ ഉൽപ്പന്നങ്ങൾ ചേർക്കുക', 'നിങ്ങളുടെ രീതിയിൽ ചെക്കൗട്ട്', 'സ്റ്റോക്ക് എപ്പോഴും കൃത്യം', 'എന്ത് വിൽക്കുന്നുവെന്ന് അറിയുക'],
    grocery: ['വേഗത്തിലുള്ള സ്കാൻ ബില്ലിംഗ്', 'വിശ്വസനീയമായ രസീതുകൾ', 'വേഗം വിൽക്കുന്ന സ്റ്റോക്ക്', 'ലാഭം ഒറ്റനോട്ടത്തിൽ'],
    salon: ['അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യുക', 'ഉപഭോക്താവിനെ അറിയുക', 'എളുപ്പത്തിൽ ബിൽ ചെയ്യുക', 'ഉൾക്കാഴ്ചയോടെ വളരുക'],
    services: ['ജോലി രേഖപ്പെടുത്തുക', 'വ്യക്തമായ ഇൻവോയ്സ് അയയ്ക്കുക', 'ഓരോ ഉപഭോക്താവിനെയും ട്രാക്ക് ചെയ്യുക', 'നിങ്ങളുടെ പുരോഗതി കാണുക'],
    other: ['നിങ്ങളുടെ രീതിയിൽ ക്രമീകരിക്കുക', 'ആത്മവിശ്വാസത്തോടെ ബിൽ ചെയ്യുക', 'പ്രധാനപ്പെട്ടവ ട്രാക്ക് ചെയ്യുക', 'വ്യക്തതയോടെ തീരുമാനിക്കുക'],
  },
  goalSummary: { billing: 'വേഗത്തിലുള്ള ബില്ലിംഗ്', inventory: 'സ്റ്റോക്ക് നിയന്ത്രണം', customers: 'ഉപഭോക്തൃ ബന്ധങ്ങൾ', insights: 'ബിസിനസ്സ് ഉൾക്കാഴ്ചകൾ' },
  sizeSummary: { solo: 'ഞാൻ മാത്രം', small: '2-5 പേർ', growing: '6-20 പേർ', multi: '20+ / ഒന്നിലധികം ശാഖകൾ' },
}

const mr: OptionLabels = {
  ...en,
  business: {
    restaurant: { label: 'रेस्टॉरंट / कॅफे', desc: 'टेबल, ऑर्डर व मेन्यू', example: 'एक व्यस्त कॅफे' },
    retail: { label: 'रिटेल दुकान', desc: 'उत्पादने, कॅश काउंटर व विक्री', example: 'एक रिटेल काउंटर' },
    grocery: { label: 'किराणा / सुपरमार्केट', desc: 'झटपट बिलिंग व स्टॉक', example: 'एक परिसरातील सुपरमार्केट' },
    salon: { label: 'सलून / वेलनेस', desc: 'अपॉइंटमेंट व सेवा', example: 'एक आधुनिक सलून' },
    services: { label: 'सेवा', desc: 'ग्राहक, कामे व इनव्हॉइस', example: 'एक सेवा व्यवसाय' },
    other: { label: 'काहीतरी वेगळे', desc: 'आम्ही तुमच्यानुसार बदलू', example: 'तुमचा व्यवसाय' },
  },
  goals: {
    billing: { label: 'झटपट बिलिंग', desc: 'स्वच्छ इनव्हॉइस व त्वरित चेकआउट' },
    inventory: { label: 'स्टॉक नियंत्रण', desc: 'काय आहे, काय कमी, काय विकत जाते ते जाणून घ्या' },
    customers: { label: 'ग्राहक संबंध', desc: 'प्रत्येक विक्रीमागील ग्राहक लक्षात ठेवा' },
    insights: { label: 'व्यवसाय माहिती', desc: 'काय चांगले चालते ते एका दृष्टीक्षेपात पहा' },
  },
  sizes: {
    solo: { label: 'फक्त मी', desc: 'सर्व काही स्वतः करतो/करते' },
    small: { label: '2 - 5 जण', desc: 'एक लहान, दगडी टीम' },
    growing: { label: '6 - 20 जण', desc: 'वेगाने वाढत आहे' },
    multi: { label: '20+ / अनेक ठिकाणे', desc: 'वाढण्यासाठी तयार' },
  },
}

const bn: OptionLabels = {
  ...en,
  business: {
    restaurant: { label: 'রেস্টুরেন্ট / ক্যাফে', desc: 'টেবিল, অর্ডার ও মেনু', example: 'একটি ব্যস্ত ক্যাফে' },
    retail: { label: 'খুচরা দোকান', desc: 'পণ্য, চেকআউট ও বিক্রি', example: 'একটি খুচরা কাউন্টার' },
    grocery: { label: 'মুদি / সুপারমার্কেট', desc: 'দ্রুত বিলিং ও স্টক', example: 'পাড়ার একটি সুপারমার্কেট' },
    salon: { label: 'স্যালন / ওয়েলনেস', desc: 'অ্যাপয়েন্টমেন্ট ও সেবা', example: 'একটি আধুনিক স্যালন' },
    services: { label: 'সেবা', desc: 'ক্রেতা, কাজ ও ইনভয়েস', example: 'একটি সেবা ব্যবসা' },
    other: { label: 'অন্য কিছু', desc: 'আমরা আপনার সাথে মানিয়ে যাব', example: 'আপনার ব্যবসা' },
  },
  goals: {
    billing: { label: 'দ্রুত বিলিং', desc: 'পরিষ্কার ইনভয়েস ও তাড়াতাড়ি চেকআউট' },
    inventory: { label: 'স্টক নিয়ন্ত্রণ', desc: 'কী আছে, কী কম, কী বিক্রি হচ্ছে জানুন' },
    customers: { label: 'ক্রেতা সম্পর্ক', desc: 'প্রতিটি বিক্রির পেছনের মানুষকে মনে রাখুন' },
    insights: { label: 'ব্যবসার তথ্য', desc: 'এক নজরে দেখুন কী কাজ করছে' },
  },
  sizes: {
    solo: { label: 'শুধু আমি', desc: 'সবকিছু নিজে চালাই' },
    small: { label: '2 - 5 জন', desc: 'একটি ছোট, নিবিড় দল' },
    growing: { label: '6 - 20 জন', desc: 'দ্রুত বেড়ে চলেছে' },
    multi: { label: '20+ / একাধিক শাখা', desc: 'বাড়ার জন্য তৈরি' },
  },
}

const gu: OptionLabels = {
  ...en,
  business: {
    restaurant: { label: 'રેસ્ટોરન્ટ / કાફે', desc: 'ટેબલ, ઓર્ડર અને મેનુ', example: 'એક વ્યસ્ત કાફે' },
    retail: { label: 'રિટેલ દુકાન', desc: 'ઉત્પાદનો, ચેકઆઉટ અને વેચાણ', example: 'એક રિટેલ કાઉન્ટર' },
    grocery: { label: 'કિરાણો / સુપરમાર્કેટ', desc: 'ઝડપી બિલિંગ અને સ્ટોક', example: 'એક નજીકનું સુપરમાર્કેટ' },
    salon: { label: 'સલૂન / વેલનેસ', desc: 'એપોઇન્ટમેન્ટ અને સેવાઓ', example: 'એક આધુનિક સલૂન' },
    services: { label: 'સેવાઓ', desc: 'ગ્રાહકો, કામ અને ઇન્વોઇસ', example: 'એક સેવા વ્યવસાય' },
    other: { label: 'બીજું કંઈક', desc: 'અમે તમારા મુજબ અનુકૂલન કરીશું', example: 'તમારો વ્યવસાય' },
  },
  goals: {
    billing: { label: 'ઝડપી બિલિંગ', desc: 'સ્વચ્છ ઇન્વોઇસ અને ઝડપી ચેકઆઉટ' },
    inventory: { label: 'સ્ટોક નિયંત્રણ', desc: 'શું છે, શું ઓછું છે, શું વેચાય છે તે જાણો' },
    customers: { label: 'ગ્રાહક સંબંધો', desc: 'દરેક વેચાણ પાછળના ગ્રાહકને યાદ રાખો' },
    insights: { label: 'વ્યવસાયની માહિતી', desc: 'એક નજરે જુઓ શું કામ કરી રહ્યું છે' },
  },
  sizes: {
    solo: { label: 'ફક્ત હું', desc: 'બધું જાતે ચલાવું છું' },
    small: { label: '2 - 5 લોકો', desc: 'એક નાની, નજીકની ટીમ' },
    growing: { label: '6 - 20 લોકો', desc: 'ઝડપથી વિકાસ કરી રહ્યું છે' },
    multi: { label: '20+ / ઘણી જગ્યાઓ', desc: 'વિકાસ માટે બનાવેલું' },
  },
}

export const optionLabels: Record<LangCode, OptionLabels> = { en, hi, te, ta, kn, ml, mr, bn, gu }

export function optionsForLanguage(code: string): OptionLabels {
  return optionLabels[code as LangCode] || en
}
