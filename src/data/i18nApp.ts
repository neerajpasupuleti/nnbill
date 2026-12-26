import type { LangCode } from './i18n'

export type SetupCopy = {
  badge: string
  title: string
  subtitle: string
  step: string
  businessName: string
  businessNamePh: string
  ownerName: string
  ownerNamePh: string
  businessType: string
  phone: string
  phonePh: string
  email: string
  emailPh: string
  city: string
  cityPh: string
  address: string
  addressPh: string
  gstin: string
  gstinPh: string
  logo: string
  uploadLogo: string
  remove: string
  preview: string
  previewTag: string
  ready: string
  saveContinue: string
  nameError: string
  skip: string
  localNote: string
}

export type DashboardCopy = {
  overview: string
  billing: string
  inventory: string
  customers: string
  settings: string
  greeting: string
  searchPlaceholder: string
  newBill: string
  todaySales: string
  billsToday: string
  activeCustomers: string
  lowStock: string
  vsYesterday: string
  welcomeBack: string
  welcomeSub: string
  setupHint: string
  openProfile: string
  weeklySales: string
  weeklySub: string
  stockOverview: string
  stockSub: string
  recentBills: string
  viewAll: string
  quickActions: string
  createBill: string
  addProduct: string
  addCustomer: string
  editProfile: string
  paid: string
  pending: string
  markPaid: string
  billTitle: string
  billSub: string
  selectItems: string
  customerName: string
  customerPh: string
  qty: string
  subtotal: string
  gst: string
  total: string
  saveBill: string
  cancel: string
  saved: string
  emptyBills: string
  lowStockAlert: string
  allGood: string
  inStock: string
  noResults: string
  profileTitle: string
  profileSub: string
  ownerName: string
  phone: string
  email: string
  city: string
  address: string
  gstin: string
  editBusiness: string
  language: string
  signOut: string
  items: string
  date: string
  amount: string
  status: string
  add: string
  productName: string
  price: string
  stock: string
  unit: string
  savedNote: string
  demoNote: string
  days: string[]
}

const en = {
  setup: {
    badge: 'SET UP YOUR BUSINESS', subtitle: 'Give your workspace a name and identity. You can edit this anytime.',
    title: 'Make it yours.',
    step: 'BUSINESS PROFILE', businessName: 'Business name', businessNamePh: 'e.g. Annapurna Cafe',
    ownerName: 'Your name', ownerNamePh: 'Owner or manager name', businessType: 'Business type',
    phone: 'Phone / WhatsApp', phonePh: '+91 98765 43210', email: 'Business email', emailPh: 'hello@yourbusiness.com',
    city: 'City', cityPh: 'e.g. Hyderabad', address: 'Address', addressPh: 'Street, area, landmark',
    gstin: 'GSTIN (optional)', gstinPh: 'e.g. 36ABCDE1234F1Z5', 
    logo: 'Business logo', uploadLogo: 'Upload logo', remove: 'Remove', preview: 'Live preview',
    previewTag: 'YOUR WORKSPACE IDENTITY', ready: 'All set. Your space is ready.',
    saveContinue: 'SAVE & OPEN DASHBOARD', nameError: 'Please enter your business name.',
    skip: 'Skip for now', localNote: 'Saved on this device for your preview.',
  } as SetupCopy,
  dashboard: {
    overview: 'Overview', billing: 'Billing', inventory: 'Inventory', customers: 'Customers', settings: 'Settings',
    greeting: 'Good morning', searchPlaceholder: 'Search bills, products, customers...', newBill: 'NEW BILL',
    todaySales: "Today's sales", billsToday: 'Bills created', activeCustomers: 'Customers',
    lowStock: 'Low stock items', vsYesterday: 'vs yesterday', welcomeBack: 'Your business, at a glance.',
    welcomeSub: 'Everything you need to run a smoother day is right here.',
    setupHint: 'Add your business details so your bills look professional.',
    openProfile: 'Complete profile', weeklySales: 'Sales this week', weeklySub: 'Last 7 days at a glance',
    stockOverview: 'Stock overview', stockSub: 'Stay ahead of low stock', recentBills: 'Recent bills',
    viewAll: 'View all', quickActions: 'Quick actions', createBill: 'Create a bill',
    addProduct: 'Add product', addCustomer: 'Add customer', editProfile: 'Business profile',
    paid: 'Paid', pending: 'Pending', markPaid: 'Mark paid', billTitle: 'Create a new bill',
    billSub: 'Pick items, add a customer, and save in seconds.', selectItems: 'Select items',
    customerName: 'Customer name', customerPh: 'Walk-in customer', qty: 'Qty', subtotal: 'Subtotal',
    gst: 'GST (5%)', total: 'Total', saveBill: 'SAVE BILL', cancel: 'Cancel', saved: 'Bill saved',
    emptyBills: 'No bills yet. Create your first bill to get started.',
    lowStockAlert: 'items running low', allGood: 'Stock levels look healthy',
    inStock: 'in stock', noResults: 'Nothing matches your search.',
    profileTitle: 'Business profile', profileSub: 'Your identity on every bill and report.',
    ownerName: 'Your name', phone: 'Phone / WhatsApp',
    email: 'Business email', city: 'City', address: 'Address', gstin: 'GSTIN (optional)',
    editBusiness: 'Edit business details', language: 'Language', signOut: 'Back to preview',
    items: 'items', date: 'Date', amount: 'Amount', status: 'Status', add: 'ADD',
    productName: 'Product name', price: 'Price (₹)', stock: 'Stock', unit: 'Unit',
    savedNote: 'Changes saved on this device', demoNote: 'Preview workspace with sample data',
    days: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
  } as DashboardCopy,
}

const hi = {
  setup: {
    ...en.setup,
    badge: 'अपना व्यवसाय सेट करें', title: 'इसे अपना बनाएँ।',
    subtitle: 'अपने वर्कस्पेस को नाम और पहचान दें। आप इसे कभी भी बदल सकते हैं।',
    step: 'व्यवसाय प्रोफ़ाइल', businessName: 'व्यवसाय का नाम', businessNamePh: 'जैसे अन्नपूर्णा कैफे',
    ownerName: 'आपका नाम', ownerNamePh: 'मालिक या प्रबंधक का नाम', businessType: 'व्यवसाय का प्रकार',
    phone: 'फ़ोन / व्हाट्सएप', city: 'शहर', cityPh: 'जैसे हैदराबाद', address: 'पता',
    addressPh: 'गली, क्षेत्र, लैंडमार्क', gstin: 'GSTIN (वैकल्पिक)', 
    logo: 'व्यवसाय का लोगो', uploadLogo: 'लोगो अपलोड करें', remove: 'हटाएँ', preview: 'लाइव प्रीव्यू',
    previewTag: 'आपके वर्कस्पेस की पहचान', ready: 'सब तैयार है। आपका स्थान तैयार है।',
    saveContinue: 'सहेजें और डैशबोर्ड खोलें', nameError: 'कृपया व्यवसाय का नाम दर्ज करें।',
    skip: 'अभी छोड़ें', localNote: 'इस डिवाइस पर प्रीव्यू के लिए सहेजा गया।',
  },
  dashboard: {
    ...en.dashboard,
    overview: 'ओवरव्यू', billing: 'बिलिंग', inventory: 'स्टॉक', customers: 'ग्राहक', settings: 'सेटिंग्स',
    greeting: 'सुप्रभात', searchPlaceholder: 'बिल, उत्पाद, ग्राहक खोजें...', newBill: 'नया बिल',
    todaySales: 'आज की बिक्री', billsToday: 'बने बिल', activeCustomers: 'ग्राहक',
    lowStock: 'कम स्टॉक वाली वस्तुएँ', vsYesterday: 'कल की तुलना में',
    welcomeBack: 'आपका व्यवसाय, एक नज़र में।', welcomeSub: 'बेहतर दिन के लिए सब कुछ यहाँ है।',
    ownerName: 'आपका नाम', phone: 'फ़ोन / व्हाट्सएप', email: 'व्यवसाय ईमेल', city: 'शहर', address: 'पता', gstin: 'GSTIN (वैकल्पिक)', 
    setupHint: 'पेशेवर बिलों के लिए अपने व्यवसाय की जानकारी जोड़ें।', openProfile: 'प्रोफ़ाइल पूरी करें',
    weeklySales: 'इस सप्ताह की बिक्री', weeklySub: 'पिछले 7 दिनों का हिसाब',
    stockOverview: 'स्टॉक ओवरव्यू', stockSub: 'कमी से पहले सचेत रहें', recentBills: 'हाल के बिल',
    viewAll: 'सभी देखें', quickActions: 'त्वरित कार्य', createBill: 'बिल बनाएँ',
    addProduct: 'उत्पाद जोड़ें', addCustomer: 'ग्राहक जोड़ें', editProfile: 'व्यवसाय प्रोफ़ाइल',
    paid: 'भुगतान हुआ', pending: 'लंबित', markPaid: 'भुगतान दर्ज करें', billTitle: 'नया बिल बनाएँ',
    billSub: 'वस्तुएँ चुनें, ग्राहक जोड़ें, सेकंडों में सहेजें।', selectItems: 'वस्तुएँ चुनें',
    customerName: 'ग्राहक का नाम', customerPh: 'वॉक-इन ग्राहक', qty: 'मात्रा',
    subtotal: 'उप-योग', gst: 'GST (5%)', total: 'कुल', saveBill: 'बिल सहेजें', cancel: 'रद्द करें',
    saved: 'बिल सहेजा गया', emptyBills: 'अभी कोई बिल नहीं है। पहला बिल बनाएँ।',
    lowStockAlert: 'वस्तुएँ कम हैं', allGood: 'स्टॉक ठीक है', inStock: 'स्टॉक में',
    noResults: 'कोई परिणाम नहीं मिला।', profileTitle: 'व्यवसाय प्रोफ़ाइल',
    profileSub: 'हर बिल और रिपोर्ट पर आपकी पहचान।', editBusiness: 'व्यवसाय विवरण बदलें',
    language: 'भाषा', signOut: 'प्रीव्यू पर वापस', items: 'वस्तुएँ',
    date: 'तारीख', amount: 'राशि', status: 'स्थिति', add: 'जोड़ें',
    productName: 'उत्पाद का नाम', price: 'कीमत (₹)', stock: 'स्टॉक', unit: 'इकाई',
    savedNote: 'इस डिवाइस पर सहेजा गया', demoNote: 'नमूना डेटा के साथ प्रीव्यू वर्कस्पेस',
    days: ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि'],
  },
}

const te = {
  setup: {
    ...en.setup,
    badge: 'మీ వ్యాపారాన్ని సెట్ చేయండి', title: 'దీన్ని మీదిగా చేయండి.',
    subtitle: 'మీ వర్క్‌స్పేస్‌కు పేరు మరియు గుర్తింపు ఇవ్వండి. ఎప్పుడైనా మార్చవచ్చు.',
    step: 'వ్యాపార ప్రొఫైల్', businessName: 'వ్యాపార పేరు', businessNamePh: 'ఉదా. అన్నపూర్ణ కేఫ్',
    ownerName: 'మీ పేరు', ownerNamePh: 'యజమాని లేదా మేనేజర్ పేరు', businessType: 'వ్యాపార రకం',
    phone: 'ఫోన్ / వాట్సాప్', city: 'నగరం', cityPh: 'ఉదా. హైదరాబాద్', address: 'చిరునామా',
    addressPh: 'వీధి, ప్రాంతం, గుర్తు', gstin: 'GSTIN (ఐచ్ఛికం)', 
    logo: 'వ్యాపార లోగో', uploadLogo: 'లోగో అప్‌లోడ్', remove: 'తీసివేయి', preview: 'లైవ్ ప్రీవ్యూ',
    previewTag: 'మీ వర్క్‌స్పేస్ గుర్తింపు', ready: 'అంతా సిద్ధం. మీ స్థలం సిద్ధంగా ఉంది.',
    saveContinue: 'సేవ్ చేసి డాష్‌బోర్డ్ తెరవండి', nameError: 'దయచేసి వ్యాపార పేరు నమోదు చేయండి.',
    skip: 'ఇప్పుడు దాటవేయి', localNote: 'ఈ పరికరంలో ప్రీవ్యూ కోసం సేవ్ చేయబడింది.',
  },
  dashboard: {
    ...en.dashboard,
    overview: 'అవలోకనం', billing: 'బిల్లింగ్', inventory: 'స్టాక్', customers: 'కస్టమర్లు', settings: 'సెట్టింగ్‌లు',
    greeting: 'శుభోదయం', searchPlaceholder: 'బిల్లులు, ఉత్పత్తులు, కస్టమర్లు వెతకండి...', newBill: 'కొత్త బిల్',
    todaySales: 'ఈరోజు అమ్మకాలు', billsToday: 'సృష్టించిన బిల్లులు', activeCustomers: 'కస్టమర్లు',
    lowStock: 'తక్కువ స్టాక్', vsYesterday: 'నిన్నటితో పోలిస్తే',
    welcomeBack: 'మీ వ్యాపారం, ఒక చూపులో.', welcomeSub: 'మెరుగైన రోజుకు కావాల్సినవన్నీ ఇక్కడే ఉన్నాయి.',
    ownerName: 'మీ పేరు', phone: 'ఫోన్ / వాట్సాప్', email: 'వ్యాపార ఇమెయిల్', city: 'నగరం', address: 'చిరునామా', gstin: 'GSTIN (ఐచ్ఛికం)', 
    setupHint: 'నమ్మకమైన బిల్లుల కోసం మీ వ్యాపార వివరాలు జోడించండి.', openProfile: 'ప్రొఫైల్ పూర్తి చేయండి',
    weeklySales: 'ఈ వారం అమ్మకాలు', weeklySub: 'గత 7 రోజుల లెక్క',
    stockOverview: 'స్టాక్ అవలోకనం', stockSub: 'కొరత రాకముందే అప్రమత్తంగా ఉండండి', recentBills: 'ఇటీవలి బిల్లులు',
    viewAll: 'అన్నీ చూడండి', quickActions: 'త్వరిత చర్యలు', createBill: 'బిల్ సృష్టించండి',
    addProduct: 'ఉత్పత్తి జోడించండి', addCustomer: 'కస్టమర్ జోడించండి', editProfile: 'వ్యాపార ప్రొఫైల్',
    paid: 'చెల్లించింది', pending: 'పెండింగ్', markPaid: 'చెల్లింపు గుర్తించు', billTitle: 'కొత్త బిల్ సృష్టించండి',
    billSub: 'వస్తువులు ఎంచుకుని, కస్టమర్ జోడించి సేవ్ చేయండి.', selectItems: 'వస్తువులు ఎంచుకోండి',
    customerName: 'కస్టమర్ పేరు', customerPh: 'వాక్-ఇన్ కస్టమర్', qty: 'మొత్తం',
    subtotal: 'उపమొత్తం', gst: 'GST (5%)', total: 'మొత్తం', saveBill: 'బిల్ సేవ్ చేయండి', cancel: 'రద్దు చేయండి',
    saved: 'బిల్ సేవ్ అయింది', emptyBills: 'ఇంకా బిల్లులు లేవు. మొదటి బిల్ సృష్టించండి.',
    lowStockAlert: 'వస్తువులు తక్కువగా ఉన్నాయి', allGood: 'స్టాక్ సరిగ్గా ఉంది', inStock: 'స్టాక్‌లో ఉంది',
    noResults: 'ఏమీ కనబడలేదు.', profileTitle: 'వ్యాపార ప్రొఫైల్',
    profileSub: 'ప్రతి బిల్ మరియు నివేదికపై మీ గుర్తింపు.', editBusiness: 'వ్యాపార వివరాలు మార్చండి',
    language: 'భాష', signOut: 'ప్రీవ్యూకు తిరిగి', items: 'వస్తువులు',
    date: 'తేదీ', amount: 'మొత్తం', status: 'స్థితి', add: 'జోడించండి',
    productName: 'ఉత్పత్తి పేరు', price: 'ధర (₹)', stock: 'స్టాక్', unit: 'యూనిట్',
    savedNote: 'ఈ పరికరంలో సేవ్ చేయబడింది', demoNote: 'నమూనా డేటాతో ప్రీవ్యూ వర్క్‌స్పేస్',
    days: ['సోమ', 'మంగళ', 'బుధ', 'గురు', 'శుక్ర', 'శని', 'ఆది'],
  },
}

const ta = {
  setup: {
    ...en.setup,
    badge: 'உங்கள் வணிகத்தை அமைக்கவும்', title: 'இதை உங்களுடையதாக்குங்கள்.',
    subtitle: 'உங்கள் பணியிடத்திற்குப் பெயரும் அடையாளமும் கொடுங்கள். எப்போதும் மாற்றலாம்.',
    step: 'வணிகச் சுயவிவரம்', businessName: 'வணிகப் பெயர்', businessNamePh: 'எ.கா. அன்னபூரணா கஃபே',
    ownerName: 'உங்கள் பெயர்', ownerNamePh: 'உரிமையாளர் அல்லது மேலாளர் பெயர்', businessType: 'வணிக வகை',
    phone: 'தொலைபேசி / வாட்ஸ்அப்', city: 'நகரம்', cityPh: 'எ.கா. ஹைதராபாத்', address: 'முகவரி',
    addressPh: 'தெரு, பகுதி, அடையாளம்', gstin: 'GSTIN (விருப்பம்)', 
    logo: 'வணிக லோகோ', uploadLogo: 'லோகோ பதிவேற்று', remove: 'அகற்று', preview: 'நேரடி முன்னோட்டம்',
    previewTag: 'உங்கள் பணியிட அடையாளம்', ready: 'அனைத்தும் தயார். உங்கள் இடம் தயாராக உள்ளது.',
    saveContinue: 'சேமித்து டாஷ்போர்டைத் திற', nameError: 'வணிகப் பெயரை உள்ளிடவும்.',
    skip: 'இப்போது தாவவும்', localNote: 'இச்சாதனத்தில் முன்னோட்டத்திற்கு சேமிக்கப்பட்டது.',
  },
  dashboard: {
    ...en.dashboard,
    overview: 'மேலோட்டம்', billing: 'பில்லிங்', inventory: 'இருப்பு', customers: 'வாடிக்கையாளர்கள்', settings: 'அமைப்புகள்',
    greeting: 'காலை வணக்கம்', searchPlaceholder: 'பில்கள், பொருட்கள், வாடிக்கையாளர்களைத் தேடுங்கள்...', newBill: 'புதிய பில்',
    todaySales: 'இன்றைய விற்பனை', billsToday: 'உருவாக்கிய பில்கள்', activeCustomers: 'வாடிக்கையாளர்கள்',
    lowStock: 'குறைவான இருப்பு', vsYesterday: 'நேற்றை விட',
    welcomeBack: 'உங்கள் வணிகம், ஒரு பார்வையில்.', welcomeSub: 'மென்மையான நாளுக்குத் தேவையனைத்தும் இங்கே உள்ளது.',
    ownerName: 'உங்கள் பெயர்', phone: 'தொலைபேசி / வாட்ஸ்அப்', email: 'வணிக மின்னஞ்சல்', city: 'நகரம்', address: 'முகவரி', gstin: 'GSTIN (விருப்பம்)', 
    setupHint: 'தொழில்முறை பில்களுக்கு உங்கள் வணிக விவரங்களைச் சேர்க்கவும்.', openProfile: 'சுயவிவரத்தை நிறைவு செய்',
    weeklySales: 'இந்த வார விற்பனை', weeklySub: 'கடந்த 7 நாட்களின் கணக்கு',
    stockOverview: 'இருப்பு மேலோட்டம்', stockSub: 'குறைவதற்கு முன் அறிந்திருங்கள்', recentBills: 'சமீபத்திய பில்கள்',
    viewAll: 'அனைத்தையும் காண்க', quickActions: 'விரைவுச் செயல்கள்', createBill: 'பில் உருவாக்கு',
    addProduct: 'பொருள் சேர்', addCustomer: 'வாடிக்கையாளர் சேர்', editProfile: 'வணிகச் சுயவிவரம்',
    paid: 'செலுத்தப்பட்டது', pending: 'நிலுவையில்', markPaid: 'செலுத்தியதாகக் குறி', billTitle: 'புதிய பில் உருவாக்கு',
    billSub: 'பொருட்களைத் தேர்ந்தெடுத்து, வாடிக்கையாளரைச் சேர்த்து சேமிக்கவும்.', selectItems: 'பொருட்களைத் தேர்ந்தெடு',
    customerName: 'வாடிக்கையாளர் பெயர்', customerPh: 'நேரடி வாடிக்கையாளர்', qty: 'எண்ணிக்கை',
    subtotal: 'இடைத்தொகை', gst: 'GST (5%)', total: 'மொத்தம்', saveBill: 'பிலைச் சேமி', cancel: 'ரத்து செய்',
    saved: 'பில் சேமிக்கப்பட்டது', emptyBills: 'இன்னும் பில்கள் இல்லை. முதல் பிலை உருவாக்குங்கள்.',
    lowStockAlert: 'பொருட்கள் குறைவாக உள்ளன', allGood: 'இருப்பு நல்ல நிலையில் உள்ளது', inStock: 'இருப்பில் உள்ளது',
    noResults: 'ஏதும் கிடைக்கவில்லை.', profileTitle: 'வணிகச் சுயவிவரம்',
    profileSub: 'ஒவ்வொரு பில் மற்றும் அறிக்கையிலும் உங்கள் அடையாளம்.', editBusiness: 'வணிக விவரங்களை மாற்று',
    language: 'மொழி', signOut: 'முன்னோட்டத்திற்குத் திரும்பு', items: 'பொருட்கள்',
    date: 'தேதி', amount: 'தொகை', status: 'நிலை', add: 'சேர்',
    productName: 'பொருளின் பெயர்', price: 'விலை (₹)', stock: 'இருப்பு', unit: 'அளவு',
    savedNote: 'இச்சாதனத்தில் சேமிக்கப்பட்டது', demoNote: 'மாதிரி தரவுடன் கூடிய முன்னோட்ட இடம்',
    days: ['திங்', 'செவ்', 'புத', 'வியா', 'வெள்', 'சனி', 'ஞாயி'],
  },
}

const kn = {
  setup: {
    ...en.setup,
    badge: 'ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ಹೊಂದಿಸಿ', title: 'ಇದನ್ನು ನಿಮ್ಮದಾಗಿಸಿ.',
    subtitle: 'ನಿಮ್ಮ ಕಾರ್ಯಕ್ಷೇತ್ರಕ್ಕೆ ಹೆಸರು ಮತ್ತು ಗುರುತನ್ನು ನೀಡಿ. ಯಾವಾಗಲೂ ಬದಲಾಯಿಸಬಹುದು.',
    step: 'ವ್ಯಾಪಾರ ಪ್ರೊಫೈಲ್', businessName: 'ವ್ಯಾಪಾರದ ಹೆಸರು', businessNamePh: 'ಉದಾ. ಅನ್ನಪೂರ್ಣ ಕೆಫೆ',
    ownerName: 'ನಿಮ್ಮ ಹೆಸರು', ownerNamePh: 'ಮಾಲೀಕ ಅಥವಾ ವ್ಯವಸ್ಥಾಪಕರ ಹೆಸರು', businessType: 'ವ್ಯಾಪಾರದ ಪ್ರಕಾರ',
    phone: 'ಫೋನ್ / ವ್ಯಾಟ್ಸ್‌ಅಪ್', city: 'ನಗರ', cityPh: 'ಉದಾ. ಹೈದರಾಬಾದ್', address: 'ವಿಳಾಸ',
    addressPh: 'ಬೀದಿ, ಪ್ರದೇಶ, ಗುರುತು', gstin: 'GSTIN (ಐಚ್ಛಿಕ)', 
    logo: 'ವ್ಯಾಪಾರದ ಲೋಗೋ', uploadLogo: 'ಲೋಗೋ ಅಪ್‌ಲೋಡ್', remove: 'ತೆಗೆದುಹಾಕಿ', preview: 'ಲೈವ್ ಪ್ರಿವ್ಯೂ',
    previewTag: 'ನಿಮ್ಮ ಕಾರ್ಯಕ್ಷೇತ್ರದ ಗುರುತು', ready: 'ಎಲ್ಲವೂ ಸಿದ್ಧವಾಗಿದೆ. ನಿಮ್ಮ ಸ್ಥಳ ಸಿದ್ಧವಾಗಿದೆ.',
    saveContinue: 'ಉಳಿಸಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ', nameError: 'ದಯವಿಟ್ಟು ವ್ಯಾಪಾರದ ಹೆಸರು ನಮೂದಿಸಿ.',
    skip: 'ಈಗ ಬಿಟ್ಟುಬಿಡಿ', localNote: 'ಈ ಸಾಧನದಲ್ಲಿ ಪ್ರಿವ್ಯೂಗಾಗಿ ಉಳಿಸಲಾಗಿದೆ.',
  },
  dashboard: {
    ...en.dashboard,
    overview: 'ಅವಲೋಕನ', billing: 'ಬಿಲ್ಲಿಂಗ್', inventory: 'ಸ್ಟಾಕ್', customers: 'ಗ್ರಾಹಕರು', settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    greeting: 'ಶುಭೋದಯ', searchPlaceholder: 'ಬಿಲ್‌ಗಳು, ಉತ್ಪನ್ನಗಳು, ಗ್ರಾಹಕರನ್ನು ಹುಡುಕಿ...', newBill: 'ಹೊಸ ಬಿಲ್',
    todaySales: 'ಇಂದಿನ ಮಾರಾಟ', billsToday: 'ರಚಿಸಿದ ಬಿಲ್‌ಗಳು', activeCustomers: 'ಗ್ರಾಹಕರು',
    lowStock: 'ಕಡಿಮೆ ಸ್ಟಾಕ್', vsYesterday: 'ನಿನ್ನೆಗಿಂತ',
    welcomeBack: 'ನಿಮ್ಮ ವ್ಯಾಪಾರ, ಒಂದು ನೋಟದಲ್ಲಿ.', welcomeSub: 'ಸುಗಮ ದಿನಕ್ಕೆ ಬೇಕಾದ ಎಲ್ಲವೂ ಇಲ್ಲಿದೆ.',
    ownerName: 'ನಿಮ್ಮ ಹೆಸರು', phone: 'ಫೋನ್ / ವ್ಯಾಟ್ಸ್‌ಅಪ್', email: 'ವ್ಯಾಪಾರ ಇಮೇಲ್', city: 'ನಗರ', address: 'ವಿಳಾಸ', gstin: 'GSTIN (ಐಚ್ಛಿಕ)', 
    setupHint: 'ವೃತ್ತಿಪರ ಬಿಲ್‌ಗಳಿಗೆ ನಿಮ್ಮ ವ್ಯಾಪಾರ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ.', openProfile: 'ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿ',
    weeklySales: 'ಈ ವಾರದ ಮಾರಾಟ', weeklySub: 'ಕಳೆದ 7 ದಿನಗಳ ಲೆಕ್ಕ',
    stockOverview: 'ಸ್ಟಾಕ್ ಅವಲೋಕನ', stockSub: 'ಕೊರತೆಗಿಂತ ಮುಂಚೆ ಎಚ್ಚರವಾಗಿರಿ', recentBills: 'ಇತ್ತೀಚಿನ ಬಿಲ್‌ಗಳು',
    viewAll: 'ಎಲ್ಲವನ್ನೂ ನೋಡಿ', quickActions: 'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು', createBill: 'ಬಿಲ್ ರಚಿಸಿ',
    addProduct: 'ಉತ್ಪನ್ನ ಸೇರಿಸಿ', addCustomer: 'ಗ್ರಾಹಕ ಸೇರಿಸಿ', editProfile: 'ವ್ಯಾಪಾರ ಪ್ರೊಫೈಲ್',
    paid: 'ಪಾವತಿಸಲಾಗಿದೆ', pending: 'ಬಾಕಿ', markPaid: 'ಪಾವತಿಯಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ', billTitle: 'ಹೊಸ ಬಿಲ್ ರಚಿಸಿ',
    billSub: 'ವಸ್ತುಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಗ್ರಾಹಕ ಸೇರಿಸಿ ಉಳಿಸಿ.', selectItems: 'ವಸ್ತುಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    customerName: 'ಗ್ರಾಹಕರ ಹೆಸರು', customerPh: 'ನೇರ ಗ್ರಾಹಕ', qty: 'ಪ್ರಮಾಣ',
    subtotal: 'ಉಪಮೊತ್ತ', gst: 'GST (5%)', total: 'ಒಟ್ಟು', saveBill: 'ಬಿಲ್ ಉಳಿಸಿ', cancel: 'ರದ್ದುಮಾಡಿ',
    saved: 'ಬಿಲ್ ಉಳಿಸಲಾಗಿದೆ', emptyBills: 'ಇನ್ನೂ ಬಿಲ್‌ಗಳಿಲ್ಲ. ಮೊದಲ ಬಿಲ್ ರಚಿಸಿ.',
    lowStockAlert: 'ವಸ್ತುಗಳು ಕಡಿಮೆಯಾಗಿವೆ', allGood: 'ಸ್ಟಾಕ್ ಉತ್ತಮ ಸ್ಥಿತಿಯಲ್ಲಿದೆ', inStock: 'ಸ್ಟಾಕ್‌ನಲ್ಲಿದೆ',
    noResults: 'ಏನೂ ಸಿಗಲಿಲ್ಲ.', profileTitle: 'ವ್ಯಾಪಾರ ಪ್ರೊಫೈಲ್',
    profileSub: 'ಪ್ರತಿ ಬಿಲ್ ಮತ್ತು ವರದಿಯಲ್ಲಿ ನಿಮ್ಮ ಗುರುತು.', editBusiness: 'ವ್ಯಾಪಾರ ವಿವರಗಳನ್ನು ಬದಲಾಯಿಸಿ',
    language: 'ಭಾಷೆ', signOut: 'ಪ್ರಿವ್ಯೂಗೆ ಹಿಂತಿರುಗಿ', items: 'ವಸ್ತುಗಳು',
    date: 'ದಿನಾಂಕ', amount: 'ಮೊತ್ತ', status: 'ಸ್ಥಿತಿ', add: 'ಸೇರಿಸಿ',
    productName: 'ಉತ್ಪನ್ನದ ಹೆಸರು', price: 'ಬೆಲೆ (₹)', stock: 'ಸ್ಟಾಕ್', unit: 'ಘಟಕ',
    savedNote: 'ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ', demoNote: 'ಮಾದರಿ ದತ್ತಾಂಶದೊಂದಿಗೆ ಪ್ರಿವ್ಯೂ ಕಾರ್ಯಕ್ಷೇತ್ರ',
    days: ['ಸೋಮ', 'ಮಂಗಳ', 'ಬುಧ', 'ಗುರು', 'ಶುಕ್ರ', 'ಶನಿ', 'ಭಾನು'],
  },
}

const ml = {
  setup: {
    ...en.setup,
    badge: 'നിങ്ങളുടെ ബിസിനസ്സ് ക്രമീകരിക്കുക', title: 'ഇത് നിങ്ങളുടേതാക്കുക.',
    subtitle: 'നിങ്ങളുടെ വർക്ക്‌സ്‌പേസിന് പേരും ഐഡന്റിറ്റിയും നൽകുക. എപ്പോഴും മാറ്റാം.',
    step: 'ബിസിനസ്സ് പ്രൊഫൈൽ', businessName: 'ബിസിനസ്സിന്റെ പേര്', businessNamePh: 'ഉദാ. അന്നപൂർണ കഫേ',
    ownerName: 'നിങ്ങളുടെ പേര്', ownerNamePh: 'ഉടമ അല്ലെങ്കിൽ മാനേജർ പേര്', businessType: 'ബിസിനസ്സ് തരം',
    phone: 'ഫോൺ / വാട്ട്‌സ്ആപ്പ്', city: 'നഗരം', cityPh: 'ഉദാ. ഹൈദരാബാദ്', address: 'വിലാസം',
    addressPh: 'തെരുവ്, പ്രദേശം, അടയാളം', gstin: 'GSTIN (ഓപ്ഷണൽ)', 
    logo: 'ബിസിനസ്സ് ലോഗോ', uploadLogo: 'ലോഗോ അപ്‌ലോഡ് ചെയ്യുക', remove: 'നീക്കം ചെയ്യുക', preview: 'ലൈവ് പ്രിവ്യൂ',
    previewTag: 'നിങ്ങളുടെ വർക്ക്‌സ്‌പേസ് ഐഡന്റിറ്റി', ready: 'എല്ലാം തയ്യാറാണ്. നിങ്ങളുടെ ഇടം തയ്യാറാണ്.',
    saveContinue: 'സംരക്ഷിച്ച് ഡാഷ്‌ബോർഡ് തുറക്കുക', nameError: 'ബിസിനസ്സിന്റെ പേര് നൽകുക.',
    skip: 'ഇപ്പോൾ ഒഴിവാക്കുക', localNote: 'ഈ ഉപകരണത്തിൽ പ്രിവ്യൂവിനായി സംരക്ഷിച്ചു.',
  },
  dashboard: {
    ...en.dashboard,
    overview: 'അവലോകനം', billing: 'ബില്ലിംഗ്', inventory: 'സ്റ്റോക്ക്', customers: 'ഉപഭോക്താക്കൾ', settings: 'ക്രമീകരണങ്ങൾ',
    greeting: 'സുപ്രഭാതം', searchPlaceholder: 'ബില്ലുകൾ, ഉൽപ്പന്നങ്ങൾ, ഉപഭോക്താക്കൾ തിരയുക...', newBill: 'പുതിയ ബിൽ',
    todaySales: 'ഇന്നത്തെ വിൽപ്പന', billsToday: 'നിർമ്മിച്ച ബില്ലുകൾ', activeCustomers: 'ഉപഭോക്താക്കൾ',
    lowStock: 'കുറഞ്ഞ സ്റ്റോക്ക്', vsYesterday: 'ഇന്നലത്തെ അപേക്ഷിച്ച്',
    welcomeBack: 'നിങ്ങളുടെ ബിസിനസ്സ്, ഒറ്റനോട്ടത്തിൽ.', welcomeSub: 'സുഗമമായ ദിവസത്തിനുള്ള എല്ലാം ഇവിടെയുണ്ട്.',
    ownerName: 'നിങ്ങളുടെ പേര്', phone: 'ഫോൺ / വാട്ട്സ്അപ്പ്', email: 'ബിസിനസ്സ് ഇമെയിൽ', city: 'നഗരം', address: 'വിലാസം', gstin: 'GSTIN (ഓപ്ഷണൽ)', 
    setupHint: 'പ്രൊഫഷണൽ ബില്ലുകൾക്ക് ബിസിനസ്സ് വിവരങ്ങൾ ചേർക്കുക.', openProfile: 'പ്രൊഫൈൽ പൂർത്തിയാക്കുക',
    weeklySales: 'ഈ ആഴ്ചയിലെ വിൽപ്പന', weeklySub: 'കഴിഞ്ഞ 7 ദിവസത്തെ കണക്ക്',
    stockOverview: 'സ്റ്റോക്ക് അവലോകനം', stockSub: 'ക്ഷാമത്തിന് മുൻപ് ജാഗ്രത പാലിക്കുക', recentBills: 'അടുത്തിടെയുള്ള ബില്ലുകൾ',
    viewAll: 'എല്ലാം കാണുക', quickActions: 'വേഗത്തിലുള്ള പ്രവർത്തനങ്ങൾ', createBill: 'ബിൽ നിർമ്മിക്കുക',
    addProduct: 'ഉൽപ്പന്നം ചേർക്കുക', addCustomer: 'ഉപഭോക്താവിനെ ചേർക്കുക', editProfile: 'ബിസിനസ്സ് പ്രൊഫൈൽ',
    paid: 'അടച്ചു', pending: 'ബാക്കി', markPaid: 'അടച്ചതായി അടയാളപ്പെടുത്തുക', billTitle: 'പുതിയ ബിൽ നിർമ്മിക്കുക',
    billSub: 'ഇനങ്ങൾ തിരഞ്ഞെടുത്ത് ഉപഭോക്താവിനെ ചേർത്ത് സംരക്ഷിക്കുക.', selectItems: 'ഇനങ്ങൾ തിരഞ്ഞെടുക്കുക',
    customerName: 'ഉപഭോക്താവിന്റെ പേര്', customerPh: 'നേരിട്ടുള്ള ഉപഭോക്താവ്', qty: 'എണ്ണം',
    subtotal: 'ഉപതുക', gst: 'GST (5%)', total: 'ആകെ', saveBill: 'ബിൽ സംരക്ഷിക്കുക', cancel: 'റദ്ദാക്കുക',
    saved: 'ബിൽ സംരക്ഷിച്ചു', emptyBills: 'ഇനിയും ബില്ലുകളില്ല. ആദ്യ ബിൽ നിർമ്മിക്കുക.',
    lowStockAlert: 'ഇനങ്ങൾ കുറവാണ്', allGood: 'സ്റ്റോക്ക് നല്ല നിലയിലാണ്', inStock: 'സ്റ്റോക്കിൽ ഉണ്ട്',
    noResults: 'ഒന്നും കണ്ടെത്താനായില്ല.', profileTitle: 'ബിസിനസ്സ് പ്രൊഫൈൽ',
    profileSub: 'ഓരോ ബില്ലിലും റിപ്പോർട്ടിലും നിങ്ങളുടെ ഐഡന്റിറ്റി.', editBusiness: 'ബിസിനസ്സ് വിവരങ്ങൾ മാറ്റുക',
    language: 'ഭാഷ', signOut: 'പ്രിവ്യൂവിലേക്ക് മടങ്ങുക', items: 'ഇനങ്ങൾ',
    date: 'തീയതി', amount: 'തുക', status: 'സ്ഥിതി', add: 'ചേർക്കുക',
    productName: 'ഉൽപ്പന്നത്തിന്റെ പേര്', price: 'വില (₹)', stock: 'സ്റ്റോക്ക്', unit: 'യൂണിറ്റ്',
    savedNote: 'ഈ ഉപകരണത്തിൽ സംരക്ഷിച്ചു', demoNote: 'മാതൃകാ ഡാറ്റയോടുകൂടിയ പ്രിവ്യൂ വർക്ക്‌സ്‌പേസ്',
    days: ['തിങ്കൾ', 'ചൊവ്വ', 'ബുധൻ', 'വ്യാഴം', 'വെള്ളി', 'ശനി', 'ഞായർ'],
  },
}

const mr = { setup: { ...en.setup, title: 'तुमचे बनवा.', saveContinue: 'जतन करा व डॅशबोर्ड उघडा' }, dashboard: { ...en.dashboard, overview: 'आढावा', newBill: 'नवीन बिल' } }
const bn = { setup: { ...en.setup, title: 'এটি আপনার করে তুলুন।', saveContinue: 'সংরক্ষণ করে ড্যাশবোর্ড খুলুন' }, dashboard: { ...en.dashboard, overview: 'সারসংক্ষেপ', newBill: 'নতুন বিল' } }
const gu = { setup: { ...en.setup, title: 'આને તમારું બનાવો.', saveContinue: 'સાચવો અને ડેશબોર્ડ ખોલો' }, dashboard: { ...en.dashboard, overview: 'ઝાંખી', newBill: 'નવું બિલ' } }

export const appCopy: Record<LangCode, { setup: SetupCopy; dashboard: DashboardCopy }> = { en, hi, te, ta, kn, ml, mr, bn, gu }

export function appCopyForLanguage(code: string) {
  return appCopy[code as LangCode] || en
}
