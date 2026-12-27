const CFG = window.PRASANN_CONFIG || {};
const CATS = ['snacks', 'indian', 'south', 'fast', 'sweets'];

let PRODUCTS = [];
let STORIES = [];
let PRODUCT_REVIEWS = [];
let CATEGORY_IMAGES = {};

const T = {
  en: {
    reg_t:'Register to continue',reg_s:'Please share your details so we can serve you.',
    name:'Full name',mobile:'Mobile number',email:'Email address',
    addr:'Complete delivery address',
    consent:'I agree to the Privacy Policy and allow PRASANN to use these details to respond to my enquiries and orders.',
    privacy:'Your details are used to respond to your order enquiries.',
    register:'Register',demo:'DEMO MODE: secure backend is not configured.',
    e_name:'Enter your full name',e_mobile:'Enter a valid 10-digit Indian mobile number',
    e_email:'Enter a valid email address',e_addr:'Enter your complete address (at least 10 characters)',
    e_consent:'Please tick the consent box',welcome:'Welcome to PRASANN',
    tag:'Pure Taste ❤️ Pure Happiness',enter:'Enter Website',
    search:'Search products…',cats:'Explore Categories',prods:'Our Collection',shopHeading:'Discover your favourites',shopSubheading:'Thoughtfully selected flavours for every moment.',swipeHint:'Swipe to explore',recommended:'CURATED FOR YOU',soon:'Coming Soon',
    nores:'No products found.',pphc:'Product photo coming soon',
    nopr:'Price coming soon',unavail:'Currently unavailable',add:'Add to cart',
    pack:'Pack size',cart:'Your cart',empty:'Your cart is empty.',
    total:'Order total',clear:'Clear cart',wa:'Order on WhatsApp',webOrder:'Place order on website',
    note:'Note (optional)',waInfo:'Stock, delivery and final charges must be confirmed by PRASANN. An enquiry is not a confirmed order.',
    contact:'Contact us',contactT:'Customer support',
    contactP:'Chat with us on WhatsApp: +91 8448047203',
    foot_p:'Privacy Policy',foot_t:'Terms of Use',
    hero:'Pure taste, made to make you happy.',heroS:'Explore PRASANN products.',
    kaju:'PRASANN Kaju Shape Snacks',kajuD:'Description coming soon.',
    blocked:'Checkout is unavailable until prices are confirmed.',
    lang:'हिंदी',remove:'Remove',
    pdesc:'Privacy Policy: details must be completed by the owner before launch.',
    tdesc:'Orders are enquiries and require confirmation by PRASANN.',
    close:'Close',items:'Items',
    accountTitle:'My Account',
    navHome:'Home',navShop:'Shop',navCart:'Cart',navOrders:'Your Orders',
    navAccount:'Account',
    ordersIntro:'All your PRASANN order updates, together in one place.',ordersHistory:'ORDER HISTORY',ordersStatusHint:'Your latest order updates will appear here.',refreshOrders:'Refresh',ordersFootnote:'Order status updates appear here after PRASANN reviews your request.',backToShopping:'Back to shopping',
    saveProfile:'Save Profile',cancel:'Cancel',
    editProfile:'Edit Profile',
    accountHello:'Welcome back,',accountOverview:'YOUR PRASANN ACCOUNT',accountDetails:'PROFILE DETAILS',accountMenu:'ACCOUNT SERVICES',
    accountCart:'My Cart',accountCartDesc:'Review items saved in your cart',accountOrders:'Your Orders',accountOrdersDesc:'Track your PRASANN order status',
    accountAddress:'Delivery Address',accountAddressDesc:'View or update your saved address',accountReviews:'Product Reviews',accountReviewsDesc:'Explore products and customer feedback',
    accountSupport:'Help & Support',accountSupportDesc:'Chat with our customer support team',accountPrivacy:'Privacy Policy',accountPrivacyDesc:'How your details are used',
    accountTerms:'Terms of Use',accountTermsDesc:'Important information about enquiries',accountLogout:'Log Out',accountLogoutDesc:'Sign out on this device',
    accountGuestTitle:'Your PRASANN account',accountGuestText:'Register to view your profile and use account services.',accountRegister:'Register / Sign in',
    accountLocalNote:'Order tracking is saved in this browser on this device. Keep this browser data to check your order status later.',
    accountNoOrders:'Orders are currently handled as WhatsApp enquiries. Contact PRASANN for an update.',logoutConfirm:'Are you sure you want to log out on this device?',
    saved:'Profile saved in this browser.',
    localProfileNote:'Profile changes are stored in this browser only. Secure login and cross-device sync need a backend.',
    added:'Added to cart',priceWait:'Price not confirmed',
    quantity:'Quantity',checkoutBlocked:'A confirmed price is required before checkout.',
    accountMissing:'Please register to view your account.',
    profileError:'Please check your name, mobile, email and address.',
    registered:'Registration complete.',
    stories:'PRASANN Stories',loadError:'Unable to load products. Please try again later.',
    noStories:'No stories available right now.',refresh:'Refresh products',
    heroTitle:'A tasty companion for every journey.',heroSub:'A delicious companion for your everyday moments.',shopNow:'Shop Now',aboutTitle:'About PRASANN',aboutText:'PRASANN aims to add taste and happiness to your journeys and everyday moments. Take our snacks along as your travel companion.',whyTitle:'Why PRASANN?',feature1Title:'❤️ Taste and Happiness',feature1Text:'Enjoy the taste in every bite.',feature2Title:'🧳 A Companion for Every Journey',feature2Text:'Snacks for travel and everyday moments.',feature3Title:'🌿 Our Identity',feature3Text:'PRASANN — Pure Taste, Pure Happiness.',productsTitle:'PRASANN Products',productsText:'Explore snacks such as Mathri and Spicy Kaju.',allProducts:'View All Products',contactTitle:'Contact Us',contactNumber:'Chat with us on WhatsApp: +91 8448047203',whatsappLink:'Contact on WhatsApp',ratingLabel:'Customer ratings',writeReview:'Rate this product',reviewName:'Your name',reviewRating:'Choose stars',reviewText:'Your review',submitReview:'Submit rating',noReviews:'No ratings yet. Be the first to rate!',reviewPending:'Thank you! Your rating is awaiting approval.',reviewError:'Could not submit your rating. Please try again.'
  },
  hi: {
    reg_t:'जारी रखने के लिए रजिस्टर करें',reg_s:'कृपया अपनी जानकारी दें ताकि हम आपकी सेवा कर सकें।',
    name:'पूरा नाम',mobile:'मोबाइल नंबर',email:'ईमेल पता',
    addr:'पूरा डिलीवरी पता',
    consent:'मैं गोपनीयता नीति से सहमत हूँ और प्रसन्न को अपनी पूछताछ व ऑर्डर का जवाब देने के लिए ये जानकारी उपयोग करने की अनुमति देता/देती हूँ।',
    privacy:'आपकी जानकारी का उपयोग ऑर्डर संबंधी पूछताछ का जवाब देने के लिए किया जाएगा।',
    register:'रजिस्टर करें',demo:'डेमो मोड: सुरक्षित बैकएंड कॉन्फ़िगर नहीं है।',
    e_name:'अपना पूरा नाम लिखें',e_mobile:'सही 10 अंकों का भारतीय मोबाइल नंबर लिखें',
    e_email:'सही ईमेल पता लिखें',e_addr:'पूरा पता लिखें (कम से कम 10 अक्षर)',
    e_consent:'कृपया सहमति बॉक्स पर टिक करें',welcome:'प्रसन्न में आपका स्वागत है',
    tag:'Pure Taste ❤️ Pure Happiness',enter:'वेबसाइट खोलें',
    search:'उत्पाद खोजें…',cats:'श्रेणियाँ देखें',prods:'हमारा कलेक्शन',shopHeading:'अपने पसंदीदा स्वाद चुनें',shopSubheading:'हर पल के लिए चुने हुए स्वाद।',swipeHint:'देखने के लिए स्वाइप करें',recommended:'आपके लिए चुने गए',soon:'जल्द आ रहा है',
    nores:'कोई उत्पाद नहीं मिला।',pphc:'उत्पाद की फोटो जल्द आएगी',
    nopr:'कीमत जल्द बताई जाएगी',unavail:'अभी उपलब्ध नहीं',add:'कार्ट में जोड़ें',
    pack:'पैक साइज़',cart:'आपका कार्ट',empty:'आपका कार्ट खाली है।',
    total:'कुल राशि',clear:'कार्ट खाली करें',wa:'WhatsApp पर ऑर्डर करें',webOrder:'वेबसाइट पर ऑर्डर करें',
    note:'नोट (वैकल्पिक)',waInfo:'स्टॉक, डिलीवरी और अंतिम शुल्क की पुष्टि प्रसन्न करेगा। पूछताछ से ऑर्डर पक्का नहीं होता।',
    contact:'हमसे संपर्क करें',contactT:'ग्राहक सहायता',
    contactP:'WhatsApp पर बात करें: +91 8448047203',
    foot_p:'गोपनीयता नीति',foot_t:'उपयोग की शर्तें',
    hero:'शुद्ध स्वाद, आपकी खुशी के लिए।',heroS:'प्रसन्न के उत्पाद देखें।',
    kaju:'प्रसन्न काजू शेप स्नैक्स',kajuD:'विवरण जल्द आएगा।',
    blocked:'कीमत की पुष्टि होने तक चेकआउट उपलब्ध नहीं है।',
    lang:'English',remove:'हटाएँ',
    pdesc:'गोपनीयता नीति: लॉन्च से पहले मालिक द्वारा विवरण पूरे किए जाने चाहिए।',
    tdesc:'ऑर्डर केवल पूछताछ हैं और प्रसन्न की पुष्टि आवश्यक है।',
    close:'बंद करें',items:'आइटम',
    accountTitle:'मेरा अकाउंट',
    navHome:'होम',navShop:'शॉप',navCart:'कार्ट',navOrders:'Your Orders',
    navAccount:'अकाउंट',
    ordersIntro:'आपके सभी PRASANN ऑर्डर अपडेट एक ही जगह देखें।',ordersHistory:'ऑर्डर हिस्ट्री',ordersStatusHint:'आपके नए ऑर्डर अपडेट यहाँ दिखाई देंगे।',refreshOrders:'रिफ्रेश',ordersFootnote:'प्रसन्न द्वारा आपके अनुरोध की जाँच के बाद ऑर्डर का स्टेटस यहाँ दिखेगा।',backToShopping:'शॉपिंग पर वापस जाएँ',
    saveProfile:'प्रोफ़ाइल सेव करें',cancel:'रद्द करें',
    editProfile:'प्रोफ़ाइल एडिट करें',
    accountHello:'वापसी पर स्वागत है,',accountOverview:'आपका PRASANN अकाउंट',accountDetails:'प्रोफ़ाइल की जानकारी',accountMenu:'अकाउंट सेवाएँ',
    accountCart:'मेरा कार्ट',accountCartDesc:'कार्ट में सेव किए प्रोडक्ट देखें',accountOrders:'Your Orders',accountOrdersDesc:'अपने PRASANN ऑर्डर का स्टेटस देखें',
    accountAddress:'डिलीवरी पता',accountAddressDesc:'अपना सेव किया हुआ पता देखें या बदलें',accountReviews:'प्रोडक्ट रिव्यू',accountReviewsDesc:'प्रोडक्ट और ग्राहकों की राय देखें',
    accountSupport:'मदद और सहायता',accountSupportDesc:'हमारी सहायता टीम से बात करें',accountPrivacy:'गोपनीयता नीति',accountPrivacyDesc:'आपकी जानकारी का उपयोग कैसे होता है',
    accountTerms:'उपयोग की शर्तें',accountTermsDesc:'ऑर्डर पूछताछ से जुड़ी ज़रूरी जानकारी',accountLogout:'लॉग आउट',accountLogoutDesc:'इस डिवाइस से साइन आउट करें',
    accountGuestTitle:'आपका PRASANN अकाउंट',accountGuestText:'अपनी प्रोफ़ाइल और अकाउंट सेवाओं के लिए रजिस्टर करें।',accountRegister:'रजिस्टर / साइन इन',
    accountLocalNote:'ऑर्डर ट्रैकिंग इसी डिवाइस के इस ब्राउज़र में सेव रहती है। बाद में स्टेटस देखने के लिए ब्राउज़र डेटा न मिटाएँ।',
    accountNoOrders:'फिलहाल ऑर्डर WhatsApp पूछताछ के रूप में लिए जाते हैं। जानकारी के लिए प्रसन्न से संपर्क करें।',logoutConfirm:'क्या आप इस डिवाइस से लॉग आउट करना चाहते हैं?',
    saved:'प्रोफ़ाइल इस ब्राउज़र में सेव हो गई।',
    localProfileNote:'प्रोफ़ाइल केवल इसी ब्राउज़र में सेव होती है। सुरक्षित लॉगिन और दूसरे डिवाइस पर सिंक के लिए बैकएंड चाहिए।',
    added:'कार्ट में जोड़ दिया गया',priceWait:'कीमत की पुष्टि बाकी है',
    quantity:'मात्रा',checkoutBlocked:'चेकआउट के लिए कीमत की पुष्टि ज़रूरी है।',
    accountMissing:'अकाउंट देखने के लिए पहले रजिस्टर करें।',
    profileError:'नाम, मोबाइल, ईमेल और पता जाँचें।',
    registered:'रजिस्ट्रेशन पूरा हुआ।',
    stories:'प्रसन्न स्टोरीज़',loadError:'उत्पाद लोड नहीं हो पाए। कृपया बाद में दोबारा प्रयास करें।',
    noStories:'अभी कोई स्टोरी उपलब्ध नहीं है।',refresh:'उत्पाद दोबारा लोड करें',
    heroTitle:'हर सफर में, स्वाद PRASANN का!',heroSub:'आपके हर सफर का स्वादिष्ट साथी।',shopNow:'खरीदारी करें',aboutTitle:'हमारे बारे में | About PRASANN',aboutText:'PRASANN का उद्देश्य आपके सफर और रोज़मर्रा के पलों में स्वाद और खुशी जोड़ना है। हमारे स्नैक्स को अपने सफर का साथी बनाएँ।',whyTitle:'हमारी खासियत | Why PRASANN?',feature1Title:'❤️ स्वाद और खुशी',feature1Text:'हर निवाले में स्वाद का आनंद।',feature2Title:'🧳 सफर का साथी',feature2Text:'सफर और रोज़मर्रा के लिए स्नैक्स।',feature3Title:'🌿 हमारी पहचान',feature3Text:'PRASANN — Pure Taste, Pure Happiness.',productsTitle:'PRASANN के उत्पाद',productsText:'Mathri और Spicy Kaju जैसे स्नैक्स देखें।',allProducts:'सभी उत्पाद देखें',contactTitle:'हमसे संपर्क करें',contactNumber:'WhatsApp पर बात करें: +91 8448047203',whatsappLink:'WhatsApp पर संपर्क करें',lang:'English',ratingLabel:'ग्राहकों की रेटिंग',writeReview:'इस उत्पाद को रेट करें',reviewName:'आपका नाम',reviewRating:'स्टार चुनें',reviewText:'अपना अनुभव लिखें',submitReview:'रेटिंग भेजें',noReviews:'अभी कोई रेटिंग नहीं है। पहली रेटिंग आप दें!',reviewPending:'धन्यवाद! आपकी रेटिंग जाँच के बाद दिखाई देगी।',reviewError:'रेटिंग भेजी नहीं जा सकी। दोबारा कोशिश करें।'
  }
};

const CATN = {
  en:{snacks:'Snacks',indian:'Indian Food',south:'South Indian',fast:'Chinese Food',sweets:'Sweets'},
  hi:{snacks:'स्नैक्स',indian:'भारतीय खाना',south:'साउथ इंडियन',fast:'चाइनीज़ खाना',sweets:'मिठाइयाँ'}
};
const CATMARK = {all:'ALL',snacks:'SN',indian:'IN',south:'SI',fast:'CH',sweets:'SW'};

let lang = 'en';
let selectedCategory = null;
const STORE = {
  user:'prasann_profile_v1',
  cart:'prasann_cart_v1',
  orders:'prasann_order_tracking_v1',
  lang:'prasann_language_v1'
};

function readStore(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch (_) { return fallback; }
}

function saveStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (_) { return false; }
}

let cart = readStore(STORE.cart, []);
let user = readStore(STORE.user, null);
lang = readStore(STORE.lang, 'en');

if (!['en','hi'].includes(lang)) lang = 'en';
if (!Array.isArray(cart)) cart = [];

const $ = s => document.querySelector(s);
const t = k => (T[lang] && T[lang][k]) || T.en[k] || k;

function money(n) {
  return '₹' + (Number.isInteger(Number(n)) ? Number(n) : Number(n).toFixed(2));
}

function packLabel(g) {
  return g >= 1000 && g % 1000 === 0
    ? (g / 1000) + ' kg'
    : g + ' g';
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[c]);
}

function validate(v) {
  const e = {};
  if (!v.name || v.name.trim().length < 2) e.name = 'e_name';
  const mobile = (v.mobile || '').replace(/[\s()-]/g, '');
  if (!/^(?:\+?91)?[6-9]\d{9}$/.test(mobile)) e.mobile = 'e_mobile';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email || '')) e.email = 'e_email';
  if (!v.addr || v.addr.trim().length < 10) e.addr = 'e_addr';
  if (!v.consent) e.consent = 'e_consent';
  return e;
}

function lineOk(item) {
  const p = PRODUCTS.find(x => String(x.id) === String(item.id));
  return !!(p && p.available);
}

function getProductName(product) {
  return lang === 'hi'
    ? (product.name_hi || product.name || product.id)
    : (product.name || product.name_hi || product.id);
}

function getProductDescription(product) {
  return lang === 'hi'
    ? (product.description_hi || product.description || '')
    : (product.description || product.description_hi || '');
}

function findPack(product, grams) {
  return (product.packOptions || []).find(
    p => Number(p.grams) === Number(grams)
  );
}

function packUnitPrice(product, grams) {
  const pack = findPack(product, grams);
  if (!pack || !Number.isFinite(Number(pack.price)) || Number(pack.price) <= 0) {
    return null;
  }
  return Number(pack.price);
}

function buildMsg(u, items, note) {
  const lines = [
    'PRASANN — Order Enquiry',
    '',
    'Customer Name: ' + u.name,
    'Mobile: ' + u.mobile,
    'Email: ' + (u.email || '-'),
    'Delivery Address: ' + u.addr,
    '',
    'Items:'
  ];

  let total = 0;
  let allPriced = true;
  let includedItems = 0;

  items.forEach(item => {
    const p = PRODUCTS.find(x => String(x.id) === String(item.id));
    if (!p || !lineOk(item)) return;

    const unit = packUnitPrice(p, item.g);
    const quantity = Math.max(1, Number(item.q) || 1);
    includedItems++;

    if (unit !== null) {
      const lineTotal = unit * quantity;
      total += lineTotal;

      lines.push(
        '- ' + getProductName(p) +
        ' | ' + packLabel(item.g) +
        ' | Qty ' + quantity +
        ' | ' + money(unit) + ' each' +
        ' | ' + money(lineTotal)
      );
    } else {
      allPriced = false;
      lines.push(
        '- ' + getProductName(p) +
        ' | ' + packLabel(item.g) +
        ' | Qty ' + quantity +
        ' | Price not confirmed'
      );
    }
  });

  if (!includedItems) {
    lines.push('- No currently available items');
    allPriced = false;
  }

  lines.push(
    '',
    'Order Total: ' + (allPriced ? money(total) : 'Price not confirmed'),
    'Customer Note: ' + (note || '-'),
    '',
    'Please confirm product prices, availability and delivery details.'
  );

  return lines.join('\n');
}

function waUrl(message) {
  const number = String(CFG.WHATSAPP || '918448047203').replace(/\D/g, '');
  return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
}

function createTrackingToken() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, b => b.toString(16).padStart(2,'0')).join('');
}
function orderGatewayUrl() {
  return CFG.SUPABASE_URL.replace(/\/+$/, '') + '/functions/v1/order-gateway';
}
async function gatewayRequest(payload) {
  const response = await fetch(orderGatewayUrl(), {
    method:'POST',
    headers:{'Content-Type':'application/json',apikey:CFG.SUPABASE_ANON_KEY,Authorization:'Bearer '+CFG.SUPABASE_ANON_KEY},
    body:JSON.stringify(payload)
  });
  const data = await response.json().catch(()=>({}));
  if (!response.ok) throw new Error(data.error || 'Order service is unavailable.');
  return data;
}
function readOrderTokens() {
  const rows = readStore(STORE.orders, []);
  return Array.isArray(rows) ? rows.filter(x=>x&&x.id&&x.token).slice(-30) : [];
}
async function loadCustomerOrders() {
  const box=$('#customerOrdersBox'), list=$('#customerOrdersList');
  if(!box||!list||!user)return;
  box.hidden=false;
  list.innerHTML='<p class="small">'+(lang==='hi'?'ऑर्डर लोड हो रहे हैं…':'Loading your orders…')+'</p>';
  const refreshButton=$('#refreshCustomerOrders');
  if(refreshButton)refreshButton.onclick=loadCustomerOrders;
  const saved=readOrderTokens();
  if(!saved.length){
    list.innerHTML='<div class="customer-order-empty">'+(lang==='hi'?'अभी कोई वेबसाइट ऑर्डर नहीं है। WhatsApp ऑर्डर यहाँ नहीं दिखेंगे।':'No website orders yet. WhatsApp orders are handled separately in chat.')+'</div>';
    return;
  }
  const rows=await Promise.all(saved.slice().reverse().map(async entry=>{
    try{return (await gatewayRequest({action:'status',order_id:entry.id,tracking_token:entry.token})).order;}
    catch(_){return {id:entry.id,status:'unavailable',created_at:null,items:[],total:0};}
  }));
  list.innerHTML=rows.map(order=>{
    const state=order.status;
    const label=state==='confirmed'?(lang==='hi'?'ऑर्डर कन्फर्म':'Order Confirmed'):
      state==='rejected'?(lang==='hi'?'ऑर्डर रिजेक्ट':'Order Rejected'):
      state==='pending'?(lang==='hi'?'आपके ऑर्डर की पुष्टि बाकी है':'Awaiting Confirmation'):(lang==='hi'?'स्टेटस उपलब्ध नहीं':'Status unavailable');
    const stateClass=state==='confirmed'?'confirmed':state==='rejected'?'rejected':'pending';
    const items=(order.items||[]).map(item=>'<div class="customer-order-item"><span>'+escapeHTML(item.name)+' · '+escapeHTML(item.pack)+' × '+escapeHTML(item.quantity)+'</span><b>'+money(item.line_total||0)+'</b></div>').join('');
    const date=order.created_at?new Date(order.created_at).toLocaleString(lang==='hi'?'hi-IN':'en-IN'):'';
    return '<article class="customer-order-card"><div class="customer-order-head"><b>PRASANN · #'+escapeHTML(String(order.id).slice(0,8).toUpperCase())+'</b><span class="customer-order-status '+stateClass+'">'+label+'</span></div><div class="customer-order-items">'+items+'</div><div class="customer-order-total"><span>'+(lang==='hi'?'कुल':'Total')+'</span><b>'+money(order.total||0)+'</b></div>'+(date?'<p class="customer-order-date">'+escapeHTML(date)+'</p>':'')+(state==='confirmed'&&order.estimated_delivery_date?'<p class="customer-order-date" style="font-weight:700;color:#1f4d2b">'+(lang==='hi'?'अनुमानित डिलीवरी: ':'Expected Delivery: ')+escapeHTML(new Date(order.estimated_delivery_date+'T00:00:00').toLocaleDateString(lang==='hi'?'hi-IN':'en-IN',{weekday:'long',day:'2-digit',month:'long',year:'numeric'}))+'</p>':'')+(order.note?'<p class="customer-order-note">'+escapeHTML(order.note)+'</p>':'')+'</article>';
  }).join('');
}


/* Supabase helpers */

function supabaseReady() {
  return !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY);
}

function supabaseHeaders() {
  return {
    apikey: CFG.SUPABASE_ANON_KEY,
    Authorization: 'Bearer ' + CFG.SUPABASE_ANON_KEY
  };
}

async function supabaseGet(table, query) {
  if (!supabaseReady()) {
    throw new Error('Supabase URL or anon key is missing in config.js');
  }

  const base = CFG.SUPABASE_URL.replace(/\/+$/, '');
  const url = base + '/rest/v1/' + table + '?' + query;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      ...supabaseHeaders(),
      Accept: 'application/json'
    }
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(table + ' request failed (' + response.status + '): ' + details);
  }

  return response.json();
}

function normalizeCategory(value) {
  const v = String(value || '').toLowerCase().trim();

  const aliases = {
    snack:'snacks', snacks:'snacks', kaju:'snacks', mathri:'snacks',
    indian:'indian', 'indian meals':'indian',
    south:'south', 'south indian':'south', 'south indian meals':'south',
    fast:'fast', 'fast food':'fast',
    sweets:'sweets', sweet:'sweets', mithai:'sweets'
  };

  return aliases[v] || (CATS.includes(v) ? v : 'snacks');
}

/* हर product के लिए Supabase में सेव सभी pack options पढ़ें। */
function normalizePacks(raw) {
  if (raw === null || raw === undefined || raw === '') return [];

  let value = raw;

  if (typeof value === 'string') {
    try {
      value = JSON.parse(value);
    } catch (_) {
      return [];
    }
  }

  if (!Array.isArray(value)) {
    if (typeof value === 'object') {
      value = Object.entries(value).map(([grams, price]) => ({
        grams: Number(grams),
        price: Number(price)
      }));
    } else {
      return [];
    }
  }

  const result = [];
  const seen = new Set();

  value.forEach(item => {
    if (!item || typeof item !== 'object') return;

    const grams = Number(
      item.grams ?? item.g ?? item.weight ?? item.size ??
      item.pack_grams ?? item.quantity ?? item.value
    );

    const rawPrice =
      item.price ?? item.amount ?? item.pack_price ??
      item.selling_price ?? item.sellingPrice;

    const price = rawPrice === null || rawPrice === undefined || rawPrice === ''
      ? null
      : Number(rawPrice);

    if (!Number.isFinite(grams) || grams <= 0 || seen.has(grams)) return;

    seen.add(grams);

    result.push({
      grams,
      price: Number.isFinite(price) && price > 0 ? price : null
    });
  });

  return result.sort((a, b) => a.grams - b.grams);
}

function normalizeProduct(row) {
  const id = String(row.id ?? row.slug ?? row.product_id ?? '');
  const status = String(row.status ?? 'active').toLowerCase();

  const available =
    row.available !== false &&
    row.is_available !== false &&
    ['available','active'].includes(status);

  return {
    id,
    name: row.name || row.title || id,
    name_hi: row.name_hi || row.title_hi || '',
    description: row.description || row.details || '',
    description_hi: row.description_hi || '',
    image_url: row.image_url || row.photo_url || row.image || '',
    video_url: row.video_url || '',
    cat: normalizeCategory(row.category || row.cat),
    packOptions: normalizePacks(row.pack_options || row.packs),
    available
  };
}

async function loadProductReviews() {
  try {
    PRODUCT_REVIEWS = await supabaseGet(
      'product_reviews',
      'select=product_id,customer_name,rating,review_text,created_at&status=eq.approved&order=created_at.desc'
    );
  } catch (error) {
    console.warn('PRASANN reviews could not be loaded:', error);
    PRODUCT_REVIEWS = [];
  }
}
function renderProductReviews(productId) {
  const reviews = PRODUCT_REVIEWS.filter(r => String(r.product_id) === String(productId));
  const avg = reviews.length ? reviews.reduce((sum,r)=>sum+Number(r.rating||0),0)/reviews.length : 0;
  const stars = avg ? '★'.repeat(Math.round(avg)) + '☆'.repeat(5-Math.round(avg)) : '☆☆☆☆☆';
  const entries = reviews.slice(0,5).map(r => `
    <div class="review-entry">
      <span class="premium-stars">${'★'.repeat(Number(r.rating))}${'☆'.repeat(5-Number(r.rating))}</span>
    </div>`).join('');
  return `
    <details class="product-reviews">
      <summary>
        <b>${escapeHTML(lang === 'hi' ? 'रेटिंग और रिव्यू' : 'Ratings & Reviews')}</b>
        <span class="premium-stars">${stars}</span>
        <span>${reviews.length ? avg.toFixed(1)+' / 5 · '+reviews.length : escapeHTML(t('noReviews'))}</span>
      </summary>
      <div class="review-box">
        <div class="review-summary"><b>${escapeHTML(t('ratingLabel'))}</b></div><h4 class="write-review-heading">${escapeHTML(t('writeReview'))}</h4>
        ${entries}
        <form class="review-form" data-review-form data-product-id="${escapeHTML(productId)}">
          <p>${escapeHTML(t('reviewRating'))}</p>
          <div class="star-picker" role="radiogroup" aria-label="Choose rating">
            ${[1,2,3,4,5].map(n=>`<label><input type="radio" name="rating" value="${n}" required><span aria-hidden="true">★</span></label>`).join('')}
          </div>
          <p class="small" data-review-message aria-live="polite"></p>
          <button class="btn" type="submit">${escapeHTML(t('submitReview'))}</button>
        </form>
      </div>
    </details>`;
}
async function loadProducts() {
  try {
    const rows = await supabaseGet('products', 'select=*&order=created_at.desc');

    PRODUCTS = rows.map(normalizeProduct).filter(p => p.id && p.available);
    await loadProductReviews();

    // Cart में पुराने हटाए गए products और invalid packs को न रखें।
    const validCart = cart.filter(item => {
      const p = PRODUCTS.find(x => String(x.id) === String(item.id));
      return p && findPack(p, item.g);
    });

    if (validCart.length !== cart.length) {
      cart = validCart;
      saveStore(STORE.cart, cart);
    }

    render();

  } catch (error) {
    console.error('PRASANN product loading error:', error);

    const box = $('#prods');
    if (box) {
      box.innerHTML =
        '<p class="warn">' + escapeHTML(t('loadError')) + '</p>' +
        '<button type="button" class="btn" id="retryProducts">' +
        escapeHTML(t('refresh')) + '</button>';

      const retry = $('#retryProducts');
      if (retry) retry.onclick = loadProducts;
    }
  }
}


  
async function loadStories() {
  try {
    const rows = await supabaseGet('stories', 'select=*&order=created_at.desc');
    const now = Date.now();

    STORIES = rows.filter(story => {
      if (!story.image_url && !story.video_url) return false;
      if (story.expires_at) {
        const expiry = new Date(story.expires_at).getTime();
        if (Number.isFinite(expiry) && expiry <= now) return false;
      }
      return true;
    });

    renderStories();
  } catch (error) {
    console.error('PRASANN stories loading error:', error);
    renderStoriesError();
  }
}

function ensureStoriesSection() {
  let section = $('#storiesSection');
  const home = $('#homePage');

  if (!home) return section;

  if (!section) {
    section = document.createElement('section');
    section.id = 'storiesSection';
    section.className = 'section';
    section.innerHTML =
      '<h2>' + escapeHTML(t('stories')) + '</h2>' +
      '<div id="storiesList" class="stories-list"></div>';
  }

  // Keep the swipeable PRASANN media row near the top of Home, just after the hero.
  const hero = home.querySelector('.hero');
  if (hero && section.previousElementSibling !== hero) {
    hero.insertAdjacentElement('afterend', section);
  } else if (!hero && section.parentNode !== home) {
    home.appendChild(section);
  }

  return section;
}

function renderStories() {
  const section = ensureStoriesSection();
  if (!section) return;

  const list = document.getElementById('storiesList');
  if (!list) return;

  // Stories title ko social feed title se badlein
  const heading = section.querySelector('h2');
  if (heading) heading.textContent = lang === 'hi'
    ? 'PRASANN पोस्ट और वीडियो'
    : 'PRASANN Posts & Videos';

  section.classList.add('social-feed');

  if (!STORIES.length) {
    list.innerHTML = `<p>${escapeHTML(
      lang === 'hi'
        ? 'अभी कोई पोस्ट या वीडियो उपलब्ध नहीं है।'
        : 'No posts or videos available yet.'
    )}</p>`;
    return;
  }

  list.innerHTML = STORIES.map((post) => {
    const caption = post.caption || '';
    const image = post.cover_url || post.image_url || '';
    const videoUrl = post.video_url || '';

    let media = '';

    if (videoUrl) {
      media = `
        <video
          src="${escapeHTML(videoUrl)}"
          ${image ? `poster="${escapeHTML(image)}"` : ''}
          controls
          playsinline
          preload="metadata"
          style="display:block;width:100%;max-height:70vh;
                 object-fit:contain;background:#000;border-radius:12px"
        ></video>`;
    } else if (image) {
      media = `
        <img
          src="${escapeHTML(image)}"
          alt="PRASANN post"
          loading="lazy"
          style="display:block;width:100%;height:auto;
                 max-height:70vh;object-fit:contain;border-radius:12px"
        >`;
    }

    const captionHTML = caption
      ? `<details class="feed-caption">
           <summary>${lang === 'hi' ? 'और पढ़ें' : 'Read caption'}</summary>
           <p>${escapeHTML(caption).replace(/\n/g, '<br>')}</p>
         </details>`
      : '';

    return `
      <article class="feed-post">
        <div class="feed-brand">PRASANN 💚</div>
        <div class="feed-media">${media}</div>
        ${captionHTML}
      </article>`;
  }).join('');
}

function stopStoryTimer() {
  if (storyTimer) clearTimeout(storyTimer);
  storyTimer = null;
}

function closeStoryViewer() {
  stopStoryTimer();

  const viewer = document.getElementById('storyViewer');
  const video = document.getElementById('storyVideo');

  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }

  if (viewer) viewer.hidden = true;
}

function scheduleStoryNext(duration) {
  const fill = document.getElementById('storyProgressFill');
  if (fill) fill.style.width = '0%';

  storyTimer = setTimeout(() => {
    showStory(activeStoryIndex + 1);
  }, duration);
}

function showStory(index) {
  if (!STORIES.length) return;

  if (index < 0) index = STORIES.length - 1;

  if (index >= STORIES.length) {
    closeStoryViewer();
    return;
  }

  stopStoryTimer();
  activeStoryIndex = index;

  const story = STORIES[index];
  const viewer = document.getElementById('storyViewer');
  const img = document.getElementById('storyImage');
  const video = document.getElementById('storyVideo');
  const caption = document.getElementById('storyCaption');
  const mute = document.getElementById('storyMute');

  if (!viewer || !img || !video || !caption || !mute) return;

  viewer.hidden = false;
  caption.textContent = story.caption || '';

  video.pause();
  video.removeAttribute('src');
  video.load();

  img.hidden = true;
  video.hidden = true;

  const videoUrl = story.video_url || '';
  const imageUrl = story.image_url || '';

  if (videoUrl) {
    video.hidden = false;
    video.src = videoUrl;
    video.muted = true;
    mute.textContent = '🔇';

    video.onloadedmetadata = () => {
      if (index !== activeStoryIndex) return;
      video.play().catch(() => {});
    };

    video.onended = () => {
      if (index === activeStoryIndex) showStory(index + 1);
    };

    video.onerror = () => {
      if (index === activeStoryIndex) {
        scheduleStoryNext(5000);
      }
    };

    video.onplaying = () => {
      if (index !== activeStoryIndex) return;
      stopStoryTimer();

      const fill = document.getElementById('storyProgressFill');
      const duration = Number.isFinite(video.duration)
        ? video.duration * 1000
        : 15000;

      if (fill) {
        fill.style.transition = 'none';
        fill.style.width = '0%';
        requestAnimationFrame(() => {
          fill.style.transition = `width ${duration}ms linear`;
          fill.style.width = '100%';
        });
      }
    };
  } else if (imageUrl) {
    img.hidden = false;
    img.src = imageUrl;
    scheduleStoryNext(5000);
  } else {
    showStory(index + 1);
  }
}

document.addEventListener('click', event => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const storyButton = target.closest('[data-story]');

  if (storyButton) {
    showStory(Number(storyButton.dataset.story));
    return;
  }

  if (target.closest('#storyClose')) {
    closeStoryViewer();
    return;
  }

  if (target.closest('#storyPrev')) {
    showStory(activeStoryIndex - 1);
    return;
  }

  if (target.closest('#storyNext')) {
    showStory(activeStoryIndex + 1);
    return;
  }

  if (target.closest('#storyMute')) {
    const video = document.getElementById('storyVideo');
    if (video && !video.hidden) {
      video.muted = !video.muted;
      target.closest('#storyMute').textContent =
        video.muted ? '🔇' : '🔊';
    }
  }
});

document.addEventListener('keydown', event => {
  const viewer = document.getElementById('storyViewer');
  if (!viewer || viewer.hidden) return;

  if (event.key === 'Escape') closeStoryViewer();
  if (event.key === 'ArrowRight') showStory(activeStoryIndex + 1);
  if (event.key === 'ArrowLeft') showStory(activeStoryIndex - 1);
});
const DEFAULT_SHOP_BANNERS=[
{id:1,kicker:'PRASANN COLLECTION',title:'Pure Taste ❤️ Pure Happiness',description:'Everyday moments, made more delightful.',button_text:'EXPLORE THE COLLECTION',image_url:null,active:true},
{id:2,kicker:'MADE FOR YOUR MOMENTS',title:'हर सफर का साथी',description:'A little taste of happiness, wherever life takes you.',button_text:'DISCOVER PRASANN',image_url:null,active:true},
{id:3,kicker:'A TASTE TO REMEMBER',title:'Thoughtful taste. Beautiful moments.',description:'Explore the PRASANN range of snacks and favourites.',button_text:'SHOP PRASANN',image_url:null,active:true}
];
function renderShopBanners(rows){
 const track=document.getElementById('shopBannerTrack'),dots=document.getElementById('shopBannerDots');if(!track||!dots)return;
 const banners=(rows&&rows.length?rows:DEFAULT_SHOP_BANNERS).filter(x=>x.active!==false).sort((a,b)=>a.id-b.id);
 const palette=['banner-one','banner-two','banner-three'];
 track.innerHTML=banners.map((b,i)=>{
  const photo=b.image_url?' style="background-image:url(&#39;'+escapeHTML(b.image_url)+'&#39;)"':'';
  return '<article class="shop-banner-slide '+palette[i%3]+(b.image_url?' has-photo':'')+'"'+photo+'><div class="banner-copy"><p class="shop-kicker">'+escapeHTML(b.kicker||'PRASANN')+'</p><h1>'+escapeHTML(b.title||'PRASANN')+'</h1><p>'+escapeHTML(b.description||'')+'</p><a href="#prods" class="banner-link">'+escapeHTML(b.button_text||'DISCOVER PRASANN')+' <span>↗</span></a></div><div class="banner-art" aria-hidden="true"><span class="art-orbit orbit-one"></span><span class="art-orbit orbit-two"></span><span class="art-seal">P</span><span class="art-leaf">✦</span></div></article>';
 }).join('');
 dots.innerHTML=banners.map((b,i)=>'<button type="button" class="'+(i===0?'active':'')+'" data-banner-dot="'+i+'" aria-label="Banner '+(i+1)+'"></button>').join('');
 track.dataset.ready='';initShopBannerCarousel();
}
async function loadShopBanners(){
 try{renderShopBanners(await supabaseGet('home_banners','select=id,kicker,title,description,button_text,image_url,active&order=id.asc'));}
 catch(error){console.warn('Shop banners unavailable:',error.message);renderShopBanners(DEFAULT_SHOP_BANNERS);}
}
async function loadCategoryImages() {
  try { const rows = await supabaseGet('category_images','select=category,image_url'); CATEGORY_IMAGES = Object.fromEntries(rows.map(x=>[x.category,x.image_url])); }
  catch(error) { console.warn('Category images unavailable:',error.message); CATEGORY_IMAGES = {}; }
}

function renderCategories() {
  const box = $('#cats');
  if (!box) return;

  const categories = ['all', ...CATS];
  box.innerHTML = categories.map(c => {
    const active = c === 'all' ? selectedCategory === null : selectedCategory === c;
    const label = c === 'all'
      ? (lang === 'hi' ? 'सभी' : 'All')
      : CATN[lang][c];
    const mark = CATMARK[c] || '';
    const image = c === 'all' ? '' : CATEGORY_IMAGES[c];
    return `
      <button type="button" class="category-tile" data-category="${c}"
        aria-pressed="${active}" aria-label="${escapeHTML(label)}">
        ${image ? `<img class="category-image" src="${escapeHTML(image)}" alt="" loading="lazy">` : `<span class="category-mark">${mark}</span>`}
        <span>${escapeHTML(label)}</span>
      </button>`;
  }).join('');
}
function renderProducts() {
  const box = $('#prods');
  if (!box) return;

  const q = ($('#q')?.value || '').trim().toLowerCase();

  const list = PRODUCTS.filter(p => {
    const text = [
      getProductName(p),
      getProductDescription(p),
      p.cat,
      CATN[lang][p.cat] || ''
    ].join(' ').toLowerCase();

    const matchesCategory =
      selectedCategory === null || p.cat === selectedCategory;

    const matchesSearch = !q || text.includes(q);

    return matchesCategory && matchesSearch;
  });

  const count = $('#productCount');
  if (count) count.textContent = list.length + (lang === 'hi' ? ' उत्पाद' : ' items');

  if (!list.length) {
    box.innerHTML = `<p>${escapeHTML(t('nores'))}</p>`;
    return;
  }

  box.innerHTML = list.map(p => {
    const name = getProductName(p);
    const description = getProductDescription(p);
    const packs = p.packOptions || [];

    const image = p.image_url
      ? `<img
          src="${escapeHTML(p.image_url)}"
          alt="${escapeHTML(name)}"
          loading="lazy"
          style="width:100%;height:190px;object-fit:cover;border-radius:12px"
        >`
      : `<div class="ph">${escapeHTML(t('pphc'))}</div>`;

    const video = p.video_url
      ? `<p>
          <a href="${escapeHTML(p.video_url)}"
             target="_blank"
             rel="noopener noreferrer">
            ▶ Watch product video
          </a>
        </p>`
      : '';

    const packControl = packs.length
      ? `<label>
          ${escapeHTML(t('pack'))}
          <select id="pk-${escapeHTML(p.id)}">
            ${packs.map(pack => {
              const price = pack.price;
              const label = packLabel(pack.grams);
              const priceText =
                price !== null ? ' — ' + money(price) : '';

              return `
                <option
                  value="${pack.grams}"
                  data-pack-price="${price ?? ''}"
                >
                  ${escapeHTML(label + priceText)}
                </option>
              `;
            }).join('')}
          </select>
        </label>`
      : `<p>${escapeHTML(t('unavail'))}</p>`;

    return `
      <article class="card">
        ${image}

        <h3>${escapeHTML(name)}</h3>

        <details class="product-description">
          <summary>
            ${lang === 'hi' ? 'प्रोडक्ट का विवरण' : 'Product Description'}
          </summary>
          <p>${escapeHTML(description)}</p>
        </details>

        ${packControl}
        ${video}

        <button
          type="button"
          class="btn"
          data-add="${escapeHTML(p.id)}"
          ${!packs.length ? 'disabled' : ''}
        >
          ${escapeHTML(t('add'))}
        </button>

        ${renderProductReviews(p.id)}
      </article>
    `;
  }).join('');
}

    

function renderCart() {
  const count = $('#cnt');
  const box = $('#cartItems');
  const totalBox = $('#tot');
  const waButton = $('#wa');
  const webButton = $('#webOrder');
  if (!count || !box || !totalBox || !waButton) return;

  count.textContent = cart.reduce((sum, item) => sum + Math.max(0, Number(item.q) || 0), 0);

  if (!cart.length) {
    box.innerHTML = `<div class="cart-empty">${escapeHTML(t('empty'))}</div>`;
    totalBox.textContent = '';
    waButton.disabled = true;
    if(webButton)webButton.disabled = true;
    return;
  }

  let total = 0;
  let allPriced = true;
  box.innerHTML = cart.map((item, index) => {
    const p = PRODUCTS.find(x => String(x.id) === String(item.id));
    if (!p) return '';
    const pack = findPack(p, item.g);
    if (!pack) return '';

    const unit = packUnitPrice(p, item.g);
    const quantity = Math.max(1, Number(item.q) || 1);
    const name = getProductName(p);
    const image = p.image_url
      ? `<img class="cart-thumb" src="${escapeHTML(p.image_url)}" alt="${escapeHTML(name)}" loading="lazy">`
      : `<div class="cart-thumb cart-thumb-placeholder">PRASANN</div>`;
    let priceText = t('priceWait');

    if (unit !== null) {
      const lineTotal = unit * quantity;
      total += lineTotal;
      priceText = `${money(unit)} × ${quantity} = ${money(lineTotal)}`;
    } else {
      allPriced = false;
    }

    return `<article class="cart-row">
      ${image}
      <div class="cart-info">
        <h3 class="cart-product-name">${escapeHTML(name)}</h3>
        <p class="cart-pack">${escapeHTML(packLabel(item.g))}</p>
        <p class="cart-price">${escapeHTML(priceText)}</p>
        <div class="cart-controls">
          <button type="button" class="cart-qty-btn" data-qty="${index}" data-delta="-1" aria-label="Decrease quantity">−</button>
          <span class="cart-qty">${quantity}</span>
          <button type="button" class="cart-qty-btn" data-qty="${index}" data-delta="1" aria-label="Increase quantity">+</button>
          <button type="button" class="cart-remove" data-remove="${index}">${escapeHTML(t('remove'))}</button>
        </div>
      </div>
    </article>`;
  }).join('');

  totalBox.textContent = allPriced ? t('total') + ': ' + money(total) : t('priceWait');
  waButton.disabled = !user || !cart.length || !allPriced;
  if(webButton)webButton.disabled = !user || !cart.length || !allPriced;
}

function renderAccount() {
  const form = $('#accountForm');
  const box = $('#accountView');
  if (!form || !box) return;
  form.hidden = true;

  if (!user) {
    box.innerHTML = `
      <div class="account-wrap"><div class="account-guest">
        <div class="account-guest-icon">♙</div>
        <h3>${escapeHTML(t('accountGuestTitle'))}</h3>
        <p>${escapeHTML(t('accountGuestText'))}</p>
        <button type="button" class="btn" data-account-action="register">${escapeHTML(t('accountRegister'))}</button>
      </div></div>`;
    return;
  }

  const supportDigits = String(CFG.WHATSAPP || '918448047203').replace(/\D/g, '');
  const supportDisplay = supportDigits.length === 12 && supportDigits.startsWith('91') ? '+91 ' + supportDigits.slice(2) : '+' + supportDigits;
  const supportUrl = 'https://wa.me/' + supportDigits;
  const initial = (String(user.name || 'P').trim().charAt(0) || 'P').toUpperCase();
  box.innerHTML = `
    <div class="account-wrap">
      <section class="account-top">
        <p class="account-brandline">${escapeHTML(t('accountOverview'))}</p>
        <div class="account-identity"><div class="account-avatar" aria-hidden="true">${escapeHTML(initial)}</div>
          <div><p class="account-welcome">${escapeHTML(t('accountHello'))}</p><h3 class="account-name">${escapeHTML(user.name || '')}</h3></div>
        </div>
        <p class="account-tagline">PRASANN · Pure Taste ❤️ Pure Happiness</p>
      </section>
      <h3 class="account-section-label">${escapeHTML(t('accountDetails'))}</h3>
      <section class="account-profile-card">
        <div class="account-profile-line"><span class="account-profile-icon">☎</span><span class="account-profile-value">${escapeHTML(user.mobile || '')}</span></div>
        <div class="account-profile-line"><span class="account-profile-icon">✉</span><span class="account-profile-value">${escapeHTML(user.email || '')}</span></div>
        <div class="account-profile-line"><span class="account-profile-icon">⌖</span><span class="account-profile-value">${escapeHTML(user.addr || '')}</span></div>
        <button type="button" class="btn account-edit-button" id="editProfileBtn">${escapeHTML(t('editProfile'))}</button>
      </section>
      <h3 class="account-section-label">${escapeHTML(t('accountMenu'))}</h3>
      <div class="account-menu">
        <button type="button" class="account-action" data-account-action="cart"><span class="account-action-icon">🛒</span><span class="account-action-copy"><span class="account-action-title">${escapeHTML(t('accountCart'))}</span><span class="account-action-desc">${escapeHTML(t('accountCartDesc'))}</span></span><span class="account-action-arrow">›</span></button>
        <button type="button" class="account-action" data-account-action="orders"><span class="account-action-icon">▤</span><span class="account-action-copy"><span class="account-action-title">${escapeHTML(t('accountOrders'))}</span><span class="account-action-desc">${escapeHTML(t('accountOrdersDesc'))}</span></span><span class="account-action-arrow">›</span></button>
        <button type="button" class="account-action" data-account-action="address"><span class="account-action-icon">⌖</span><span class="account-action-copy"><span class="account-action-title">${escapeHTML(t('accountAddress'))}</span><span class="account-action-desc">${escapeHTML(t('accountAddressDesc'))}</span></span><span class="account-action-arrow">›</span></button>
        <button type="button" class="account-action" data-account-action="reviews"><span class="account-action-icon">★</span><span class="account-action-copy"><span class="account-action-title">${escapeHTML(t('accountReviews'))}</span><span class="account-action-desc">${escapeHTML(t('accountReviewsDesc'))}</span></span><span class="account-action-arrow">›</span></button>
        <button type="button" class="account-action" data-account-action="support"><span class="account-action-icon">☏</span><span class="account-action-copy"><span class="account-action-title">${escapeHTML(t('accountSupport'))}</span><span class="account-action-desc">${escapeHTML(t('accountSupportDesc'))}</span></span><span class="account-action-arrow">›</span></button>
        <button type="button" class="account-action" data-account-action="privacy"><span class="account-action-icon">♧</span><span class="account-action-copy"><span class="account-action-title">${escapeHTML(t('accountPrivacy'))}</span><span class="account-action-desc">${escapeHTML(t('accountPrivacyDesc'))}</span></span><span class="account-action-arrow">›</span></button>
        <button type="button" class="account-action" data-account-action="terms"><span class="account-action-icon">▧</span><span class="account-action-copy"><span class="account-action-title">${escapeHTML(t('accountTerms'))}</span><span class="account-action-desc">${escapeHTML(t('accountTermsDesc'))}</span></span><span class="account-action-arrow">›</span></button>
        <button type="button" class="account-action danger" data-account-action="logout"><span class="account-action-icon">↪</span><span class="account-action-copy"><span class="account-action-title">${escapeHTML(t('accountLogout'))}</span><span class="account-action-desc">${escapeHTML(t('accountLogoutDesc'))}</span></span><span class="account-action-arrow">›</span></button>
      </div>
      <section class="account-support-card">
        <h3>${escapeHTML(t('accountSupport'))}</h3>
        <p>${lang==='hi'?'सहायता के लिए WhatsApp पर संपर्क करें।':'Contact PRASANN on WhatsApp for help.'}</p>
        <a class="account-support-number" href="${supportUrl}" target="_blank" rel="noopener"><span>${escapeHTML(supportDisplay)}</span><span>↗</span></a>
        <a class="account-support-chat" href="${supportUrl}" target="_blank" rel="noopener">${lang==='hi'?'WhatsApp पर चैट करें':'Chat on WhatsApp'}</a>
      </section>
      <p class="account-footnote">${escapeHTML(t('accountLocalNote'))}</p>
    </div>`;
  const editButton = $('#editProfileBtn');
  if (editButton) editButton.onclick = beginEdit;
}

function render() {
  renderCategories();
  renderProducts();
  renderCart();
  renderAccount();
  renderStories();
}

function applyLang() {
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i]').forEach(el => {
    el.textContent = t(el.dataset.i);
  });

  document.querySelectorAll('[data-ph]').forEach(el => {
    el.placeholder = t(el.dataset.ph);
  });

  const languageButton = $('#langBtn');
  if (languageButton) {
    languageButton.textContent = t('lang');
    languageButton.setAttribute('aria-label', lang === 'en' ? 'Switch to Hindi' : 'Switch to English');
    languageButton.setAttribute('title', languageButton.getAttribute('aria-label'));
  }

  const searchInput = $('#q');
  if (searchInput) searchInput.setAttribute('aria-label', t('search'));

  render();
}

function addToCart(id, grams) {
  const product = PRODUCTS.find(p => String(p.id) === String(id));
  if (!product || !product.available) return;

  const pack = findPack(product, grams);
  if (!pack) return;

  const found = cart.find(i =>
    String(i.id) === String(id) && Number(i.g) === Number(grams)
  );

  if (found) found.q++;
  else cart.push({id:product.id, g:Number(grams), q:1});

  saveStore(STORE.cart, cart);
  render();
  showPanel('cartPanel');
}

function showPanel(id) {
  ['cartPanel','accountPanel','ordersPanel'].forEach(panelId => {
    const panel = $('#' + panelId);
    if (!panel) return;

    if (panelId === 'cartPanel') {
      panel.classList.toggle('open', panelId === id);
    } else {
      panel.hidden = panelId !== id;
    }
  });

  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === ({
      cartPanel:'cart',
      accountPanel:'account',
      ordersPanel:'orders'
    }[id] || id));
  });
}

function closePanels() {
  const cartPanel = $('#cartPanel');
  const accountPanel = $('#accountPanel');
  const ordersPanel = $('#ordersPanel');

  if (cartPanel) cartPanel.classList.remove('open');
  if (accountPanel) accountPanel.hidden = true;
  if (ordersPanel) ordersPanel.hidden = true;

  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === 'home');
  });
}

function beginEdit() {
  if (!user) return;

  $('#editName').value = user.name || '';
  $('#editMobile').value = user.mobile || '';
  $('#editEmail').value = user.email || '';
  $('#editAddr').value = user.addr || '';
  $('#accountError').textContent = '';
  $('#accountForm').hidden = false;
  $('#editName').focus();
}

function switchLang() {
  lang = lang === 'en' ? 'hi' : 'en';
  saveStore(STORE.lang, lang);
  applyLang();
}

if (typeof module !== 'undefined') {
  module.exports = {
    validate, buildMsg, waUrl,
    get PRODUCTS() { return PRODUCTS; }
  };
}

function initShopBannerCarousel() {
  const track = document.getElementById('shopBannerTrack');
  const dots = document.getElementById('shopBannerDots');
  if (!track || !dots || track.dataset.ready === 'true') return;
  track.dataset.ready = 'true';
  const slides = Array.from(track.children);
  const buttons = Array.from(dots.querySelectorAll('[data-banner-dot]'));
  if (slides.length < 2) return;
  let current = 0;
  let timer = null;

  const setActive = index => {
    current = (index + slides.length) % slides.length;
    buttons.forEach((button, i) => button.classList.toggle('active', i === current));
  };
  const goTo = index => {
    setActive(index);
    track.scrollTo({left: slides[current].offsetLeft, behavior:'smooth'});
  };
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      goTo(index);
      restart();
    });
  });
  track.addEventListener('scroll', () => {
    const index = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    setActive(index);
  }, {passive:true});

  const stop = () => { if (timer) clearInterval(timer); timer = null; };
  const start = () => {
    stop();
    timer = setInterval(() => {
      if (document.hidden || document.getElementById('shopPage')?.hidden) return;
      goTo(current + 1);
    }, 5200);
  };
  const restart = () => start();
  track.addEventListener('pointerdown', stop, {passive:true});
  track.addEventListener('pointerup', start, {passive:true});
  track.addEventListener('touchstart', stop, {passive:true});
  track.addEventListener('touchend', start, {passive:true});
  start();
}

if (typeof document !== 'undefined') (function () {
  const configured = supabaseReady();
  document.addEventListener('click', event => {
    const ordersTab = event.target instanceof Element ? event.target.closest('.bottom-nav [data-nav="orders"]') : null;
    if (!ordersTab) return;
    event.preventDefault();
    closePanels();
    const homePage = $('#homePage');
    const shopPage = $('#shopPage');
    if (homePage) homePage.hidden = true;
    if (shopPage) shopPage.hidden = true;
    showPanel('ordersPanel');
    if (user) loadCustomerOrders();
    window.scrollTo({top:0,behavior:'instant'});
  }, true);
  document.addEventListener('click', event => {
    const ordersTab = event.target instanceof Element ? event.target.closest('.bottom-nav [data-nav="orders"]') : null;
    if (!ordersTab) return;
    event.preventDefault();
    closePanels();
    const homePage = $('#homePage');
    const shopPage = $('#shopPage');
    if (homePage) homePage.hidden = true;
    if (shopPage) shopPage.hidden = true;
    showPanel('ordersPanel');
    if (user) loadCustomerOrders();
    window.scrollTo({top:0,behavior:'instant'});
  }, true);

  document.addEventListener('submit', async event => {
    const form = event.target.closest('[data-review-form]');
    if (!form) return;
    event.preventDefault();
    const message = form.querySelector('[data-review-message]');
    const submit = form.querySelector('button[type="submit"]');
    if(!user||!user.name||!user.email){message.textContent=lang==='hi'?'रेटिंग देने के लिए पहले रजिस्टर करें।':'Please register before rating.';return;}
    const payload = {
      product_id: form.dataset.productId,
      customer_name: user.name,
      customer_email: user.email,
      rating: Number(new FormData(form).get('rating')),
      review_text: null,
      status: 'pending'
    };
    if(!Number.isInteger(payload.rating)||payload.rating<1||payload.rating>5){message.textContent=lang==='hi'?'कृपया 1 से 5 स्टार चुनें।':'Please choose 1 to 5 stars.';return;}
    submit.disabled = true;
    try {
      const response = await fetch(CFG.SUPABASE_URL.replace(/\/+$/, '') + '/rest/v1/product_reviews', {
        method:'POST',
        headers:{...supabaseHeaders(),'Content-Type':'application/json','Prefer':'return=minimal'},
        body:JSON.stringify(payload)
      });
      if (!response.ok) throw new Error(await response.text());
      message.textContent = t('reviewPending');
      form.reset();
      submit.disabled = false;
    } catch (error) {
      console.error('Rating submit error:', error);
      message.textContent = t('reviewError');
      submit.disabled = false;
    }
  });

  document.addEventListener('click', event => {
    const target = event.target;
    if (!(target instanceof Element)) return;
const categoryButton = target.closest('[data-category]');

if (categoryButton) {
  const category = categoryButton.dataset.category;
  selectedCategory = category === 'all' ? null : category;

  renderCategories();
  renderProducts();

  const productSection = $('#prods');
  if (productSection) {
    productSection.scrollIntoView({behavior:'smooth',block:'start'});
  }
  return;
}
    const nav = target.closest('[data-nav]');
    if (nav) {
      const dest = nav.dataset.nav;
if (dest === 'home') {
  closePanels();

  const homePage = $('#homePage');
  const shopPage = $('#shopPage');

  if (homePage) homePage.hidden = false;
  if (shopPage) shopPage.hidden = true;

  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === 'home');
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });

} else if (dest === 'shop') {
  closePanels();

  const homePage = $('#homePage');
  const shopPage = $('#shopPage');

  if (homePage) homePage.hidden = true;
  if (shopPage) shopPage.hidden = false;

  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === 'shop');
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });

} else if (dest === 'cart') {
  showPanel('cartPanel');
} else if (dest === 'account') {
  showPanel('accountPanel');
  if (user) loadCustomerOrders();
} else if (dest === 'orders') {
  closePanels();
  const homePage = $('#homePage');
  const shopPage = $('#shopPage');
  if (homePage) homePage.hidden = true;
  if (shopPage) shopPage.hidden = true;
  showPanel('ordersPanel');
  if (user) loadCustomerOrders();
  window.scrollTo({top:0,behavior:'instant'});
}
return;
} 
    const accountAction = target.closest('[data-account-action]');
    if (accountAction) {
      const action = accountAction.dataset.accountAction;
      if (action === 'cart') {
        showPanel('cartPanel');
      } else if (action === 'address' || action === 'profile') {
        beginEdit();
      } else if (action === 'register') {
        closePanels();
        const reg = $('#reg');
        if (reg) reg.hidden = false;
        const site = $('#site');
        if (site) site.hidden = true;
        window.scrollTo({top:0,behavior:'smooth'});
      } else if (action === 'orders') {
        showPanel('ordersPanel');
        loadCustomerOrders();
      } else if (action === 'reviews') {
        closePanels();
        const shopPage = $('#shopPage');
        const homePage = $('#homePage');
        if (homePage) homePage.hidden = true;
        if (shopPage) shopPage.hidden = false;
        document.querySelectorAll('[data-nav]').forEach(btn => btn.classList.toggle('active', btn.dataset.nav === 'shop'));
        const products = $('#prods');
        if (products) products.scrollIntoView({behavior:'smooth',block:'start'});
      } else if (action === 'support') {
        const number = String(CFG.WHATSAPP || '918448047203').replace(/\D/g, '');
        window.open('https://wa.me/' + number, '_blank', 'noopener');
      } else if (action === 'privacy' || action === 'terms') {
        const key = action === 'privacy' ? 'pdesc' : 'tdesc';
        $('#modalT').textContent = t(key);
        $('#modal').hidden = false;
      } else if (action === 'logout') {
        if (window.confirm(t('logoutConfirm'))) {
          user = null;
          saveStore(STORE.user, null);
          window.location.reload();
        }
      }
      return;
    }

    if (target.closest('[data-close]')) {
      closePanels();
      return;
    }

    const add = target.closest('[data-add]');
    if (add) {
      const select = $('#pk-' + CSS.escape(add.dataset.add));
      if (select) addToCart(add.dataset.add, Number(select.value));
      return;
    }

    const qty = target.closest('[data-qty]');
    if (qty) {
      const i = Number(qty.dataset.qty);
      const delta = Number(qty.dataset.delta);

      if (cart[i]) {
        cart[i].q = Math.max(1, (Number(cart[i].q) || 1) + delta);
        saveStore(STORE.cart, cart);
        render();
      }
      return;
    }

    const remove = target.closest('[data-remove]');
    if (remove) {
      cart.splice(Number(remove.dataset.remove), 1);
      saveStore(STORE.cart, cart);
      render();
      return;
    }

  });

  function msgNoPack() {
    alert(t('unavail'));
  }

  if ($('#cartBtn')) $('#cartBtn').onclick = () => showPanel('cartPanel');
  if ($('#langBtn')) $('#langBtn').onclick = switchLang;
  if ($('#langBtn2')) $('#langBtn2').onclick = switchLang;
  if ($('#q')) $('#q').oninput = renderProducts;

  if ($('#clear')) {
    $('#clear').onclick = () => {
      cart = [];
      saveStore(STORE.cart, cart);
      render();
    };
  }

  async function buildCheckoutItems(){
    return cart.map(item=>{
      const p=PRODUCTS.find(x=>String(x.id)===String(item.id));
      if(!p||!lineOk(item))return null;
      const unit=packUnitPrice(p,item.g);
      if(unit===null)return null;
      return {name:getProductName(p),pack:packLabel(item.g),quantity:Math.max(1,Number(item.q)||1),unit_price:unit};
    }).filter(Boolean);
  }

  if ($('#wa')) {
    $('#wa').onclick = () => {
      if(!user||!cart.length)return alert(lang==='hi'?'पहले रजिस्टर करें और कार्ट में उत्पाद जोड़ें।':'Please register and add products to your cart.');
      const orderItems=buildMsg(user,cart,$('#note')?$('#note').value.trim():'');
      window.open(waUrl(orderItems),'_blank','noopener');
    };
  }

  if ($('#webOrder')) {
    $('#webOrder').onclick = async () => {
      if(!user||!cart.length)return alert(lang==='hi'?'पहले रजिस्टर करें और कार्ट में उत्पाद जोड़ें।':'Please register and add products to your cart.');
      if(!supabaseReady())return alert('Order service is not connected. Please try again later.');
      const items=await buildCheckoutItems();
      if(!items.length)return alert(t('checkoutBlocked'));
      const button=$('#webOrder');button.disabled=true;
      const oldText=button.textContent;button.textContent=lang==='hi'?'ऑर्डर भेजा जा रहा है…':'Placing order…';
      try{
        const token=createTrackingToken();
        const result=await gatewayRequest({action:'create',tracking_token:token,customer:{name:user.name,mobile:user.mobile,email:user.email,address:user.addr},items,note:$('#note')?$('#note').value.trim():''});
        const order=result.order;
        const saved=readOrderTokens();saved.push({id:order.id,token});saveStore(STORE.orders,saved.slice(-30));
        cart=[];saveStore(STORE.cart,cart);render();
        alert(lang==='hi'?'आपका ऑर्डर मिल गया है। Your Orders में पुष्टि का स्टेटस देखें।':'Your order has been received. Check Your Orders for its confirmation status.');
        closePanels();
      }catch(error){
        console.error('Website order failed:',error);
        alert((lang==='hi'?'ऑर्डर भेजा नहीं जा सका: ':'Order could not be placed: ')+error.message);
      }finally{
        button.disabled=false;button.textContent=oldText;renderCart();
      }
    };
  }

  document.querySelectorAll('[data-modal]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      $('#modalT').textContent = t(link.dataset.modal);
      $('#modal').hidden = false;
    });
  });

  if ($('#mclose')) {
    $('#mclose').onclick = () => { $('#modal').hidden = true; };
  }

  if ($('#regForm')) {
    $('#regForm').addEventListener('submit', async event => {
      event.preventDefault();

      const form = event.currentTarget;
      const v = {
        name:form.elements.name.value.trim(),
        mobile:form.elements.mobile.value.trim(),
        email:form.elements.email.value.trim(),
        addr:form.elements.addr.value.trim(),
        consent:form.elements.consent.checked
      };

      const errors = validate(v);
      document.querySelectorAll('.err').forEach(el => { el.textContent = ''; });

      Object.keys(errors).forEach(key => {
        const errorBox = $('#e-' + key);
        if (errorBox) errorBox.textContent = t(errors[key]);
      });

      if (Object.keys(errors).length) return;

      if (configured) {
        try {
          const response = await fetch(
            CFG.SUPABASE_URL.replace(/\/+$/, '') + '/functions/v1/hyper-responder',
            {
              method:'POST',
              headers:{
                'Content-Type':'application/json',
                apikey:CFG.SUPABASE_ANON_KEY,
                Authorization:'Bearer ' + CFG.SUPABASE_ANON_KEY
              },
              body:JSON.stringify({...v, lang})
            }
          );

          if (!response.ok) throw new Error('Registration failed');
        } catch (error) {
          console.error('Registration error:', error);
          $('#e-consent').textContent = 'Registration failed. Please try again.';
          return;
        }
      }

      user = {
        name:v.name,
        mobile:v.mobile,
        email:v.email,
        addr:v.addr
      };

      saveStore(STORE.user, user);
      $('#reg').hidden = true;
      $('#welcome').hidden = false;
      render();
    });
  }

  if ($('#enter')) {
    $('#enter').onclick = () => {
      $('#welcome').hidden = true;
      $('#site').hidden = false;
      render();
    };
  }

  if ($('#accountForm')) {
    $('#accountForm').addEventListener('submit', event => {
      event.preventDefault();

      const mobile = $('#editMobile').value.trim();
      const candidate = {
        name:$('#editName').value.trim(),
        mobile,
        email:$('#editEmail').value.trim(),
        addr:$('#editAddr').value.trim()
      };

      const normalizedMobile = mobile.replace(/[\s()-]/g, '');
      const validMobile = /^(?:\+?91)?[6-9]\d{9}$/.test(normalizedMobile);
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(candidate.email);

      if (candidate.name.length < 2 || !validMobile ||
          !validEmail || candidate.addr.length < 10) {
        $('#accountError').textContent = t('profileError');
        return;
      }

      user = candidate;
      saveStore(STORE.user, user);
      $('#accountError').textContent = '';
      renderAccount();
      alert(t('saved'));
    });
  }

  if ($('#refreshCustomerOrders')) $('#refreshCustomerOrders').onclick=loadCustomerOrders;
  window.setInterval(()=>{const panel=$('#ordersPanel');if(panel&&!panel.hidden)loadCustomerOrders();},15000);

  if ($('#cancelEdit')) {
    $('#cancelEdit').onclick = () => {
      $('#accountForm').hidden = true;
      $('#accountError').textContent = '';
    };
  }

  const demo = $('#demo');
  if (demo) demo.hidden = configured;

  if (user) {
    if ($('#reg')) $('#reg').hidden = true;
    if ($('#welcome')) $('#welcome').hidden = true;
    if ($('#site')) $('#site').hidden = false;
  }

  applyLang();
  if (configured) {
    loadShopBanners();
    loadCategoryImages().then(renderCategories);
    loadProducts();
    loadStories();
  } else {
    console.error('PRASANN: config.js में Supabase URL या anon key नहीं मिली।');
  }
})();
