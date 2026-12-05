/* =========================================================
   ACTIVE DESIGN — main.js (shared by every page)
   - EN / AR translations + RTL
   - Footer + fixed social rail (edit SITE below once, applies everywhere)
   - Mobile menu, scroll effects, slider, filters, lightbox, FAQ, contact form
   ========================================================= */
(function () {
    'use strict';

    /* ---------------------------------------------------------
       1) SITE SETTINGS — edit your links here (one place only)
       --------------------------------------------------------- */
    var SITE = {
        email: 'activedesigneg@gmail.com',
        phone: '+20 101 606 7555',
        phoneTel: '+201016067555',
        whatsapp: '201016067555',
        website: 'Activedesign.eg',
        websiteUrl: 'index.html',
        // TODO: replace each url with your real profile link
        social: [
            { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/search/top/?q=active%20design&__tsid__=0.6680580135344523&__epa__=SEARCH_BOX&__eps__=comet.home&__hcr__=eyJpZCI6IjEwMDA2NzA5OTY5MzQyNyIsInNvdXJjZSI6IlRZUEVBSEVBRF9QQUdFX01BUktFUiJ9' },
            { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/activedesign.eg/' },
            { id: 'whatsapp', label: 'WhatsApp', url: 'https://wa.me/201016067555' }
        ]
    };

    var T = {
    "en": {
        "active": "ACTIVE",
        "design": "DESIGN",
        "tag": "BRANDING- SOCIAL MEDIA",
        "title": "Active Design",
        "titleHome": "Active Design — Branding & Social Media",
        "titleAbout": "About — Active Design",
        "titleServices": "Services — Active Design",
        "titleProjects": "Projects — Active Design",
        "titleContact": "Contact — Active Design",
        "ariaHome": "Active Design home",
        "ariaHero": "Active Design",
        "ariaMenu": "Menu",
        "ariaNav": "Main navigation",
        "ariaSocial": "Social media",
        "ariaTop": "Back to top",
        "ariaPrev": "Previous project",
        "ariaNext": "Next project",
        "ariaClose": "Close",
        "ariaEnlarge": "Enlarge image",
        "ariaSlides": "Project slides",
        "skip": "Skip to content",
        "navHome": "Home",
        "navAbout": "About",
        "navServices": "Services",
        "navProject": "Projects",
        "navContact": "Contact",
        "railLabel": "Follow",
        "heroBadge": "Open for new projects",
        "heroTitle": "We turn ideas into brands people remember.",
        "heroSub": "Branding, social media, photography and video — everything your business needs to stand out, under one roof.",
        "heroCta1": "View our work",
        "heroCta2": "Start a project",
        "heroScroll": "Scroll",
        "chip1": "Branding",
        "chip2": "Social",
        "chip3": "Video",
        "mq1": "Branding",
        "mq2": "Social Media",
        "mq3": "Marketing",
        "mq4": "Photography",
        "mq5": "Video",
        "mq6": "Restaurants",
        "mq7": "Clinics",
        "mq8": "Real Estate",
        "aboutLabel": "About Us",
        "aboutTitle": "How do we turn visions into tangible reality?",
        "aboutText1": "We are committed to providing integrated design and advertising solutions that help companies build a strong and sustainable visual identity in the market.",
        "aboutText2": "We design with passion and innovate with intelligence to give your project a competitive edge that keeps it at the forefront.",
        "service1": "Brand Identity",
        "service2": "Social Media Design",
        "service3": "Visual Content",
        "service4": "Creative Direction",
        "aboutMore": "More about us",
        "servicesLabel": "What we do",
        "servicesTitle": "Everything your brand needs, in one place.",
        "servicesLead": "From the first sketch to the final post, one team takes care of the whole creative journey.",
        "learnMore": "Learn more",
        "allServices": "All services",
        "sv1t": "Brand Identity",
        "sv1d": "A visual identity that looks like you and sticks in people’s minds: logo, colors, typography and clear usage guidelines.",
        "sv1a": "Logo design & variations",
        "sv1b": "Color & typography system",
        "sv1c": "Brand guidelines book",
        "sv1e": "Stationery & packaging",
        "sv2t": "Social Media Design",
        "sv2d": "Scroll-stopping posts, stories and templates that keep your pages consistent and recognizable.",
        "sv2a": "Post & story design",
        "sv2b": "Reusable content templates",
        "sv2c": "Monthly content calendar",
        "sv2e": "Highlight covers & page setup",
        "sv3t": "Marketing & Ads",
        "sv3d": "Campaigns built around your goals, from strategy and messaging to ads that reach the right audience.",
        "sv3a": "Marketing strategy",
        "sv3b": "Paid social campaigns",
        "sv3c": "Audience targeting & messaging",
        "sv3e": "Performance reports",
        "sv4t": "Photography",
        "sv4d": "Food, product and brand photography with styling and lighting that makes your work look as good as it is.",
        "sv4a": "Food & restaurant shoots",
        "sv4b": "Product photography",
        "sv4c": "Brand & lifestyle shoots",
        "sv4e": "Retouching & color grading",
        "sv5t": "Video Production",
        "sv5d": "Reels, ads and brand stories — scripted, shot and edited to hold attention.",
        "sv5a": "Storytelling & scripts",
        "sv5b": "Shooting & direction",
        "sv5c": "Editing, motion & sound",
        "sv5e": "Reels, ads & brand films",
        "sv6t": "Creative Direction",
        "sv6d": "One clear creative idea across every channel, so all your content feels like one brand.",
        "sv6a": "Campaign concepts",
        "sv6b": "Art direction",
        "sv6c": "Tone of voice",
        "sv6e": "Look & feel across channels",
        "svGet": "What you get",
        "indLabel": "Who we work with",
        "indTitle": "Industries we know well.",
        "ind1": "Restaurants & cafés",
        "ind2": "Medical clinics",
        "ind3": "Real estate developers",
        "ind4": "Product brands",
        "ind5": "Startups & small businesses",
        "st1": "Featured projects",
        "st2": "Core services",
        "st3": "Languages · AR / EN",
        "st4": "Steps to launch",
        "processLabel": "How we work",
        "processTitle": "From first call to launch, in four steps.",
        "pr1t": "Discover",
        "pr1d": "We learn your business, audience and goals before touching a single pixel.",
        "pr2t": "Strategy",
        "pr2d": "We shape the idea, the message and the plan that will set you apart.",
        "pr3t": "Create",
        "pr3d": "Design, photography and video come to life, with your feedback at every step.",
        "pr4t": "Launch & grow",
        "pr4d": "We publish, measure and refine so your brand keeps growing.",
        "projectLabel": "Our Work",
        "projectTitle": "Selected projects.",
        "projectLead": "A selection of recent work across restaurants, clinics, real estate, products and video.",
        "viewAll": "View All Projects",
        "project1": "Marketing for restaurants",
        "project1desc": "From concept to plate: marketing, advertising, and professional food photography.",
        "project2": "Marketing your clinic",
        "project2desc": "Modern strategies for managing and marketing medical clinics.",
        "project3": "Video shooting",
        "project3desc": "Storytelling videos that put your brand in motion.",
        "project4": "Photographing your products",
        "project4desc": "Professional product & brand photography.",
        "project5": "Marketing your real estate projects",
        "project5desc": "Connecting your developments with the right buyers through data-driven marketing.",
        "project6": "Social media content",
        "project6desc": "Campaign visuals and posts that keep your brand consistent.",
        "fAll": "All",
        "catRestaurants": "Restaurants",
        "catClinics": "Clinics",
        "catVideo": "Video",
        "catProducts": "Products",
        "catRealestate": "Real estate",
        "catSocial": "Social media",
        "whyLabel": "Why Active Design",
        "whyTitle": "A team that works like part of yours.",
        "whyLead": "We listen first, then design. Every decision is made to make your business easier to notice, remember and choose.",
        "w1t": "Bilingual by default",
        "w1d": "Arabic and English copy and design that feel natural in both.",
        "w2t": "Industry know-how",
        "w2d": "Hands-on work with restaurants, clinics and real estate brands.",
        "w3t": "One team, one roof",
        "w3d": "Design, photo, video and ads handled together, so nothing gets lost between vendors.",
        "w4t": "Data-driven",
        "w4d": "We measure what works and keep improving it.",
        "faqLabel": "FAQ",
        "faqTitle": "Questions, answered.",
        "q1": "What services do you offer?",
        "a1": "We cover branding, social media design, marketing and ads, photography, video production and creative direction — together or one at a time.",
        "q2": "Which industries do you work with?",
        "a2": "Restaurants, medical clinics, real estate developers and product brands are part of our portfolio, and we are always happy to learn a new field.",
        "q3": "How do we get started?",
        "a3": "Send us a message by email or WhatsApp. We will talk about your goals, then propose a plan that fits your business.",
        "q4": "Can you work in Arabic and English?",
        "a4": "Yes. Every project can be delivered in Arabic, English or both.",
        "q5": "Can you handle a project end to end?",
        "a5": "Yes. From the first idea to published content and ads, we can take care of the whole journey.",
        "aboutPageTitle": "We are Active Design.",
        "aboutPageLead": "A creative studio for branding and social media that helps companies build a strong, lasting visual identity.",
        "storyLabel": "Our story",
        "storyTitle": "Design with passion. Innovate with intelligence.",
        "storyP1": "We believe good design is not decoration — it is how a business earns attention and trust.",
        "storyP2": "That is why we work as an extension of your team: we listen first, then build identities, content and campaigns that speak clearly to your audience.",
        "storyP3": "From a logo to a full digital campaign, every detail is designed to move your brand forward.",
        "missionTitle": "Our mission",
        "missionText": "To give every business a visual identity and content that make it impossible to ignore.",
        "visionTitle": "Our vision",
        "visionText": "To be the creative partner businesses trust to tell their story.",
        "valuesLabel": "What drives us",
        "valuesTitle": "Our values",
        "v1t": "Passion",
        "v1d": "We care about every detail, because details are what people remember.",
        "v2t": "Clarity",
        "v2d": "Simple ideas, clear messages, honest communication.",
        "v3t": "Intelligence",
        "v3d": "Creative choices backed by research and results.",
        "v4t": "Energy",
        "v4d": "We bring momentum to every brief and keep it moving.",
        "quoteText": "Every success has a team behind it — and we are your marketing team.",
        "quoteBy": "— Active Design",
        "contactLabel": "Get in Touch",
        "contactTitle": "Let's work together.",
        "contactLead": "Tell us about your project and we will get back to you.",
        "cEmail": "Email",
        "cPhone": "Phone & WhatsApp",
        "cWeb": "Website",
        "cSocial": "Social media",
        "formTitle": "Send us a message",
        "fName": "Your name",
        "fEmail": "Email",
        "fPhone": "Phone / WhatsApp",
        "fService": "Service needed",
        "fOpt0": "Choose a service",
        "fOptOther": "Other",
        "fMsg": "Tell us about your project",
        "fSend": "Send message",
        "fWhats": "WhatsApp",
        "fNote": "Sending opens your email app with the message ready to go.",
        "fError": "Please add your name and a short message.",
        "fMailSubject": "New project inquiry",
        "fMailName": "Name",
        "fMailEmail": "Email",
        "fMailPhone": "Phone",
        "fMailService": "Service",
        "fMailMsg": "Message",
        "fWaIntro": "Hello Active Design, I would like to talk about a project.",
        "ctaLabel": "Ready when you are",
        "ctaTitle1": "Have a project in mind?",
        "ctaTitle2": "Let’s make it unforgettable.",
        "ctaBtn": "Start a project",
        "ftBlurb": "A branding and social media studio helping businesses tell their story with clarity, energy and a distinct point of view.",
        "ftExplore": "Explore",
        "ftServices": "Services",
        "ftContact": "Get in touch",
        "ftRights": "All rights reserved.",
        "ftMade1": "Made with",
        "ftMade2": "by",
        "ftName": "Malek El Maghraby"
    },
    "ar": {
        "active": "أكتيف",
        "design": "ديزاين",
        "tag": "الهوية البصرية - وسائل التواصل",
        "title": "Active Design",
        "titleHome": "Active Design — الهوية البصرية والسوشيال ميديا",
        "titleAbout": "من نحن — Active Design",
        "titleServices": "الخدمات — Active Design",
        "titleProjects": "المشاريع — Active Design",
        "titleContact": "تواصل — Active Design",
        "ariaHome": "الصفحة الرئيسية - Active Design",
        "ariaHero": "Active Design",
        "ariaMenu": "القائمة",
        "ariaNav": "التنقل الرئيسي",
        "ariaSocial": "السوشيال ميديا",
        "ariaTop": "العودة للأعلى",
        "ariaPrev": "المشروع السابق",
        "ariaNext": "المشروع التالي",
        "ariaClose": "إغلاق",
        "ariaEnlarge": "تكبير الصورة",
        "ariaSlides": "شرائح المشاريع",
        "skip": "انتقل إلى المحتوى",
        "navHome": "الرئيسية",
        "navAbout": "من نحن",
        "navServices": "الخدمات",
        "navProject": "المشاريع",
        "navContact": "تواصل",
        "railLabel": "تابعنا",
        "heroBadge": "متاحون لمشاريع جديدة",
        "heroTitle": "نحوّل أفكارك إلى علامات لا تُنسى.",
        "heroSub": "هوية بصرية، سوشيال ميديا، تصوير وفيديو — كل ما يحتاجه مشروعك ليتميّز، تحت سقف واحد.",
        "heroCta1": "شاهد أعمالنا",
        "heroCta2": "ابدأ مشروعك",
        "heroScroll": "اسحب",
        "chip1": "هوية بصرية",
        "chip2": "سوشيال",
        "chip3": "فيديو",
        "mq1": "الهوية البصرية",
        "mq2": "وسائل التواصل",
        "mq3": "التسويق",
        "mq4": "التصوير",
        "mq5": "الفيديو",
        "mq6": "المطاعم",
        "mq7": "العيادات",
        "mq8": "العقارات",
        "aboutLabel": "من نحن",
        "aboutTitle": "كيف نحوّل الرؤى إلى واقع ملموس؟",
        "aboutText1": "نلتزم بتقديم حلول تصميم ودعاية متكاملة تساعد الشركات على بناء هوية بصرية قوية ومستدامة في السوق.",
        "aboutText2": "نصمّم بشغف، ونبتكر بذكاء، لنمنح مشروعك ميزة تنافسية تجعله يتصدّر المشهد دائمًا.",
        "service1": "الهوية البصرية",
        "service2": "تصميم وسائل التواصل",
        "service3": "المحتوى المرئي",
        "service4": "الإخراج الإبداعي",
        "aboutMore": "اعرف المزيد عنا",
        "servicesLabel": "ما نقدّمه",
        "servicesTitle": "كل ما تحتاجه علامتك في مكان واحد.",
        "servicesLead": "من أول رسمة حتى آخر بوست، فريق واحد يتولّى الرحلة الإبداعية كاملة.",
        "learnMore": "اعرف أكثر",
        "allServices": "كل الخدمات",
        "sv1t": "الهوية البصرية",
        "sv1d": "هوية بصرية تشبهك وتبقى في ذاكرة جمهورك: شعار وألوان وخطوط ودليل استخدام واضح.",
        "sv1a": "تصميم الشعار ونسخه المختلفة",
        "sv1b": "نظام الألوان والخطوط",
        "sv1c": "دليل استخدام الهوية",
        "sv1e": "المطبوعات والتغليف",
        "sv2t": "تصميم السوشيال ميديا",
        "sv2d": "بوستات وستوري تلفت الانتباه وقوالب تحافظ على اتساق صفحاتك وتميّزها.",
        "sv2a": "تصميم البوستات والستوري",
        "sv2b": "قوالب جاهزة لإعادة الاستخدام",
        "sv2c": "خطة محتوى شهرية",
        "sv2e": "أغلفة الهايلايت وتجهيز الصفحات",
        "sv3t": "التسويق والإعلانات",
        "sv3d": "حملات مبنية على أهدافك، من الاستراتيجية وصياغة الرسالة إلى إعلانات تصل للجمهور المناسب.",
        "sv3a": "استراتيجية تسويقية",
        "sv3b": "حملات إعلانية مدفوعة",
        "sv3c": "استهداف الجمهور وصياغة الرسالة",
        "sv3e": "تقارير الأداء",
        "sv4t": "التصوير الاحترافي",
        "sv4d": "تصوير أطعمة ومنتجات وعلامات تجارية بإضاءة وتنسيق يُظهر عملك بأفضل صورة.",
        "sv4a": "تصوير المطاعم والأطعمة",
        "sv4b": "تصوير المنتجات",
        "sv4c": "تصوير العلامات التجارية",
        "sv4e": "تعديل الصور وتصحيح الألوان",
        "sv5t": "إنتاج الفيديو",
        "sv5d": "ريلز وإعلانات وقصص للعلامة — من السيناريو إلى التصوير والمونتاج لتشدّ الانتباه.",
        "sv5a": "القصة والسيناريو",
        "sv5b": "التصوير والإخراج",
        "sv5c": "المونتاج والموشن والصوت",
        "sv5e": "ريلز وإعلانات وأفلام تعريفية",
        "sv6t": "الإخراج الإبداعي",
        "sv6d": "فكرة إبداعية واضحة تمتد عبر كل القنوات ليبدو كل محتواك كعلامة واحدة.",
        "sv6a": "أفكار الحملات",
        "sv6b": "التوجيه الفني",
        "sv6c": "نبرة الصوت",
        "sv6e": "الشكل العام عبر القنوات",
        "svGet": "ما ستحصل عليه",
        "indLabel": "مع من نعمل",
        "indTitle": "مجالات نعرفها جيدًا.",
        "ind1": "المطاعم والكافيهات",
        "ind2": "العيادات الطبية",
        "ind3": "المطورون العقاريون",
        "ind4": "علامات المنتجات",
        "ind5": "الشركات الناشئة والصغيرة",
        "st1": "مشاريع مختارة",
        "st2": "خدمات أساسية",
        "st3": "لغتان · عربي / إنجليزي",
        "st4": "خطوات حتى الإطلاق",
        "processLabel": "طريقة عملنا",
        "processTitle": "من أول مكالمة حتى الإطلاق في أربع خطوات.",
        "pr1t": "نفهمك",
        "pr1d": "نتعرّف على مشروعك وجمهورك وأهدافك قبل أن نبدأ أي تصميم.",
        "pr2t": "نخطّط",
        "pr2d": "نصوغ الفكرة والرسالة والخطة التي ستميّزك.",
        "pr3t": "نصمّم",
        "pr3d": "يتحوّل التصميم والتصوير والفيديو إلى واقع، بمشاركتك وملاحظاتك في كل خطوة.",
        "pr4t": "نطلق وننمو",
        "pr4d": "ننشر ونقيس ونطوّر لتواصل علامتك النمو.",
        "projectLabel": "أعمالنا",
        "projectTitle": "مشاريع مختارة.",
        "projectLead": "مختارات من أحدث أعمالنا في المطاعم والعيادات والعقارات والمنتجات والفيديو.",
        "viewAll": "عرض كل المشاريع",
        "project1": "تسويق لمطاعم",
        "project1desc": "من الفكرة إلى الطبق: تسويق، إعلانات، وتصوير احترافي للأطعمة.",
        "project2": "تسويق عيادتك",
        "project2desc": "الاستراتيجيات الحديثة لإدارة وتسويق العيادات الطبية.",
        "project3": "تصوير فيديوهات",
        "project3desc": "فيديوهات تحكي قصة علامتك وتضعها في حركة.",
        "project4": "تصوير منتجاتك",
        "project4desc": "تصوير احترافي للمنتجات والعلامات التجارية.",
        "project5": "تسويق مشاريعك العقارية",
        "project5desc": "ربط مشاريعك بالمشترين المناسبين من خلال التسويق المعتمد على البيانات.",
        "project6": "محتوى السوشيال ميديا",
        "project6desc": "تصاميم حملات وبوستات تحافظ على اتساق علامتك.",
        "fAll": "الكل",
        "catRestaurants": "مطاعم",
        "catClinics": "عيادات",
        "catVideo": "فيديو",
        "catProducts": "منتجات",
        "catRealestate": "عقارات",
        "catSocial": "سوشيال ميديا",
        "whyLabel": "لماذا أكتيف ديزاين",
        "whyTitle": "فريق يعمل كأنه جزء من فريقك.",
        "whyLead": "نستمع أولًا ثم نصمّم. كل قرار نتخذه هدفه أن يصبح مشروعك أسهل في الملاحظة والتذكّر والاختيار.",
        "w1t": "ثنائي اللغة",
        "w1d": "نصوص وتصاميم بالعربية والإنجليزية تبدو طبيعية في اللغتين.",
        "w2t": "خبرة بالمجال",
        "w2d": "عمل فعلي مع المطاعم والعيادات والعلامات العقارية.",
        "w3t": "فريق واحد",
        "w3d": "التصميم والتصوير والفيديو والإعلانات في مكان واحد، فلا يضيع شيء بين عدة جهات.",
        "w4t": "مبني على البيانات",
        "w4d": "نقيس ما ينجح ونواصل تحسينه.",
        "faqLabel": "أسئلة شائعة",
        "faqTitle": "أسئلتكم، وأجوبتنا.",
        "q1": "ما الخدمات التي تقدّمونها؟",
        "a1": "نقدّم الهوية البصرية، وتصميم السوشيال ميديا، والتسويق والإعلانات، والتصوير، وإنتاج الفيديو، والإخراج الإبداعي — معًا أو كل خدمة على حدة.",
        "q2": "ما المجالات التي تعملون بها؟",
        "a2": "المطاعم والعيادات الطبية والمطورون العقاريون وعلامات المنتجات جزء من أعمالنا، ويسعدنا دائمًا التعرّف على مجال جديد.",
        "q3": "كيف نبدأ؟",
        "a3": "راسلنا عبر البريد الإلكتروني أو واتساب. سنتحدث عن أهدافك ثم نقترح خطة تناسب مشروعك.",
        "q4": "هل تعملون بالعربية والإنجليزية؟",
        "a4": "نعم. يمكن تسليم كل مشروع بالعربية أو الإنجليزية أو بهما معًا.",
        "q5": "هل يمكنكم تنفيذ المشروع من البداية للنهاية؟",
        "a5": "نعم. من الفكرة الأولى حتى المحتوى المنشور والإعلانات، يمكننا تولّي الرحلة كاملة.",
        "aboutPageTitle": "نحن أكتيف ديزاين.",
        "aboutPageLead": "استوديو إبداعي للهوية البصرية والسوشيال ميديا، يساعد الشركات على بناء هوية بصرية قوية ومستدامة.",
        "storyLabel": "قصتنا",
        "storyTitle": "نصمّم بشغف، ونبتكر بذكاء.",
        "storyP1": "نؤمن بأن التصميم الجيد ليس زينة، بل هو الطريقة التي يكسب بها المشروع الانتباه والثقة.",
        "storyP2": "لذلك نعمل كامتداد لفريقك: نستمع أولًا، ثم نبني هوية ومحتوى وحملات تخاطب جمهورك بوضوح.",
        "storyP3": "من الشعار إلى الحملة الرقمية المتكاملة، كل تفصيلة مصمّمة لتدفع علامتك إلى الأمام.",
        "missionTitle": "مهمتنا",
        "missionText": "أن نمنح كل مشروع هوية بصرية ومحتوى يصعب تجاهلهما.",
        "visionTitle": "رؤيتنا",
        "visionText": "أن نكون الشريك الإبداعي الذي تثق به الشركات لتروي قصتها.",
        "valuesLabel": "ما يحرّكنا",
        "valuesTitle": "قيمنا",
        "v1t": "الشغف",
        "v1d": "نهتم بكل تفصيلة، فالتفاصيل هي ما يتذكره الناس.",
        "v2t": "الوضوح",
        "v2d": "أفكار بسيطة ورسائل واضحة وتواصل صادق.",
        "v3t": "الذكاء",
        "v3d": "قرارات إبداعية مدعومة بالبحث والنتائج.",
        "v4t": "الطاقة",
        "v4d": "نمنح كل مشروع زخمًا ونُبقيه في حركة.",
        "quoteText": "كل نجاح عنده فريق يسانده.. واحنا فريقك في التسويق.",
        "quoteBy": "— أكتيف ديزاين",
        "contactLabel": "تواصل معنا",
        "contactTitle": "لنعمل معًا.",
        "contactLead": "أخبرنا عن مشروعك وسنعاود التواصل معك.",
        "cEmail": "البريد الإلكتروني",
        "cPhone": "الهاتف وواتساب",
        "cWeb": "الموقع",
        "cSocial": "السوشيال ميديا",
        "formTitle": "أرسل لنا رسالة",
        "fName": "الاسم",
        "fEmail": "البريد الإلكتروني",
        "fPhone": "الهاتف / واتساب",
        "fService": "الخدمة المطلوبة",
        "fOpt0": "اختر الخدمة",
        "fOptOther": "أخرى",
        "fMsg": "حدّثنا عن مشروعك",
        "fSend": "إرسال الرسالة",
        "fWhats": "واتساب",
        "fNote": "عند الإرسال سيُفتح تطبيق البريد لديك والرسالة جاهزة.",
        "fError": "من فضلك اكتب اسمك ورسالة قصيرة.",
        "fMailSubject": "استفسار عن مشروع جديد",
        "fMailName": "الاسم",
        "fMailEmail": "البريد",
        "fMailPhone": "الهاتف",
        "fMailService": "الخدمة",
        "fMailMsg": "الرسالة",
        "fWaIntro": "مرحبًا أكتيف ديزاين، أود التحدث عن مشروع.",
        "ctaLabel": "جاهزون حين تكون جاهزًا",
        "ctaTitle1": "لديك مشروع في بالك؟",
        "ctaTitle2": "لنجعله لا يُنسى.",
        "ctaBtn": "ابدأ مشروعك",
        "ftBlurb": "استوديو للهوية البصرية والسوشيال ميديا يساعد الشركات على سرد قصتها بوضوح وطاقة وشخصية مميزة.",
        "ftExplore": "استكشف",
        "ftServices": "الخدمات",
        "ftContact": "تواصل معنا",
        "ftRights": "جميع الحقوق محفوظة.",
        "ftMade1": "صُنع بـ",
        "ftMade2": "بواسطة",
        "ftName": "مالك المغربي"
    }
};
    var ICONS = {
    "facebook": "<path d=\"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z\"/>",
    "instagram": "<rect x=\"2\" y=\"2\" width=\"20\" height=\"20\" rx=\"5\" ry=\"5\"/><path d=\"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z\"/><line x1=\"17.5\" y1=\"6.5\" x2=\"17.51\" y2=\"6.5\"/>",
    "youtube": "<path d=\"M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z\"/><polygon points=\"9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02\"/>",
    "snapchat": "<path d=\"M12 3c-2.9 0-4.6 2.1-4.6 4.8v1.9c-.7.1-1.6.3-1.6 1 0 .7.9 1 1.6 1.2-.4 1.3-1.6 2.3-3 2.7.3.7 1.3 1 2.2 1.1.2.4.2 1 .6 1.2.6.3 1.4-.2 2.5.1 1.1.4 1.7 1.7 2.8 1.7s1.7-1.3 2.8-1.7c1.1-.3 1.9.2 2.5-.1.4-.2.4-.8.6-1.2.9-.1 1.9-.4 2.2-1.1-1.4-.4-2.6-1.4-3-2.7.7-.2 1.6-.5 1.6-1.2 0-.7-.9-.9-1.6-1V7.8C16.6 5.1 14.9 3 12 3z\"/>",
    "whatsapp": "<path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.2 8.8c-.3.5-.3 1.3.4 2.5.8 1.3 1.9 2.2 3.1 2.7.8.3 1.3 0 1.6-.5l.2-.5-1.5-.8-.6.6c-.8-.4-1.5-1-1.9-1.9l.6-.6-.8-1.5z\"/>",
    "mail": "<path d=\"M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z\"/><polyline points=\"22,6 12,13 2,6\"/>",
    "phone": "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"/>",
    "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/>",
    "arrow_right": "<line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/><polyline points=\"12 5 19 12 12 19\"/>",
    "arrow_up": "<line x1=\"12\" y1=\"19\" x2=\"12\" y2=\"5\"/><polyline points=\"5 12 12 5 19 12\"/>",
    "chevron_left": "<polyline points=\"15 18 9 12 15 6\"/>",
    "chevron_right": "<polyline points=\"9 18 15 12 9 6\"/>",
    "plus": "<line x1=\"12\" y1=\"5\" x2=\"12\" y2=\"19\"/><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/>",
    "check": "<polyline points=\"20 6 9 17 4 12\"/>",
    "x": "<line x1=\"18\" y1=\"6\" x2=\"6\" y2=\"18\"/><line x1=\"6\" y1=\"6\" x2=\"18\" y2=\"18\"/>",
    "zoom": "<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" y1=\"21\" x2=\"16.65\" y2=\"16.65\"/><line x1=\"11\" y1=\"8\" x2=\"11\" y2=\"14\"/><line x1=\"8\" y1=\"11\" x2=\"14\" y2=\"11\"/>",
    "search": "<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" y1=\"21\" x2=\"16.65\" y2=\"16.65\"/>",
    "pen": "<path d=\"M12 19l7-7 3 3-7 7-3-3z\"/><path d=\"M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z\"/><path d=\"M2 2l7.586 7.586\"/><circle cx=\"11\" cy=\"11\" r=\"2\"/>",
    "layout": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><line x1=\"3\" y1=\"9\" x2=\"21\" y2=\"9\"/><line x1=\"9\" y1=\"21\" x2=\"9\" y2=\"9\"/>",
    "trending": "<polyline points=\"23 6 13.5 15.5 8.5 10.5 1 18\"/><polyline points=\"17 6 23 6 23 12\"/>",
    "camera": "<path d=\"M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/>",
    "video": "<polygon points=\"23 7 16 12 23 17 23 7\"/><rect x=\"1\" y=\"5\" width=\"15\" height=\"14\" rx=\"2\" ry=\"2\"/>",
    "compass": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><polygon points=\"16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76\"/>",
    "target": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>",
    "edit": "<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z\"/>",
    "send": "<line x1=\"22\" y1=\"2\" x2=\"11\" y2=\"13\"/><polygon points=\"22 2 15 22 11 13 2 9 22 2\"/>",
    "layers": "<polygon points=\"12 2 2 7 12 12 22 7 12 2\"/><polyline points=\"2 17 12 22 22 17\"/><polyline points=\"2 12 12 17 22 12\"/>",
    "chart": "<line x1=\"18\" y1=\"20\" x2=\"18\" y2=\"10\"/><line x1=\"12\" y1=\"20\" x2=\"12\" y2=\"4\"/><line x1=\"6\" y1=\"20\" x2=\"6\" y2=\"14\"/>",
    "zap": "<polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"/>",
    "briefcase": "<rect x=\"2\" y=\"7\" width=\"20\" height=\"14\" rx=\"2\" ry=\"2\"/><path d=\"M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/>",
    "heart": "<path d=\"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z\"/>",
    "eye": "<path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
    "bulb": "<path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z\"/>"
};

    /* ---------------------------------------------------------
       helpers
       --------------------------------------------------------- */
    var doc = document;
    var html = doc.documentElement;
    var body = doc.body;
    var $ = function (s, r) { return (r || doc).querySelector(s); };
    var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var store = {
        get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
    };
    function icon(name) {
        return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
    }
    function en(key) { return (T.en[key] || ''); }
    function currentLang() { return html.lang === 'ar' ? 'ar' : 'en'; }
    function tr(key) { return (T[currentLang()] || T.en)[key] || T.en[key] || ''; }
    function dir() { return html.dir === 'rtl'; }

    /* ---------------------------------------------------------
       2) Footer + social rail + back-to-top (injected)
       --------------------------------------------------------- */
    function socialLinks(extraClass) {
        return SITE.social.map(function (s) {
            return '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer" aria-label="' + s.label +
                '" data-label="' + s.label + '"' + (extraClass ? ' class="' + extraClass + '"' : '') + '>' + icon(s.id) + '</a>';
        }).join('');
    }

    function buildRail() {
        var rail = $('#rail');
        if (!rail) return;
        rail.setAttribute('data-i18n-aria', 'ariaSocial');
        rail.setAttribute('aria-label', en('ariaSocial'));
        rail.innerHTML =
            '<span class="rail__label" data-i18n="railLabel">' + en('railLabel') + '</span>' +
            '<span class="rail__line" aria-hidden="true"></span>' +
            socialLinks();
    }

    function buildFooter() {
        var f = $('#footer');
        if (!f) return;
        var showCta = body.dataset.cta !== 'off';
        var year = new Date().getFullYear();
        var cta = showCta ?
            '<div class="footer__cta"><div class="wrap">' +
            '<p class="footer__eyebrow" data-i18n="ctaLabel">' + en('ctaLabel') + '</p>' +
            '<h2 class="footer__cta-title"><span data-i18n="ctaTitle1">' + en('ctaTitle1') + '</span> <em data-i18n="ctaTitle2">' + en('ctaTitle2') + '</em></h2>' +
            '<div class="footer__cta-row">' +
            '<a class="btn btn--yellow" href="contact.html"><span data-i18n="ctaBtn">' + en('ctaBtn') + '</span>' + icon('arrow_right') + '</a>' +
            '<a class="footer__mail" href="mailto:' + SITE.email + '">' + SITE.email + '</a>' +
            '</div></div></div>' : '';

        var nav = [
            ['index.html', 'navHome'], ['about.html', 'navAbout'], ['services.html', 'navServices'],
            ['project.html', 'navProject'], ['contact.html', 'navContact']
        ].map(function (n) { return '<li><a href="' + n[0] + '" data-i18n="' + n[1] + '">' + en(n[1]) + '</a></li>'; }).join('');

        var services = [1, 2, 3, 4, 5, 6].map(function (n) {
            return '<li><a href="services.html#sv' + n + '" data-i18n="sv' + n + 't">' + en('sv' + n + 't') + '</a></li>';
        }).join('');

        f.innerHTML = cta +
            '<div class="footer__grid">' +
            '<div><a href="index.html" class="logo logo--footer" aria-label="Active Design"><div class="logo__text">' +
            '<span class="logo__active" data-i18n="active">' + en('active') + '</span>' +
            '<span class="logo__design" data-i18n="design">' + en('design') + '</span></div></a>' +
            '<p class="footer__blurb" data-i18n="ftBlurb">' + en('ftBlurb') + '</p>' +
            '<div class="socials" data-i18n-aria="ariaSocial" aria-label="' + en('ariaSocial') + '">' + socialLinks() + '</div></div>' +
            '<div><h3 class="footer__heading" data-i18n="ftExplore">' + en('ftExplore') + '</h3><ul class="footer__list">' + nav + '</ul></div>' +
            '<div><h3 class="footer__heading" data-i18n="ftServices">' + en('ftServices') + '</h3><ul class="footer__list">' + services + '</ul></div>' +
            '<div><h3 class="footer__heading" data-i18n="ftContact">' + en('ftContact') + '</h3><ul class="footer__list footer__contact">' +
            '<li>' + icon('mail') + '<a href="mailto:' + SITE.email + '">' + SITE.email + '</a></li>' +
            '<li>' + icon('phone') + '<a href="tel:' + SITE.phoneTel + '"><bdi dir="ltr">' + SITE.phone + '</bdi></a></li>' +
            '<li>' + icon('whatsapp') + '<a href="https://wa.me/' + SITE.whatsapp + '" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>' +
            '<li>' + icon('globe') + '<a href="' + SITE.websiteUrl + '">' + SITE.website + '</a></li>' +
            '</ul></div></div>' +
            '<div class="footer__bottom"><div class="footer__bottom-inner">' +
            '<span>© ' + year + ' Active Design. <span data-i18n="ftRights">' + en('ftRights') + '</span></span>' +
            '<span class="footer__made"><span data-i18n="ftMade1">' + en('ftMade1') + '</span> <span class="heart" aria-hidden="true">♥</span> ' +
            '<span data-i18n="ftMade2">' + en('ftMade2') + '</span> <a class="footer__author" href="https://www.facebook.com/malek.el.mutawir" target="_blank" rel="noopener noreferrer"><strong data-i18n="ftName">' + en('ftName') + '</strong></a></span>' +
            '</div></div>';
    }

    function buildToTop() {
        var b = doc.createElement('button');
        b.type = 'button';
        b.className = 'to-top';
        b.setAttribute('data-i18n-aria', 'ariaTop');
        b.setAttribute('aria-label', en('ariaTop'));
        b.innerHTML = icon('arrow_up');
        b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });
        body.appendChild(b);
        return b;
    }

    function fillSocialSlots() {
        $$('[data-socials]').forEach(function (el) { el.innerHTML = socialLinks(); });
    }

    buildRail();
    buildFooter();
    fillSocialSlots();
    var toTop = buildToTop();

    /* ---------------------------------------------------------
       3) Language (EN / AR)
       --------------------------------------------------------- */
    var langButtons = $$('.header__lang-btn');

    function setLanguage(lang) {
        var strings = T[lang];
        if (!strings) return;
        html.lang = lang;
        html.dir = lang === 'ar' ? 'rtl' : 'ltr';

        $$('[data-i18n]').forEach(function (el) {
            var v = strings[el.dataset.i18n];
            if (v !== undefined) el.textContent = v.trim();
        });
        $$('[data-i18n-aria]').forEach(function (el) {
            var v = strings[el.dataset.i18nAria];
            if (v !== undefined) el.setAttribute('aria-label', v);
        });
        $$('[data-i18n-placeholder]').forEach(function (el) {
            var v = strings[el.dataset.i18nPlaceholder];
            if (v !== undefined) el.setAttribute('placeholder', v);
        });
        doc.title = strings[body.dataset.title] || strings.title;
        langButtons.forEach(function (btn) { btn.classList.toggle('active', btn.dataset.lang === lang); });
        store.set('lang', lang);
        doc.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
    }

    langButtons.forEach(function (btn) {
        btn.addEventListener('click', function () { setLanguage(btn.dataset.lang); });
    });

    var savedLang = store.get('lang');
    var browserLang = (navigator.language || '').indexOf('ar') === 0 ? 'ar' : 'en';
    setLanguage(savedLang === 'ar' || savedLang === 'en' ? savedLang : browserLang);

    /* ---------------------------------------------------------
       4) Header, mobile menu, scroll progress, back-to-top
       --------------------------------------------------------- */
    var header = $('.header');
    var burger = $('.header__burger');

    function closeMenu() {
        if (!header) return;
        header.classList.remove('is-open');
        body.classList.remove('menu-open');
        if (burger) burger.setAttribute('aria-expanded', 'false');
    }
    if (burger) {
        burger.addEventListener('click', function () {
            var open = header.classList.toggle('is-open');
            body.classList.toggle('menu-open', open);
            burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        $$('.header__nav-link').forEach(function (a) { a.addEventListener('click', closeMenu); });
        window.addEventListener('resize', function () { if (window.innerWidth > 900) closeMenu(); });
    }

    var ticking = false;
    function onScroll() {
        var y = window.pageYOffset || html.scrollTop;
        var max = Math.max(1, html.scrollHeight - window.innerHeight);
        html.style.setProperty('--p', Math.min(1, Math.max(0, y / max)).toFixed(4));
        if (header) header.classList.toggle('is-scrolled', y > 24);
        toTop.classList.toggle('is-visible', y > 700);
        ticking = false;
    }
    window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
    }, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    /* ---------------------------------------------------------
       5) Reveal on scroll + section visibility + counters
       --------------------------------------------------------- */
    function animateCount(el) {
        var target = parseInt(el.dataset.count, 10) || 0;
        if (reduceMotion || target < 2) { el.textContent = target; return; }
        var start = null, dur = 1300;
        function step(ts) {
            if (start === null) start = ts;
            var p = Math.min(1, (ts - start) / dur);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased);
            if (p < 1) window.requestAnimationFrame(step);
        }
        window.requestAnimationFrame(step);
    }

    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                if (entry.target.hasAttribute('data-count')) animateCount(entry.target);
                io.unobserve(entry.target);
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
        $$('.reveal, .section, [data-count]').forEach(function (el) { io.observe(el); });
    } else {
        $$('.reveal, .section').forEach(function (el) { el.classList.add('is-visible'); });
        $$('[data-count]').forEach(function (el) { el.textContent = el.dataset.count; });
    }

    /* ---------------------------------------------------------
       6) Home slider
       --------------------------------------------------------- */
    function initProjectSlider() {
        var slider = $('.project__slider');
        if (!slider) return;

        var track = $('.project__track', slider);
        var items = $$('.project__item', slider);
        var prevBtn = $('.project__nav--prev', slider);
        var nextBtn = $('.project__nav--next', slider);
        var dotsBox = $('.project__dots', slider);
        var current = 0;
        var timer = null;

        var dots = items.map(function (_, i) {
            var dot = doc.createElement('button');
            dot.type = 'button';
            dot.className = 'project__dot' + (i === 0 ? ' is-active' : '');
            dot.setAttribute('aria-label', 'Project ' + (i + 1));
            dot.addEventListener('click', function () { goTo(i); restart(); });
            dotsBox.appendChild(dot);
            return dot;
        });

        function step() {
            var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 20;
            return items[0].offsetWidth + gap;
        }
        function goTo(index) {
            var total = items.length;
            current = ((index % total) + total) % total;
            var offset = current * step();
            track.style.transform = 'translateX(' + (dir() ? offset : -offset) + 'px)';
            dots.forEach(function (d, i) { d.classList.toggle('is-active', i === current); });
        }
        function restart() {
            if (timer) window.clearInterval(timer);
            if (reduceMotion) return;
            timer = window.setInterval(function () { if (!doc.hidden) goTo(current + 1); }, 6500);
        }

        prevBtn.addEventListener('click', function () { goTo(current - 1); restart(); });
        nextBtn.addEventListener('click', function () { goTo(current + 1); restart(); });
        slider.addEventListener('mouseenter', function () { if (timer) window.clearInterval(timer); });
        slider.addEventListener('mouseleave', restart);

        var touchStartX = 0;
        track.addEventListener('touchstart', function (e) { touchStartX = e.touches[0].clientX; }, { passive: true });
        track.addEventListener('touchend', function (e) {
            var diff = touchStartX - e.changedTouches[0].clientX;
            if (Math.abs(diff) < 40) return;
            var forward = dir() ? diff < 0 : diff > 0;
            goTo(forward ? current + 1 : current - 1);
            restart();
        }, { passive: true });

        window.addEventListener('resize', function () { goTo(current); });
        doc.addEventListener('langchange', function () { goTo(current); });
        goTo(0);
        restart();
    }
    initProjectSlider();

    /* ---------------------------------------------------------
       7) Projects: filters
       --------------------------------------------------------- */
    var filterBtns = $$('.filter');
    if (filterBtns.length) {
        var grid = $('.project__grid-page');
        filterBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var f = btn.dataset.filter;
                filterBtns.forEach(function (b) {
                    var on = b === btn;
                    b.classList.toggle('is-active', on);
                    b.setAttribute('aria-pressed', on ? 'true' : 'false');
                });
                $$('.project__item', grid).forEach(function (item) {
                    var show = f === 'all' || item.dataset.cat === f;
                    item.hidden = !show;
                    item.classList.remove('is-entering');
                    if (show && !reduceMotion) {
                        void item.offsetWidth;
                        item.classList.add('is-entering');
                    }
                });
            });
        });
    }

    /* ---------------------------------------------------------
       8) Lightbox for project images
       --------------------------------------------------------- */
    var zoomBtns = $$('.project__zoom');
    if (zoomBtns.length) {
        var lb = doc.createElement('div');
        lb.className = 'lightbox';
        lb.hidden = true;
        lb.setAttribute('role', 'dialog');
        lb.setAttribute('aria-modal', 'true');
        lb.innerHTML =
            '<button type="button" class="lightbox__btn lightbox__close" data-i18n-aria="ariaClose" aria-label="' + en('ariaClose') + '">' + icon('x') + '</button>' +
            '<button type="button" class="lightbox__btn lightbox__prev" data-i18n-aria="ariaPrev" aria-label="' + en('ariaPrev') + '">' + icon('chevron_left') + '</button>' +
            '<figure class="lightbox__figure"><img class="lightbox__img" alt="">' +
            '<figcaption><span class="lightbox__title"></span><span class="lightbox__desc"></span></figcaption></figure>' +
            '<button type="button" class="lightbox__btn lightbox__next" data-i18n-aria="ariaNext" aria-label="' + en('ariaNext') + '">' + icon('chevron_right') + '</button>';
        body.appendChild(lb);

        var lbImg = $('.lightbox__img', lb);
        var lbTitle = $('.lightbox__title', lb);
        var lbDesc = $('.lightbox__desc', lb);
        var lbItems = [];
        var lbIndex = 0;
        var lastFocus = null;

        function visibleItems() {
            return $$('.project__item').filter(function (it) { return !it.hidden && it.querySelector('.project__zoom'); });
        }
        function show(i) {
            lbIndex = (i + lbItems.length) % lbItems.length;
            var it = lbItems[lbIndex];
            var thumb = $('.project__image', it);
            lbImg.src = it.dataset.full || thumb.src;
            lbImg.alt = thumb.alt;
            lbTitle.textContent = $('.project__name', it).textContent;
            lbDesc.textContent = $('.project__desc', it).textContent;
        }
        function openLb(item) {
            lbItems = visibleItems();
            lastFocus = doc.activeElement;
            lb.hidden = false;
            body.classList.add('lightbox-open');
            show(lbItems.indexOf(item));
            $('.lightbox__close', lb).focus();
        }
        function closeLb() {
            lb.hidden = true;
            body.classList.remove('lightbox-open');
            lbImg.removeAttribute('src');
            if (lastFocus) lastFocus.focus();
        }
        zoomBtns.forEach(function (b) {
            b.addEventListener('click', function () { openLb(b.closest('.project__item')); });
        });
        $$('.project__media').forEach(function (m) {
            m.addEventListener('click', function (e) {
                if (e.target.closest('.project__zoom')) return;
                var item = m.closest('.project__item');
                if (item && item.querySelector('.project__zoom')) openLb(item);
            });
        });
        $('.lightbox__close', lb).addEventListener('click', closeLb);
        $('.lightbox__prev', lb).addEventListener('click', function () { show(lbIndex + (dir() ? 1 : -1)); });
        $('.lightbox__next', lb).addEventListener('click', function () { show(lbIndex + (dir() ? -1 : 1)); });
        lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
        doc.addEventListener('keydown', function (e) {
            if (lb.hidden) return;
            if (e.key === 'Escape') closeLb();
            if (e.key === 'ArrowLeft') show(lbIndex + (dir() ? 1 : -1));
            if (e.key === 'ArrowRight') show(lbIndex + (dir() ? -1 : 1));
        });
    }
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

    /* ---------------------------------------------------------
       9) FAQ: one open at a time
       --------------------------------------------------------- */
    var faqs = $$('.faq__item');
    faqs.forEach(function (d) {
        d.addEventListener('toggle', function () {
            if (!d.open) return;
            faqs.forEach(function (o) { if (o !== d) o.open = false; });
        });
    });

    /* ---------------------------------------------------------
       10) Contact form (opens email app / WhatsApp, no server needed)
       --------------------------------------------------------- */
    var form = $('#contact-form');
    if (form) {
        var status = $('.form__status', form);
        function collect() {
            var sel = form.elements.service;
            var serviceText = sel && sel.value ? sel.options[sel.selectedIndex].text : '';
            return {
                name: form.elements.name.value.trim(),
                email: form.elements.email.value.trim(),
                phone: form.elements.phone.value.trim(),
                service: serviceText,
                message: form.elements.message.value.trim()
            };
        }
        function valid(d) {
            if (!d.name || !d.message) { status.textContent = tr('fError'); return false; }
            status.textContent = '';
            return true;
        }
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var d = collect();
            if (!valid(d)) return;
            var lines = [
                tr('fMailName') + ': ' + d.name,
                tr('fMailEmail') + ': ' + d.email,
                tr('fMailPhone') + ': ' + d.phone,
                tr('fMailService') + ': ' + d.service,
                '',
                tr('fMailMsg') + ':',
                d.message
            ];
            window.location.href = 'mailto:' + SITE.email +
                '?subject=' + encodeURIComponent(tr('fMailSubject') + ' — ' + d.name) +
                '&body=' + encodeURIComponent(lines.join('\n'));
        });
        var wa = $('#wa-btn');
        if (wa) wa.addEventListener('click', function () {
            var d = collect();
            if (!valid(d)) return;
            var text = tr('fWaIntro') + '\n\n' + tr('fMailName') + ': ' + d.name +
                (d.service ? '\n' + tr('fMailService') + ': ' + d.service : '') + '\n' + d.message;
            window.open('https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
        });
        doc.addEventListener('langchange', function () { status.textContent = ''; });
    }
})();
