/* Safiyah Fathy — shared script (i18n, WhatsApp, form, lightbox) */

/* ═══ WhatsApp number — international format, no + or spaces ═══ */
const WHATSAPP = "201023004171";
const INSTAGRAM = "https://instagram.com/_safiyys";
const EMAIL = "safiyahxf@gmail.com";

/* ═══ translations ═══ */
const I18N = {
en: {
  skip:"Skip to content",
  filterAll:"All works",
  filterAvailable:"Available originals",
  filterSold:"Sold originals",
  searchLabel:"Search artworks",
  searchPlaceholder:"Search titles or stories",
  noResults:"No matching artworks. Try a different search.",
  galleryControls:"Filter collection",
  zoomLabel:"Enlarge artwork",
  closeLabel:"Close image viewer",
  zoomIn:"Zoom in",
  zoomOut:"Zoom out",
  zoomReset:"Reset zoom",
  photoLabel:"View photo",
  copyFailed:"Copy this message manually:",
  lContact:"Email or WhatsApp number", phContact:"So I can reply to you", errContact:"Please add an email or WhatsApp number so I can reply.",
  lPhoto:"Reference photo (optional)", photoHint:"A photo for a portrait or idea. It’s resized on your device before sending.", photoRemove:"Remove", photoErr:"This photo couldn’t be read. Please try a JPG or PNG.", photoBig:"That file is too large. Please choose a photo under 25 MB.", failPhoto:"Your email app will open with your request — please attach the photo there, or send it on Instagram.",
  sendRequest:"Send request", sending:"Sending…", doneTitle:"Request sent", doneText:"Thank you — your request reached Safiyah. She will reply to you soon.", sendAnother:"Send another request",
  failGeneric:"The request couldn’t be sent right now. You can send it by email instead — your details are already filled in.", failRate:"Too many requests in a short time. Please try again in a few minutes, or send it by email.",
  formPrivacy:"Your details are sent only to the artist and are used only to reply to your request.",
  copyRequest:"Copy request",
  emailDirect:"Email the artist",
  heroFeatured:"Explore featured work",
  prevLabel:"Previous works",
  nextLabel:"Next works",
  themeLabel:"Toggle dark mode",
  langLabel:"Switch to Arabic",
  navLabel:"Main navigation",
  footNav:"Footer navigation",
  photosLabel:"Artwork photos",
  worksLabel:"Selected works",
  filterCount:"Showing {n} of {total} works",
  copyRequestOk:"Request copied. Paste it into your preferred contact app.",
  noScript:"JavaScript is needed for the request builder. You can still contact the artist directly by email or Instagram.",
  dir:"ltr", toggle:"ع",
  navHome:"Home", navGallery:"Gallery", navCommissions:"Commissions", navAbout:"About",
  heroEyebrow:"Original Acrylic Paintings",
  heroTitle:"Unspoken Emotions",
  heroAlt:"by Safiyah Fathy",
  heroLead:"Each painting tells a story that words could never fully express. Born from real emotions and lived experiences, each piece reflects the coexistence of darkness and light, reminding us that one cannot exist without the other.",
  heroBrowse:"Browse the gallery", heroCommission:"Commission a piece",
  featTag:"Featured work",
  featuredTitle:"Selected works", viewAll:"View all",
  bandTitle:"A piece made just for you",
  bandText:"Commission an original painting — your idea, her brush. Every commission is a unique work delivered with care.",
  bandBtn:"Start a commission",
  galleryEyebrow:"The Collection", galleryTitle:"Gallery",
  galleryLead:"Original acrylic paintings. Click any piece for full details.",
  available:"Available", sold:"Sold out", priceOnRequest:"Price on request",
  crumbGallery:"Gallery",
  specMedium:"Medium", specSize:"Size", specYear:"Year", specStatus:"Status", specPrice:"Price",
  sizeOnRequest:"Ask for dimensions",
  askIg:"Ask on Instagram", orderThis:"Order this piece", soldCta:"Commission a similar piece", commissionedNote:"Commissioned artwork",
  storyEyebrow:"The Story", share:"Share", printsAvailable:"Prints available", specPrints:"Prints", printsValue:"Available — price by size", orderPrint:"Order a print", linkCopied:"Link copied 📋", nfTitle:"This page faded away…", nfText:"…like memories. The piece you're looking for isn't here — but the gallery is full of ones that are.", nfBtn:"Back to the gallery", 
  testiEyebrow:"Collectors", testiTitle:"From a collector",
  t1q:"“Thank you so much for this incredible piece of art — it's hard to put into words how much it means to me. You've captured not just my likeness, but a piece of my spirit. Knowing this is your first commissioned work and my first ever painting makes it even more special. If I had to describe it in one sentence: it will bring me closer to God.”",
  t1n:"Dubai",
  relatedTitle:"More works",
  aboutEyebrow:"The Artist", aboutTitle:"About Safiyah",
  aboutQuote:"“Art is what made me feel alive, not just exist.”",
  aboutP1:"Safiyah Fathy is an expressive artist who paints directly from her emotions, allowing her instincts and feelings to guide every stroke on the canvas. Whether using a brush or her bare hands, she lets colors collide freely, capturing the raw complexity of human experience.",
  aboutP2:"Since childhood, art has been her way of transforming unspoken emotions into a visual scene — a language that helped her express what words could not.",
  aboutP3:"For Safiyah, painting is not about perfection but about truth; it's a space where emotions take shape, inviting viewers to feel before they think.",
  stOriginals:"Original works", stMedium:"Acrylic on canvas", stCommissions:"Commissions welcome",
  comEyebrow:"Commissions", comTitle:"Commission an artwork",
  comLead:"A painting made for you — your idea, your story, her brush. Here's how it works.",
  s1t:"Reach out", s1p:"Send your idea via the form below by email, or through Instagram DMs.",
  s2t:"Agree on details", s2p:"Size, colours, concept, timeline and price — all agreed before starting.",
  s3t:"Deposit", s3p:"A deposit confirms your commission and reserves your slot.",
  s4t:"Creation", s4p:"Your piece is painted, with progress photos along the way.",
  s5t:"Delivery", s5p:"Carefully packed and delivered — or collected in person.",
  ordEyebrow:"Order a piece", ordTitle:"Order an artwork",
  ordText:"Fill in the details and your request reaches me directly — or skip straight to my Instagram DMs.",
  igDm:"Message me on Instagram", sendEmail:"Send request via Email", copied:"Message copied — just paste it in the chat 📋",
  lName:"Name", phName:"Your name",
  lType:"Type of request", lDeliver:"Receiving method",
  lCity:"City / delivery address (optional)", phCity:"e.g. Cairo — ...",
  lNotes:"Details", phNotes:"Idea, size, colours, deadline ...",
  send:"Send order via WhatsApp", err:"Please enter your name first.",
  hint:"Your request goes straight to Safiyah’s inbox — no email app needed.",
  faqTitle:"Frequently asked questions",
  q1:"How long does a commission take?", a1:"Depending on size and complexity, delivery takes from a month and a half to three months after the concept is agreed. You'll get a clear timeline before we start.",
  q2:"How is pricing determined?", a2:"Price depends on the size of the canvas and the complexity of the piece. Message me with your idea and I'll give you a clear quote — no obligation.",
  q3:"Do you ship outside Egypt?", a3:"Yes. Paintings are carefully packed for safe transport. Shipping cost depends on destination and size, and is agreed before payment.",
  q4:"Can I ask about a painting from the gallery?", a4:"Absolutely — if a piece is marked Available, message me on WhatsApp or Instagram and I'll share price, exact dimensions, and extra photos.",
  q5:"Do the paintings come signed?", a5:"Yes — every original is signed. A certificate of authenticity can be included on request.",
  footText:"For inquiries or to commission a piece:",
  copy:y=>"© "+y+" Safiyah Fathy — All works belong to the artist",
  types:["Commissioned piece","From a photo","Buy an available piece","Other"],
  delivers:["Delivery","Pickup","Digital file"],
  msg:{hi:"Hello Safiyah 🌿", intro:"I'd like to request an artwork:", name:"Name", type:"Type", deliver:"Receiving", city:"City/Address", details:"Details", piece:"Piece"},
  askMsg:t=>"Hello Safiyah 🌿 I'm interested in the painting \""+t+"\" — could you share the price and details?",
  printMsg:t=>"Hello Safiyah 🌿 I'd like to order a print of \""+t+"\" — could you share the available sizes and prices?"
},
ar: {
  skip:"انتقل إلى المحتوى",
  filterAll:"كل الأعمال",
  filterAvailable:"أعمال أصلية متاحة",
  filterSold:"أعمال أصلية مُباعة",
  searchLabel:"ابحث عن لوحة",
  searchPlaceholder:"ابحث بالعنوان أو القصة",
  noResults:"لا توجد أعمال مطابقة. جرّب بحثًا آخر.",
  galleryControls:"تصفية المجموعة",
  zoomLabel:"تكبير اللوحة",
  closeLabel:"إغلاق عارض الصور",
  zoomIn:"تكبير",
  zoomOut:"تصغير",
  zoomReset:"إعادة ضبط التكبير",
  photoLabel:"عرض الصورة",
  copyFailed:"انسخ الرسالة يدويًا:",
  lContact:"الإيميل أو رقم الواتساب", phContact:"عشان أقدر أرد عليك", errContact:"من فضلك اكتب إيميل أو رقم واتساب عشان أقدر أرد.",
  lPhoto:"صورة مرجعية (اختياري)", photoHint:"صورة للبورتريه أو للفكرة. بيتصغّر حجمها على جهازك قبل الإرسال.", photoRemove:"إزالة", photoErr:"تعذّرت قراءة الصورة. جرّب صورة JPG أو PNG.", photoBig:"الملف كبير جدًا. اختر صورة أقل من 25 ميجا.", failPhoto:"تطبيق الإيميل هيفتح بطلبك — من فضلك أرفق الصورة هناك، أو ابعتها على إنستغرام.",
  sendRequest:"أرسل الطلب", sending:"جارٍ الإرسال…", doneTitle:"تم إرسال الطلب", doneText:"شكرًا — طلبك وصل لصفية، وهترد عليك قريبًا.", sendAnother:"إرسال طلب آخر",
  failGeneric:"تعذّر إرسال الطلب حاليًا. تقدر تبعته بالإيميل — بياناتك جاهزة في الرسالة.", failRate:"طلبات كثيرة في وقت قصير. حاول بعد دقائق، أو ابعته بالإيميل.",
  formPrivacy:"بياناتك بتوصل للفنانة بس، وبتُستخدم للرد على طلبك فقط.",
  copyRequest:"نسخ الطلب",
  emailDirect:"راسل الفنانة بالإيميل",
  heroFeatured:"استكشف العمل المميز",
  prevLabel:"الأعمال السابقة",
  nextLabel:"الأعمال التالية",
  themeLabel:"تبديل الوضع الداكن",
  langLabel:"Switch to English",
  navLabel:"القائمة الرئيسية",
  footNav:"قائمة التذييل",
  photosLabel:"صور اللوحة",
  worksLabel:"أعمال مختارة",
  filterCount:"عرض {n} من {total} أعمال",
  copyRequestOk:"تم نسخ الطلب. الصقه في تطبيق التواصل المفضل.",
  noScript:"يلزم جافاسكريبت لتجهيز الطلب. يمكنك التواصل مباشرة بالإيميل أو إنستغرام.",
  dir:"rtl", toggle:"EN",
  navHome:"الرئيسية", navGallery:"المعرض", navCommissions:"اطلب عملاً", navAbout:"عن الفنانة",
  heroEyebrow:"لوحات أكريليك أصلية",
  heroTitle:"مشاعر لم تُقَل",
  heroAlt:"بريشة صفية فتحي",
  heroLead:"كل لوحة تحكي قصةً لا تستطيع الكلمات التعبير عنها بالكامل. وُلدت من مشاعر حقيقية وتجارب معاشة، وتعكس كل قطعة تعايش الظلام والنور — لتذكّرنا أن أحدهما لا يوجد دون الآخر.",
  heroBrowse:"تصفّح المعرض", heroCommission:"اطلب عملاً خاصاً",
  featTag:"عمل مميز",
  featuredTitle:"أعمال مختارة", viewAll:"عرض الكل",
  bandTitle:"لوحة مرسومة خصيصاً لك",
  bandText:"اطلب لوحة أصلية — فكرتك، بريشتها. كل عمل حسب الطلب قطعة فريدة تُسلَّم بعناية.",
  bandBtn:"ابدأ طلبك",
  galleryEyebrow:"المجموعة", galleryTitle:"المعرض",
  galleryLead:"لوحات أكريليك أصلية. اضغط على أي لوحة لكل التفاصيل.",
  available:"متاحة", sold:"مُباعة", priceOnRequest:"السعر عند الطلب",
  crumbGallery:"المعرض",
  specMedium:"الخامة", specSize:"المقاس", specYear:"السنة", specStatus:"الحالة", specPrice:"السعر",
  sizeOnRequest:"اسأل عن الأبعاد",
  askIg:"اسأل على إنستغرام", orderThis:"اطلب هذه اللوحة", soldCta:"اطلب عملاً مشابهاً", commissionedNote:"عمل حسب الطلب",
  storyEyebrow:"القصة", share:"مشاركة", printsAvailable:"نسخ مطبوعة متاحة", specPrints:"نسخ مطبوعة", printsValue:"متاحة — السعر حسب المقاس", orderPrint:"اطلب نسخة مطبوعة", linkCopied:"اتنسخ اللينك 📋", nfTitle:"الصفحة دي تلاشت…", nfText:"…زي الذكريات. اللوحة اللي بتدوّر عليها مش هنا — لكن المعرض مليان لوحات موجودة.", nfBtn:"ارجع للمعرض",
  testiEyebrow:"المقتنون", testiTitle:"كلمة من أحد المقتنين",
  t1q:"«شكرًا جزيلًا على هذا العمل الفني المذهل — يصعب أن أصف بالكلمات كم يعني لي. لم تلتقطي ملامحي فقط، بل قطعةً من روحي. وكونها أول عمل لكِ حسب الطلب وأول لوحة أقتنيها على الإطلاق يجعلها أكثر خصوصية. ولو وصفتها بجملة واحدة: ستقرّبني إلى الله.»",
  t1n:"دبي",
  relatedTitle:"أعمال أخرى",
  aboutEyebrow:"الفنانة", aboutTitle:"عن صفية",
  aboutQuote:"«الفن هو ما جعلني أشعر أنني حيّة، لا مجرد موجودة.»",
  aboutP1:"صفية فتحي فنانة تعبيرية ترسم مباشرةً من مشاعرها، تاركةً غريزتها وأحاسيسها تقود كل ضربة فرشاة على الكانفاس. سواء بالفرشاة أو بيديها المجرّدتين، تدع الألوان تتصادم بحرية، ملتقطةً التعقيد الخام للتجربة الإنسانية.",
  aboutP2:"منذ الطفولة، كان الفن وسيلتها لتحويل المشاعر التي لم تُقَل إلى مشهدٍ بصري — لغةٌ ساعدتها على التعبير عمّا عجزت عنه الكلمات.",
  aboutP3:"بالنسبة لصفية، الرسم ليس عن الكمال بل عن الحقيقة؛ هو مساحةٌ تتشكّل فيها المشاعر، تدعو الناظر أن يشعر قبل أن يفكّر.",
  stOriginals:"أعمال أصلية", stMedium:"أكريليك على كانفاس", stCommissions:"نستقبل الطلبات",
  comEyebrow:"حسب الطلب", comTitle:"اطلب عملاً فنياً",
  comLead:"لوحة مرسومة لك — فكرتك، حكايتك، بريشتها. هكذا تتم العملية.",
  s1t:"تواصل", s1p:"ابعتي فكرتك عبر الفورم بالأسفل بالإيميل، أو مباشرةً في رسائل إنستغرام.",
  s2t:"الاتفاق على التفاصيل", s2p:"المقاس، الألوان، الفكرة، المدة والسعر — كله يُتّفق عليه قبل البدء.",
  s3t:"العربون", s3p:"دفعة مقدمة تؤكد طلبك وتحجز دورك.",
  s4t:"التنفيذ", s4p:"تُرسم لوحتك مع صور لمراحل العمل أولاً بأول.",
  s5t:"التسليم", s5p:"تغليف بعناية وتوصيل — أو استلام شخصي.",
  ordEyebrow:"اطلب عملك", ordTitle:"اطلب عملاً فنياً",
  ordText:"املأ التفاصيل وطلبك هيوصلني مباشرةً — أو انتقل لرسائل إنستغرام.",
  igDm:"راسلني على إنستغرام", sendEmail:"أرسل الطلب عبر الإيميل", copied:"اتنسخت الرسالة — الصقها في الشات 📋",
  lName:"الاسم", phName:"اسمك الكريم",
  lType:"نوع الطلب", lDeliver:"طريقة الاستلام",
  lCity:"المدينة / العنوان للتوصيل (اختياري)", phCity:"مثال: القاهرة — حيّ ...",
  lNotes:"التفاصيل", phNotes:"الفكرة، المقاس، الألوان، الموعد المطلوب ...",
  send:"أرسل الطلب عبر واتساب", err:"من فضلك اكتب اسمك أولاً.",
  hint:"طلبك بيوصل مباشرةً لإيميل صفية — من غير ما تحتاج تطبيق إيميل.",
  faqTitle:"أسئلة شائعة",
  q1:"كم يستغرق تنفيذ العمل حسب الطلب؟", a1:"حسب المقاس والتفاصيل، مدة التسليم تتراوح من شهر ونصف إلى ثلاثة أشهر بعد الاتفاق على الفكرة. ستعرف المدة بوضوح قبل البدء.",
  q2:"كيف يُحدَّد السعر؟", a2:"السعر يعتمد على مقاس الكانفاس وتفاصيل العمل. ابعت فكرتك وستصلك تسعيرة واضحة — بدون أي التزام.",
  q3:"هل يوجد شحن خارج مصر؟", a3:"نعم. تُغلَّف اللوحات بعناية لنقلٍ آمن. تكلفة الشحن حسب الوجهة والمقاس، ويُتّفق عليها قبل الدفع.",
  q4:"أقدر أسأل عن لوحة من المعرض؟", a4:"طبعاً — أي لوحة عليها علامة «متاحة»، راسلني على واتساب أو إنستغرام وسأشارك السعر والأبعاد الدقيقة وصوراً إضافية.",
  q5:"هل اللوحات موقّعة؟", a5:"نعم — كل عمل أصلي موقّع. ويمكن إرفاق شهادة أصالة عند الطلب.",
  footText:"للتواصل أو طلب عمل فني:",
  copy:y=>"© "+y+" صفية فتحي — جميع الأعمال محفوظة لصاحبتها",
  types:["عمل حسب الطلب","رسمة من صورة","شراء لوحة متاحة","أخرى"],
  delivers:["توصيل","استلام شخصي","ملف رقمي"],
  msg:{hi:"مرحباً صفية 🌿", intro:"أرغب في طلب عمل فني:", name:"الاسم", type:"نوع الطلب", deliver:"طريقة الاستلام", city:"المدينة/العنوان", details:"التفاصيل", piece:"اللوحة"},
  askMsg:t=>"مرحباً صفية 🌿 مهتم باللوحة «"+t+"» — ممكن أعرف السعر والتفاصيل؟",
  printMsg:t=>"مرحباً صفية 🌿 أرغب في طلب نسخة مطبوعة من لوحة «"+t+"» — ممكن أعرف المقاسات المتاحة والأسعار؟"
}
};

/* ═══ artworks data (shared) ═══ */
const ARTWORKS = [
  { id:"dreamy-forest", status:"available",
    t:{en:"Dreamy Forest", ar:"غابة الأحلام"},
    d:{en:"A glimpse into an imagined world blending reality with fantasy — a winding river through towering, whispering trees.",
       ar:"نافذة على عالمٍ متخيَّل يمزج الواقع بالخيال — نهرٌ متعرّج بين أشجارٍ شاهقةٍ هامسة."},
    story:{en:"Introducing a glimpse into an imagined world, blending reality with fantasy. Inspired by animated landscapes, this piece invites the viewer into a tranquil realm where a winding river leads through towering, whispering trees.\n\nSoft light and rich textures create an ethereal, nostalgic atmosphere, evoking wonder and serenity — an escape into a world of dreams.",
           ar:"نافذة على عالمٍ متخيَّل يمزج الواقع بالخيال. مستوحاة من مشاهد الطبيعة المتحركة، تدعو هذه اللوحة الناظر إلى عالمٍ هادئ يقوده نهرٌ متعرّج بين أشجارٍ شاهقةٍ هامسة.\n\nالضوء الناعم والملمس الغني يخلقان أجواءً أثيريةً تفيض بالحنين، تستحضر الدهشة والسكينة — هروبٌ إلى عالمٍ من الأحلام."},
    m:{en:"Acrylic on canvas", ar:"أكريليك على كانفاس"},
    s:{en:"180 × 90 cm", ar:"180 × 90 سم"} },
  { id:"burnout", status:"sold",
    t:{en:"Burnout", ar:"احتراق"},
    d:{en:"What emotional burnout feels like when it quietly takes hold — a weight you don't notice until it overwhelms you.",
       ar:"شكل الإنهاك العاطفي حين يتسلّل بهدوء — ثِقلٌ لا تلحظه حتى يطغى عليك."},
    story:{en:"A painting created to reflect what emotional burnout can feel like when it quietly takes hold.\n\nThe figure mirrors the weight of being drained — smoke rising without realizing it's burnout until it overwhelms you. It gives form to an inner struggle many experience but cannot always put into words.",
           ar:"لوحة رُسمت لتعكس شكل الإنهاك العاطفي حين يتسلّل بهدوء.\n\nالشخصية تعكس ثِقل الاستنزاف — دخانٌ يتصاعد دون أن تدرك أنه الاحتراق حتى يطغى عليك. تمنح شكلاً لصراعٍ داخلي يعيشه كثيرون ولا يجدون له كلمات."},
    m:{en:"Acrylic and collage on canvas", ar:"أكريليك وكولاج على كانفاس"},
    s:{en:"90 × 60 cm", ar:"90 × 60 سم"} },
  { id:"hope", status:"sold", commissioned:true,
    t:{en:"Hope", ar:"أمل"},
    d:{en:"In a dark world, a sunflower burns out yet still shines near the sun — even in our struggles, there is always a light to be found.",
       ar:"في عالمٍ مظلم، عبّاد شمسٍ يحترق لكنه ما يزال يضيء قرب الشمس — حتى في الضيق، ثمة نورٌ يُوجَد."},
    story:{en:"This painting captures the delicate balance of both joy and sorrow.\n\nIn a fictional dark-themed world, the sunflower is burning out yet still shines brightly near the sun.\n\nIt's a reminder that even in our struggles, there's always a light to be found — only you will find it, not anyone else.",
           ar:"تلتقط هذه اللوحة التوازن الدقيق بين الفرح والحزن.\n\nفي عالمٍ خياليٍّ مظلم، يحترق عبّاد الشمس لكنه ما يزال يسطع قرب الشمس.\n\nإنها تذكيرٌ بأنه حتى في أصعب لحظاتنا ثمة نورٌ يُوجَد — لكنك وحدك من سيجده، لا أحد سواك."},
    m:{en:"Acrylic on canvas", ar:"أكريليك على كانفاس"},
    s:{en:"100 × 100 cm", ar:"100 × 100 سم"} },
  { id:"speechless-emotions", status:"sold",
    t:{en:"Speechless Emotions", ar:"مشاعر بلا كلام"},
    d:{en:"Born from the exhaustion of speaking without being heard — only the eyes remain to tell the story.",
       ar:"وُلدت من إرهاق الكلام دون أن يسمعك أحد — لم يبقَ سوى العينين لتحكيا."},
    story:{en:"A painting born from exhaustion — the kind that comes from speaking without being heard.\n\nSpeechless Emotions captures the moment words fail, leaving only the eyes to tell the story. Stripped of ears to listen, the figure exists in silence, surrounded by emptiness.\n\nThe blank space mirrors the feeling of isolation, while the eyes hold everything unsaid — pain, longing, and the weight of being unheard.",
           ar:"لوحة وُلدت من الإرهاق — ذاك الذي يأتي من الكلام دون أن يسمعك أحد.\n\nتلتقط «مشاعر بلا كلام» اللحظة التي تخذلك فيها الكلمات، فلا يبقى سوى العينين لتحكيا. مجرّدةً من آذانٍ تُصغي، تعيش الشخصية في صمتٍ يحيط به الفراغ.\n\nالمساحة الخالية تعكس شعور العزلة، بينما تحمل العينان كل ما لم يُقَل — ألمًا وشوقًا وثِقل ألّا يسمعك أحد."},
    m:{en:"Acrylic on canvas", ar:"أكريليك على كانفاس"},
    s:{en:"120 × 60 cm", ar:"120 × 60 سم"} },
  { id:"fear", status:"available",
    t:{en:"Fear", ar:"خوف"},
    d:{en:"The constant feeling of being trapped — tied with ropes, unable to speak for yourself or ask for help.",
       ar:"شعورٌ دائم بالحصار — مقيَّدٌ بالحبال، لا تستطيع الكلام عن نفسك ولا طلب النجدة."},
    story:{en:"Representing the emotion of FEAR and how it slowly consumes us every single day. I painted this piece to visualize a very real emotion that many people feel every day but can't express.\n\nIt is that constant feeling of being trapped, as if I'm tied with ropes all over my body. I can't speak for myself, and I can't ask for help. My mouth and hands are both tied.\n\nAfraid of being judged, of being misunderstood, afraid of the unknown, of war, of evil, and afraid of not finding comfort, passion, or even love.\n\nLiving in a world full of cruelty and anger can make you feel stuck and overwhelmed.",
           ar:"تجسّد اللوحة شعور الخوف وكيف يلتهمنا ببطء كل يوم. رسمتُ هذا العمل لأصوّر إحساسًا حقيقيًا يعيشه كثيرون يوميًا ولا يستطيعون التعبير عنه.\n\nإنه ذلك الشعور الدائم بالحصار، كأنني مقيَّدة بالحبال في كل جسدي؛ لا أستطيع الكلام عن نفسي ولا طلب النجدة — فمي ويداي مقيّدان.\n\nخوفٌ من الحكم عليّ، من سوء الفهم، من المجهول، من الحرب، من الشر، ومن ألّا أجد الراحة أو الشغف أو حتى الحب.\n\nالعيش في عالمٍ مليء بالقسوة والغضب قد يجعلك تشعر أنك عالقٌ ومُثقَل."},
    m:{en:"Acrylic on canvas", ar:"أكريليك على كانفاس"},
    s:{en:"180 × 90 cm", ar:"180 × 90 سم"} },
  { id:"finding-your-true-north", status:"available",
    t:{en:"Finding Your True North", ar:"بوصلتك الحقيقية"},
    d:{en:"Faceless forms and the silent pull of the crowd — are you walking toward your own truth, or merely led by the herd?",
       ar:"أشكالٌ بلا ملامح وجاذبية القطيع الصامتة — أتمشي نحو حقيقتك، أم يقودك القطيع؟"},
    story:{en:"Are you leading your own path, or just following the herd?\n\nThis painting captures the silent pull of the crowd, exploring the concept of Herd Mentality. The faceless forms symbolize the loss of individuality in the pursuit of belonging.\n\nThrough light and shadow, the painting asks: are you walking toward your own truth, or are you merely being led by the herd?",
           ar:"هل تقود طريقك بنفسك، أم تتبع القطيع فحسب؟\n\nتلتقط هذه اللوحة الجاذبية الصامتة للجموع، شارحةً مفهوم «عقلية القطيع». الأشكال بلا ملامح ترمز لفقدان الفردية في سبيل الانتماء.\n\nوعبر الضوء والظل تسأل اللوحة: أتمشي نحو حقيقتك، أم أن القطيع يقودك؟"},
    m:{en:"Acrylic and collage on canvas", ar:"أكريليك وكولاج على كانفاس"},
    s:{en:"35 × 50 cm", ar:"35 × 50 سم"} },
  { id:"freedom", status:"sold",
    t:{en:"Freedom", ar:"حرية"},
    d:{en:"A crow — a reflection of the artist — breaking free from the chaos below, rising from darkness toward the light.",
       ar:"غرابٌ — انعكاسٌ للفنانة — يتحرّر من الفوضى، صاعدًا من العتمة نحو النور."},
    story:{en:"When was the last time you truly felt free? Free from burdens, expectations, and the weight of the world.\n\nFreedom was created during a time of intense pressure and overwhelming emotions. At its heart is a crow — a reflection of myself — breaking free from the chaos below. Rising from the depths of darkness, it spreads its wings, escaping the weight of burdens and soaring toward the light.\n\nThe contrast between the stormy, dripping textures and the golden glow symbolizes struggle and liberation.\n\nThis painting is not just about escape; it is a testament to resilience, transformation, and the courage to claim one's own freedom.",
           ar:"متى شعرتَ بالحرية حقًا آخر مرة؟ حريةٌ من الأعباء والتوقعات وثِقل العالم.\n\nوُلدت «حرية» في فترةٍ من الضغط الشديد والمشاعر الطاغية. في قلبها غرابٌ — انعكاسٌ لذاتي — يتحرّر من الفوضى في الأسفل. صاعدًا من أعماق الظلام، يفرد جناحيه هاربًا من ثِقل الأعباء محلّقًا نحو النور.\n\nالتباين بين الملمس العاصف المتساقط والتوهّج الذهبي يرمز للصراع والانعتاق.\n\nهذه اللوحة ليست عن الهروب فحسب؛ إنها شهادةٌ على الصمود والتحوّل وشجاعة انتزاع المرء حريتَه."},
    m:{en:"Acrylic and collage on canvas", ar:"أكريليك وكولاج على كانفاس"},
    s:{en:"120 × 80 cm", ar:"120 × 80 سم"} },
  { id:"trapped-in-silence", status:"available",
    t:{en:"Trapped in Silence", ar:"حبيس الصمت"},
    d:{en:"A personal story — hands covering the face, only the eyes left to speak: sometimes words just aren't enough.",
       ar:"قصةٌ شخصية — يدان تحجبان الوجه ولم يبقَ سوى العينين: أحيانًا لا تكفي الكلمات."},
    story:{en:"This special art piece expresses a personal story.\n\nIt shows the frustration of not being understood, of being continuously bullied, facing harassment, and being in a place or situation you're not meant to face. It reflects seeing the wrong things happen while being unable to speak for yourself.\n\nThe hands covering the face, leaving only the eyes to express everything, say it all: sometimes words just aren't enough.",
           ar:"عملٌ فنيٌّ خاص يعبّر عن قصةٍ شخصية.\n\nيُظهر إحباط ألّا يفهمك أحد، والتعرّض المستمر للتنمّر والمضايقات، والوجود في مكانٍ أو موقفٍ لم يُقدَّر لك مواجهته. يعكس رؤية الأخطاء تحدث بينما أنت عاجزٌ عن الدفاع عن نفسك.\n\nاليدان اللتان تحجبان الوجه، تاركتين للعينين وحدهما أن تعبّرا، تقولان كل شيء: أحيانًا لا تكفي الكلمات."},
    m:{en:"Acrylic and collage on canvas", ar:"أكريليك وكولاج على كانفاس"},
    s:{en:"160 × 80 cm", ar:"160 × 80 سم"} },
  { id:"memories", status:"available",
    t:{en:"Memories", ar:"ذكريات"},
    d:{en:"The way we remember and forget people — some figures stay clear, while others blur into the past.",
       ar:"طريقة تذكّرنا للناس ونسياننا لهم — بعض الوجوه تبقى واضحة، وأخرى تذوب في الماضي."},
    story:{en:"People come and go — some stay in our minds forever, while others fade away.\n\nThis painting reflects the way we remember and forget people throughout our lives. Some figures remain clear, while others blur into the past, symbolizing how memories shift over time.\n\nIt's a reminder of the fleeting nature of human connections: some leave a lasting mark, while others quietly disappear.",
           ar:"يأتي الناس ويرحلون — بعضهم يبقى في أذهاننا للأبد، وآخرون يتلاشون.\n\nتعكس هذه اللوحة طريقة تذكّرنا ونسياننا للناس على مدار حياتنا. بعض الوجوه تظل واضحة بينما تذوب أخرى في الماضي، في رمزيةٍ لتبدّل الذكريات مع الوقت.\n\nتذكيرٌ بهشاشة الروابط الإنسانية: بعضها يترك أثرًا باقيًا، وبعضها يختفي بصمت."},
    m:{en:"Acrylic and collage on canvas", ar:"أكريليك وكولاج على كانفاس"},
    s:{en:"50 × 50 cm", ar:"50 × 50 سم"} },
].map(a => (a.img="/images/"+a.id+".webp", a.thumb="/images/"+a.id+"-thumb.webp", a));

/* ═══ engine ═══ */
const $  = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
function readPref(key){ try { return localStorage.getItem(key); } catch { return null; } }
function writePref(key,value){ try { localStorage.setItem(key,value); } catch {} }
let lang = document.documentElement.lang==="ar" ? "ar" : "en";   // each page is written in one language; /ar/ holds the Arabic copies

function setLang(L){
  lang = L; writePref("sf-lang", L);
  const t = I18N[L];
  document.documentElement.lang = L;
  document.documentElement.dir  = t.dir;
  $$("[data-k]").forEach(el => { const k = el.dataset.k; if (t[k] !== undefined) el.textContent = t[k]; });
  $$("[data-kph]").forEach(el => { const k = el.dataset.kph; if (t[k] !== undefined) el.placeholder = t[k]; });
  $$(".lang").forEach(b => b.textContent = t.toggle);
  const cp = $("#copy"); if (cp) cp.textContent = t.copy(new Date().getFullYear());
  // artwork-driven text
  $$("[data-art-title]").forEach(el => { const a = ARTWORKS.find(x=>x.id===el.dataset.artTitle); if(a) el.textContent = a.t[L]; });
  $$("[data-art-desc]").forEach(el => { const a = ARTWORKS.find(x=>x.id===el.dataset.artDesc); if(a) el.textContent = a.d[L]; });
  $$("[data-art-story]").forEach(el => { const a = ARTWORKS.find(x=>x.id===el.dataset.artStory); if(a) el.textContent = a.story[L]; });
  $$("[data-art-size]").forEach(el => { const a = ARTWORKS.find(x=>x.id===el.dataset.artSize); if(a) el.textContent = a.s[L]; });
  $$("[data-art-medium]").forEach(el => { const a = ARTWORKS.find(x=>x.id===el.dataset.artMedium); if(a) el.textContent = a.m[L]; });
  $$("[data-art-status]").forEach(el => {
    const a = ARTWORKS.find(x=>x.id===el.dataset.artStatus); if(!a) return;
    el.textContent = t[a.status==="available"?"available":"sold"];
    if(el.classList.contains("badge")){ el.classList.toggle("av",a.status==="available"); el.classList.toggle("sold",a.status!=="available"); }
  });
  // form selects
  const ft = $("#f-type"), fd = $("#f-deliver");
  if (ft) fillSelect(ft, t.types);
  if (fd) fillSelect(fd, t.delivers);
  $$('[data-ka]').forEach(el => el.setAttribute('aria-label',t[el.dataset.ka]));
  $$('.lang').forEach(b=>b.setAttribute('aria-label', t.langLabel));
  $$('.th').forEach((b,i)=>b.setAttribute('aria-label',t.photoLabel+' '+(i+1)));
  $$('img[data-art-alt]').forEach(im=>{ const a=ARTWORKS.find(x=>x.id===im.dataset.artAlt); if(a) im.alt=a.t[L]+(L==='ar'?' — لوحة لصفية فتحي':' — painting by Safiyah Fathy'); });
  document.dispatchEvent(new CustomEvent("langchange",{detail:L}));
}
function fillSelect(sel, opts){
  const idx = sel.selectedIndex < 0 ? 0 : sel.selectedIndex;
  sel.innerHTML = "";
  opts.forEach(o => { const op=document.createElement("option"); op.textContent=o; sel.append(op); });
  sel.selectedIndex = Math.min(idx, opts.length-1);
}

/* ═══ wiring on load ═══ */
document.addEventListener("DOMContentLoaded", () => {
  // theme button: overrides the device setting for this visit; the device setting wins again on change
  const darkMQ=matchMedia('(prefers-color-scheme: dark)');
  const SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19"/></svg>';
  const MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 13.2A8.2 8.2 0 1 1 10.8 4 6.6 6.6 0 0 0 20 13.2z"/></svg>';
  function applyTheme(t){
    document.documentElement.dataset.theme=t;
    $$('.theme').forEach(b=>{b.innerHTML=t==='dark'?SUN:MOON;b.setAttribute('aria-pressed',String(t==='dark'));});
  }
  $$('.theme').forEach(b=>b.addEventListener('click',()=>{
    const t=document.documentElement.dataset.theme==='dark'?'light':'dark';
    try{ t===(darkMQ.matches?'dark':'light') ? sessionStorage.removeItem('sf-theme-visit') : sessionStorage.setItem('sf-theme-visit',t); }catch{}
    applyTheme(t);
  }));
  const onDevice=()=>{ try{sessionStorage.removeItem('sf-theme-visit');}catch{} applyTheme(darkMQ.matches?'dark':'light'); };
  darkMQ.addEventListener ? darkMQ.addEventListener('change',onDevice) : darkMQ.addListener(onDevice);
  applyTheme(document.documentElement.dataset.theme);

  // language button

  // whatsapp links
  $$(".wa-link").forEach(a => a.href = "https://wa.me/" + WHATSAPP);

  function updateContactLinks(){
    for(const a of $$('[data-ask],[data-printask]')){
      const isPrint=a.hasAttribute('data-printask');
      const art=ARTWORKS.find(x=>x.id===(isPrint?a.dataset.printask:a.dataset.ask));
      const message=I18N[lang][isPrint?'printMsg':'askMsg'](art?.t[lang]||'');
      a.href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(message);
    }
  }
  document.addEventListener('langchange',updateContactLinks);

  // helpers: compose form message / copy to clipboard / toast
  function buildFormMsg(){
    const M=I18N[lang].msg;
    let msg=M.hi+"\n"+M.intro+"\n\n";
    const name=($("#f-name")?.value||"").trim();
    if(name) msg+="• "+M.name+": "+name+"\n";
    const contact=($("#f-contact")?.value||"").trim();
    if(contact) msg+="• "+(lang==="ar"?"التواصل":"Contact")+": "+contact+"\n";
    if($("#f-type"))    msg+="• "+M.type+": "+$("#f-type").value+"\n";
    if($("#f-deliver")) msg+="• "+M.deliver+": "+$("#f-deliver").value+"\n";
    const city=($("#f-city")?.value||"").trim(), notes=($("#f-notes")?.value||"").trim();
    if(city)  msg+="• "+M.city+": "+city+"\n";
    if(notes) msg+="• "+M.details+": "+notes+"\n";
    return msg;
  }
  function toast(text){
    let t=$(".toast");
    if(!t){ t=document.createElement("div"); t.className="toast"; t.setAttribute("role","status"); document.body.append(t); }
    t.textContent=text; t.classList.add("show");
    clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove("show"), 3200);
  }
  async function copyText(text){
    try{ await navigator.clipboard.writeText(text); return true; }
    catch(e){
      try{
        const ta=document.createElement("textarea"); ta.value=text; ta.style.position="fixed"; ta.style.opacity="0";
        document.body.append(ta); ta.select(); const ok=document.execCommand("copy"); ta.remove(); return ok;
      }catch(e2){ return false; }
    }
  }

  // Native links open synchronously; copying is optional and never blocks navigation.
  async function copyOrShow(message,success){
    if(await copyText(message)) toast(success);
    else window.prompt(I18N[lang].copyFailed,message);
  }
  $$('[data-igsend]').forEach(a=>a.addEventListener('click',()=>{
    if($('#f-name')?.value.trim()) copyOrShow(buildFormMsg(),I18N[lang].copied);
  }));
  $$('[data-igask]').forEach(a=>a.addEventListener('click',()=>{
    const art=ARTWORKS.find(x=>x.id===a.dataset.igask);
    copyOrShow(I18N[lang].askMsg(art?.t[lang]||''),I18N[lang].copied);
  }));
  $$('[data-share]').forEach(btn=>btn.addEventListener('click',async()=>{
    const url=location.href;
    if(navigator.share){ try { await navigator.share({title:document.title,url}); return; } catch(e){ if(e.name==='AbortError') return; } }
    await copyOrShow(url,I18N[lang].linkCopied);
  }));
  const form=$('#commissionForm');
  if(form){
    const nameEl=$('#f-name'),contactEl=$('#f-contact'),err=$('#formErr');
    const sendBtn=$('#sendBtn'),done=$('#formDone'),fail=$('#formFail'),failText=$('#formFailText'),failMail=$('#failMail');
    const started=Date.now();
    let photo=null;  // {data: base64 JPEG, kb}
    const photoIn=$('#f-photo'), prev=$('#photoPreview');
    function clearPhoto(){ photo=null; if(photoIn) photoIn.value=''; if(prev) prev.hidden=true; }
    // Shrink to at most 2000px and ~3 MB on the device, as JPEG (also turns iPhone HEIC into JPEG).
    async function prepPhoto(file){
      if(file.size>25*1024*1024){ toast(I18N[lang].photoBig); return clearPhoto(); }
      const url=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(file);});
      const img=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url;});
      const k=Math.min(1,2000/Math.max(img.naturalWidth,img.naturalHeight));
      const c=document.createElement('canvas'); c.width=Math.round(img.naturalWidth*k); c.height=Math.round(img.naturalHeight*k);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      let q=.85,out=c.toDataURL('image/jpeg',q);
      while(out.length>4_000_000&&q>.4){q-=.15;out=c.toDataURL('image/jpeg',q);}
      photo={data:out.split(',')[1],kb:Math.round(out.length*.75/1024)};
      $('#photoImg').src=out; $('#photoInfo').textContent=file.name.slice(0,40)+' · '+photo.kb+' KB'; prev.hidden=false;
    }
    photoIn?.addEventListener('change',async()=>{
      const f=photoIn.files[0]; if(!f) return clearPhoto();
      try{ await prepPhoto(f); }catch{ toast(I18N[lang].photoErr); clearPhoto(); }
    });
    $('#photoRemove')?.addEventListener('click',clearPhoto);
    const contactOk=v=>/^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/.test(v)||/^\+?[\d\s\-()]{7,20}$/.test(v);
    function showErr(el,key){
      err.textContent=I18N[lang][key]; err.classList.add('show');
      el.setAttribute('aria-invalid','true'); el.focus(); return false;
    }
    function validate(needContact){
      err.classList.remove('show'); nameEl.removeAttribute('aria-invalid'); contactEl?.removeAttribute('aria-invalid');
      if(!nameEl.value.trim()) return showErr(nameEl,'err');
      if(needContact && contactEl && !contactOk(contactEl.value.trim())) return showErr(contactEl,'errContact');
      return true;
    }
    [nameEl,contactEl].forEach(el=>el?.addEventListener('input',()=>{err.classList.remove('show');el.removeAttribute('aria-invalid');}));
    const mailtoHref=()=>'mailto:'+EMAIL+'?subject='+encodeURIComponent((lang==='ar'?'طلب عمل فني — ':'Commission request — ')+nameEl.value.trim())+'&body='+encodeURIComponent(buildFormMsg());
    function setBusy(b){
      sendBtn.disabled=b; sendBtn.setAttribute('aria-busy',String(b));
      sendBtn.querySelector('[data-k]').textContent=I18N[lang][b?'sending':'sendRequest'];
    }
    form.addEventListener('submit',async e=>{
      e.preventDefault(); fail.hidden=true;
      if(!validate(true)) return;
      setBusy(true);
      let status=0;
      try{
        const res=await fetch('/api/commission',{method:'POST',headers:{'content-type':'application/json'},
          body:JSON.stringify({name:nameEl.value,contact:contactEl.value,type:$('#f-type').value,deliver:$('#f-deliver').value,
            city:$('#f-city').value,notes:$('#f-notes').value,lang,started,website:$('#f-website')?.value||'',photo:photo?{data:photo.data}:undefined})});
        status=res.status;
      }catch{ status=0; }
      setBusy(false);
      if(status===503&&!photo){ location.href=mailtoHref(); return; } // email service not set up yet: open the visitor's email app as before
      if(status===200){
        form.classList.add('is-done'); done.hidden=false; done.focus();
      }else{
        failText.textContent=I18N[lang][status===429?'failRate':(photo?'failPhoto':'failGeneric')];
        failMail.href=mailtoHref(); fail.hidden=false;
      }
    });
    $('#formAgain')?.addEventListener('click',()=>{
      form.reset(); clearPhoto(); form.classList.remove('is-done'); done.hidden=true; nameEl.focus();
    });
    $('#copyRequest').addEventListener('click',()=>{if(validate()) copyOrShow(buildFormMsg(),I18N[lang].copyRequestOk);});
  }

  // Filter and search without reloading the collection.
  const filters=$('#galleryFilters');
  if(filters){
    filters.hidden=false;
    let selected='all';
    const cards=[...$$('#galleryGrid .card')], search=$('#gallerySearch');
    function renderGallery(){
      const q=search.value.trim().toLocaleLowerCase(); let count=0;
      cards.forEach(card=>{
        const a=ARTWORKS.find(x=>x.id===card.dataset.artId);
        const hay=a?[a.t.en,a.t.ar,a.d.en,a.d.ar,a.story.en,a.story.ar,a.m.en,a.m.ar].join(' ').toLocaleLowerCase():'';
        const visible=!!a&&(selected==='all'||a.status===selected)&&(!q||hay.includes(q));
        card.hidden=!visible; if(visible) count++;
      });
      $('#galleryCount').textContent=I18N[lang].filterCount.replace('{n}',count).replace('{total}',cards.length);
      $('#galleryEmpty').hidden=count!==0;
    }
    $$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
      selected=b.dataset.filter; $$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); renderGallery();
    }));
    search.addEventListener('input',renderGallery); document.addEventListener('langchange',renderGallery);
  }

  // Load selected image before switching; ignore stale rapid selections.
  const mainArt=$('#mainArt');
  if(mainArt){
    let sequence=0;
    $$('.thumbs .th').forEach(btn=>btn.addEventListener('click',()=>{
      const token=++sequence, preload=new Image();
      if(btn.classList.contains('active')) return;
      preload.onload=()=>{
        if(token!==sequence) return;
        mainArt.width=preload.naturalWidth; mainArt.height=preload.naturalHeight; mainArt.src=btn.dataset.src;
        $$('.thumbs .th').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});
      };
      preload.onerror=()=>{if(token===sequence) toast(lang==='ar'?'تعذّر تحميل الصورة':'Could not load image');};
      preload.src=btn.dataset.src;
    }));
  }

  // zoomable lightbox (artwork pages): wheel / pinch to zoom, drag to pan, double-click toggles
  const lbTrigger = $("[data-zoom]");
  if (lbTrigger){
    const lb=document.createElement('dialog'); lb.className='lb'; lb.setAttribute('aria-label','Enlarge artwork'); lb.dataset.ka='zoomLabel';
    const im=document.createElement('img'); im.className='zoomable';
    const tools=document.createElement('div'); tools.className='lb-tools';
    const controls=[['zoomOut','−'],['zoomIn','+'],['zoomReset','1:1'],['closeLabel','×']];
    const buttons=controls.map(([key,label])=>{const b=document.createElement('button');b.type='button';b.dataset.ka=key;b.textContent=label;tools.append(b);return b;});
    lb.append(im,tools); document.body.append(lb);
    let sc=1, tx=0, ty=0;
    const apply=()=>{ const maxX=Math.max(0,(im.offsetWidth*sc-lb.clientWidth)/2+40), maxY=Math.max(0,(im.offsetHeight*sc-lb.clientHeight)/2+40); tx=Math.max(-maxX,Math.min(maxX,tx)); ty=Math.max(-maxY,Math.min(maxY,ty)); im.style.transform=`translate(${tx}px,${ty}px) scale(${sc})`; im.classList.toggle("zoomed", sc>1.02); };
    const reset=()=>{ sc=1; tx=0; ty=0; apply(); };
    const clampZ=v=>Math.min(4, Math.max(1, v));
    function zoomAt(cx, cy, factor){
      const ns = clampZ(sc*factor); const r = ns/sc;
      tx = cx - r*(cx - tx); ty = cy - r*(cy - ty); sc = ns;
      if (sc <= 1.02){ tx=0; ty=0; sc=1; }
      apply();
    }
    lbTrigger.addEventListener('click',()=>{const source=lbTrigger.querySelector('img'); im.src=source.src; im.alt=source.alt; lb.showModal(); reset(); document.body.style.overflow='hidden'; buttons[3].focus();});
    const close=()=>{if(lb.open) lb.close();};
    lb.addEventListener('close',()=>{document.body.style.overflow='';lbTrigger.focus();});
    lb.addEventListener('click',e=>{if(e.target===lb) close();});
    buttons[0].addEventListener('click',()=>zoomAt(0,0,0.8));
    buttons[1].addEventListener('click',()=>zoomAt(0,0,1.25));
    buttons[2].addEventListener('click',reset); buttons[3].addEventListener('click',close);
    lb.addEventListener("wheel",e=>{
      if(e.target!==im) return;
      e.preventDefault();
      const rect=im.getBoundingClientRect();
      zoomAt(e.clientX-rect.left-rect.width/2+tx, e.clientY-rect.top-rect.height/2+ty, e.deltaY<0?1.18:0.85);
    },{passive:false});
    im.addEventListener("dblclick",e=>{
      e.preventDefault();
      if(sc>1.02) reset(); else zoomAt(0,0,2.2);
    });
    // drag to pan + two-finger pinch
    const pts=new Map(); let lastDist=0, dragging=false, sx=0, sy=0, stx=0, sty=0;
    im.addEventListener("pointerdown",e=>{
      e.preventDefault(); im.setPointerCapture(e.pointerId);
      pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(pts.size===1 && sc>1.02){ dragging=true; sx=e.clientX; sy=e.clientY; stx=tx; sty=ty; }
      if(pts.size===2){ dragging=false; const a=[...pts.values()]; lastDist=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y); }
    });
    im.addEventListener("pointermove",e=>{
      if(!pts.has(e.pointerId)) return;
      pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(pts.size===2){
        const a=[...pts.values()]; const d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
        if(lastDist>0) zoomAt(0,0,d/lastDist);
        lastDist=d;
      } else if(dragging){
        tx=stx+(e.clientX-sx); ty=sty+(e.clientY-sy); apply();
      }
    });
    const upP=e=>{ pts.delete(e.pointerId); dragging=false; lastDist=0; };
    im.addEventListener("pointerup",upP); im.addEventListener("pointercancel",upP);
  }

  // Featured slider: advances every 3s and loops. Arrows, drag, hover or keyboard focus
  // pause it; it resumes on its own after 9s of no interaction.
  const ft=$('#featTrack');
  if(ft){
    const prev=$('#featPrev'),next=$('#featNext');
    const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step=()=>ft.querySelector('.card').getBoundingClientRect().width+parseFloat(getComputedStyle(ft).gap||0);
    const atEnd=()=>ft.scrollLeft+ft.clientWidth>=ft.scrollWidth-8;
    const go=left=>ft.scrollTo({left,behavior:reduce()?'instant':'smooth'});
    const advance=()=>atEnd()?go(0):go(ft.scrollLeft+step());
    function sync(){prev.disabled=ft.scrollLeft<=2;next.disabled=false;}
    let timer=null,resumeT=null,hovering=false,focused=false,manualUntil=0;
    const start=()=>{if(!timer&&!hovering&&!focused&&!document.hidden&&Date.now()>=manualUntil) timer=setInterval(advance,3000);};
    const stop=()=>{clearInterval(timer);timer=null;};
    const pauseThenResume=()=>{stop();manualUntil=Date.now()+9000;clearTimeout(resumeT);resumeT=setTimeout(start,9050);};
    prev.addEventListener('click',()=>{pauseThenResume();go(ft.scrollLeft-step());});
    next.addEventListener('click',()=>{pauseThenResume();advance();});
    const car=ft.closest('.carousel');
    if(matchMedia('(hover: hover)').matches){
      car.addEventListener('mouseenter',()=>{hovering=true;stop();});
      car.addEventListener('mouseleave',()=>{hovering=false;start();});
    }
    car.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){focused=true;stop();}}); // keyboard focus only, not mouse clicks
    car.addEventListener('focusout',e=>{if(!car.contains(e.relatedTarget)){focused=false;pauseThenResume();}});
    let down=false,sx=0,sl=0;
    ft.addEventListener('pointerdown',e=>{down=true;sx=e.clientX;sl=ft.scrollLeft;});
    ft.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>8){ft.classList.add('dragging');ft.scrollLeft=sl-dx;pauseThenResume();}});
    const up=()=>{down=false;ft.classList.remove('dragging');};
    ft.addEventListener('pointerup',up);ft.addEventListener('pointercancel',up);
    ft.addEventListener('touchstart',pauseThenResume,{passive:true});
    document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
    ft.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',sync);sync();
    start();
  }

  // Hero image sizes: each phone downloads the smallest version that is still sharp on its screen.
  const HERO={"fear":{"ratio":0.5021,"srcset":"/images/hero/fear-600.webp 301w, /images/hero/fear-1000.webp 502w, /images/fear.webp 703w"},"dreamy-forest":{"ratio":0.6371,"srcset":"/images/hero/dreamy-forest-600.webp 382w, /images/hero/dreamy-forest-1000.webp 637w, /images/dreamy-forest.webp 892w"},"finding-your-true-north":{"ratio":1.4085,"srcset":"/images/hero/finding-your-true-north-600.webp 845w, /images/finding-your-true-north.webp 1400w"},"trapped-in-silence":{"ratio":0.6693,"srcset":"/images/hero/trapped-in-silence-600.webp 402w, /images/hero/trapped-in-silence-1000.webp 669w, /images/trapped-in-silence.webp 937w"},"memories":{"ratio":0.9977,"srcset":"/images/hero/memories-600.webp 599w, /images/hero/memories-1000.webp 998w, /images/memories.webp 1277w"}};
  // Hero: cross-fades between the available originals every 5s. Sold works drop out
  // automatically (from ARTWORKS status). Hover or a hidden tab pauses it.
  const stage=$('#heroStage');
  if(stage){
    const link=stage.closest('a'), titleEl=$('#heroTitle');
    const first=stage.querySelector('img');
    const ids=ARTWORKS.filter(a=>a.status==='available').map(a=>a.id);
    const order=[first.dataset.id,...ids.filter(id=>id!==first.dataset.id)].filter(id=>ids.includes(id)||id===first.dataset.id);
    const imgs={[first.dataset.id]:first};
    let idx=0,timer=null,hovering=false;
    function imgFor(id){
      if(imgs[id]) return imgs[id];
      const a=ARTWORKS.find(x=>x.id===id), im=new Image();
      im.decoding='async'; im.dataset.id=id; im.dataset.artAlt=id;
      im.alt=a.t[lang]+(lang==='ar'?' — لوحة لصفية فتحي':' — painting by Safiyah Fathy');
      const hs=HERO[id];
      if(hs){ im.sizes=Math.round(Math.min(stage.clientHeight*hs.ratio,stage.clientWidth))+'px'; im.srcset=hs.srcset; }
      im.src=a.img; stage.append(im); imgs[id]=im; return im;
    }
    function show(id){
      const next=imgFor(id), swap=()=>{
        Object.values(imgs).forEach(im=>im.classList.toggle('on',im===next));
        link.href='artwork-'+id;
        titleEl.dataset.artTitle=id; titleEl.textContent=ARTWORKS.find(x=>x.id===id).t[lang];
      };
      next.complete&&next.naturalWidth ? swap() : next.addEventListener('load',swap,{once:true});
    }
    const tick=()=>{ idx=(idx+1)%order.length; show(order[idx]); imgFor(order[(idx+1)%order.length]); };
    const start=()=>{ if(!timer&&!hovering&&!document.hidden&&order.length>1) timer=setInterval(tick,5000); };
    const stop=()=>{ clearInterval(timer); timer=null; };
    if(matchMedia('(hover: hover)').matches){
      link.addEventListener('mouseenter',()=>{hovering=true;stop();});
      link.addEventListener('mouseleave',()=>{hovering=false;start();});
    }
    document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
    const begin=()=>{ if(order[1]) imgFor(order[1]); start(); };   // fetch the next painting only after the page has loaded
    document.readyState==='complete' ? begin() : window.addEventListener('load',begin,{once:true});
  }

  // Soft fade-in as sections scroll into view (skipped when the visitor prefers reduced motion).
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
    const targets=$$('.card,.step,.tcard,.faq details,.detail .info,.detail .artcol,.about .portrait,.about .bio,.story-text,.sec-head,.hero > div');
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    targets.forEach(el=>{
      const sibs=[...el.parentElement.children].filter(c=>c.matches('.card,.step,.tcard'));
      const i=sibs.indexOf(el); if(i>0) el.style.transitionDelay=(Math.min(i,6)*70)+'ms';
      el.classList.add('rv'); io.observe(el);
    });
  }

  setLang(lang);
});
