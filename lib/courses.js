export const TRACKS = [
  {
    id: 'programming',
    title: { ar: 'البرمجة والتطبيقات', en: 'Programming & apps' },
    blurb: {
      ar: 'Flutter وNext.js وPWAs وبوتات — من أول سطر كود لحد التطبيق على المتجر.',
      en: 'Flutter, Next.js, PWAs and bots — from the first line of code to a shipped app.',
    },
    accent: 'red',
  },
  {
    id: 'saas',
    title: { ar: 'SaaS والمنتجات', en: 'SaaS & products' },
    blurb: {
      ar: 'فكرة، تسعير، اشتراكات، أول عميل دافع، وتشغيل المنتج بعد الإطلاق.',
      en: 'Idea, pricing, subscriptions, the first paying customer, and running it after launch.',
    },
    accent: 'amber',
  },
  {
    id: 'ai',
    title: { ar: 'الذكاء الاصطناعي والأتمتة', en: 'AI & automation' },
    blurb: {
      ar: 'واجهات النماذج، الأدوات والوكلاء، وn8n اللي بيوفر ساعات كل أسبوع.',
      en: 'Model APIs, tools and agents, and the n8n workflows that save hours every week.',
    },
    accent: 'violet',
  },
  {
    id: 'vibe',
    title: { ar: 'Vibe Coding', en: 'Vibe coding' },
    blurb: {
      ar: 'تبني بالذكاء الاصطناعي بسرعة، وتفهم الكود اللي بيتولد عشان تتحكم فيه.',
      en: 'Build fast with AI, and understand the code it writes so you stay in control.',
    },
    accent: 'cyan',
  },
];

export const LEVELS = [
  { id: 'beginner', label: { ar: 'مبتدئ', en: 'Beginner' } },
  { id: 'intermediate', label: { ar: 'متوسط', en: 'Intermediate' } },
  { id: 'advanced', label: { ar: 'متقدم', en: 'Advanced' } },
];

export const LANGUAGES = [
  { id: 'ar', label: { ar: 'عربي', en: 'Arabic' } },
  { id: 'en', label: { ar: 'إنجليزي', en: 'English' } },
  { id: 'both', label: { ar: 'عربي + إنجليزي', en: 'Arabic + English' } },
];

const lesson = ([ar, en, m]) => ({ t: { ar, en }, m });
const mod = (ar, en, lessons) => ({ title: { ar, en }, lessons: lessons.map(lesson) });

export const courses = [
  {
    slug: 'flutter-apps',
    art: 'cover-mobile',
    accent: 'red',
    track: 'programming',
    level: 'beginner',
    lang: 'ar',
    featured: true,
    price: 2400,
    oldPrice: 3200,
    rating: 4.9,
    students: 612,
    tools: ['Flutter', 'Dart', 'Firebase', 'Google Play'],
    title: { ar: 'تطبيقات Flutter من الصفر للنشر', en: 'Flutter apps: zero to store' },
    tagline: { ar: 'تطبيق موبايل حقيقي على جوجل بلاي في ٤ أسابيع', en: 'A real mobile app on Google Play in four weeks' },
    summary: {
      ar: 'مسار عملي يبدأ من تنصيب Flutter وشرح Dart، ويخلص بتطبيق متكامل على المتجر: واجهات، تنقل، بيانات من API، إشعارات، وبناء AAB وتوقيعه.',
      en: 'A hands-on track that starts with installing Flutter and learning Dart, and ends with a complete app on the store: UI, navigation, API data, notifications, and a signed AAB.',
    },
    outcomes: {
      ar: ['تبني واجهات Flutter متجاوبة بالعربي والإنجليزي', 'تربط التطبيق بـ API وتدير الحالة بشكل نظيف', 'تحل مشاكل الإشعارات والتخزين المحلي', 'تطلع نسخة موقعة وتنشرها على المتجر'],
      en: ['Build responsive Flutter UI in Arabic and English', 'Connect an app to an API and manage state cleanly', 'Handle notifications and local storage properly', 'Produce a signed release and publish it to the store'],
    },
    modules: [
      mod('البداية مع Dart والواجهات', 'Dart and UI basics', [
        ['تنصيب Flutter وتهيئة الجهاز', 'Install Flutter and set up your machine', 18],
        ['Dart في ساعة', 'Dart in one hour', 32],
        ['Widgets: Stateless وStateful', 'Widgets: stateless and stateful', 28],
        ['التخطيط بـ Row وColumn وStack', 'Layout with Row, Column and Stack', 34],
      ]),
      mod('التنقل وإدارة الحالة', 'Navigation and state', [
        ['Navigator وgo_router', 'Navigator and go_router', 26],
        ['من setState إلى Provider', 'From setState to Provider', 38],
        ['نماذج الإدخال والتحقق', 'Forms and validation', 24],
        ['الثيمات والخطوط العربية', 'Themes and Arabic fonts', 22],
      ]),
      mod('البيانات والـ APIs', 'Data and APIs', [
        ['طلبات HTTP مع dio', 'HTTP requests with dio', 30],
        ['من JSON إلى Models', 'From JSON to models', 26],
        ['التخزين المحلي مع Hive', 'Local storage with Hive', 28],
        ['حالات التحميل والأخطاء', 'Loading and error states', 20],
      ]),
      mod('الإشعارات والنشر', 'Notifications and release', [
        ['إعداد Firebase', 'Firebase setup', 34],
        ['الإشعارات المحلية', 'Local notifications', 22],
        ['بناء APK وAAB', 'Building APK and AAB', 24],
        ['النشر على Google Play', 'Publishing to Google Play', 30],
      ]),
    ],
    preview: {
      title: { ar: 'معاينة: أول شاشة من غير كود زايد', en: 'Preview: your first screen, no extra code' },
      points: {
        ar: ['نبدأ من مشروع فاضي ونطلع شاشة كاملة', 'شرح كل Widget وليه اخترناه', 'إزاي تختبر على موبايلك في ثانية'],
        en: ['We start from an empty project and end with a full screen', 'Why each widget was chosen', 'How to run it on your own phone in a second'],
      },
    },
  },
  {
    slug: 'nextjs-product',
    art: 'cover-web',
    accent: 'red',
    track: 'programming',
    level: 'intermediate',
    lang: 'both',
    featured: true,
    price: 3200,
    oldPrice: 3900,
    rating: 4.8,
    students: 488,
    tools: ['Next.js', 'React', 'Supabase', 'Tailwind', 'Vercel'],
    title: { ar: 'Next.js وReact: منتجات ويب حقيقية', en: 'Next.js and React: real product web apps' },
    tagline: { ar: 'من مكوّن بسيط لمنتج فيه تسجيل دخول ولوحة تحكم', en: 'From a single component to a product with auth and a dashboard' },
    summary: {
      ar: 'المسار اللي بتبني بيه ويب أب بجد: React صح، App Router، بيانات ومصادقة، لوحة تحكم، أداء ونشر. كل وحدة بتضيف جزء شغال للمشروع النهائي.',
      en: 'The track for building a real web app: solid React, the App Router, data and auth, a dashboard, performance and deploy. Each module adds a working piece to the final project.',
    },
    outcomes: {
      ar: ['تفهم Server وClient Components وتستخدمهم صح', 'تبني مصادقة وقاعدة بيانات من غير تعقيد', 'تعمل لوحة تحكم بجداول وفلاتر ورفع ملفات', 'تنشر منتج سريع ومهيأ للبحث'],
      en: ['Understand server and client components and use them well', 'Add auth and a database without over-engineering', 'Build a dashboard with tables, filters and uploads', 'Ship a fast, search-ready product'],
    },
    modules: [
      mod('أساسيات React اللي بتفرق', 'React basics that matter', [
        ['مكونات وprops من غير حشو', 'Components and props without the noise', 24],
        ['الحالة وuseEffect', 'State and useEffect', 30],
        ['القوائم والنماذج', 'Lists and forms', 26],
        ['Tailwind بسرعة وبنظام', 'Tailwind, fast and consistent', 28],
      ]),
      mod('App Router في Next.js', 'The Next.js App Router', [
        ['هيكل المشروع والملفات', 'Project structure and files', 22],
        ['Server وClient Components', 'Server and client components', 30],
        ['التوجيه والـ layouts', 'Routing and layouts', 26],
        ['جلب البيانات والكاش', 'Data fetching and caching', 34],
      ]),
      mod('بناء المنتج', 'Building the product', [
        ['المصادقة مع Supabase', 'Auth with Supabase', 36],
        ['قاعدة البيانات والعلاقات', 'Database and relations', 32],
        ['لوحة تحكم بجداول وفلاتر', 'A dashboard with tables and filters', 30],
        ['رفع الملفات والصور', 'File and image uploads', 24],
      ]),
      mod('الإطلاق', 'Launch', [
        ['تحسين الأداء', 'Performance tuning', 26],
        ['SEO والـ metadata', 'SEO and metadata', 22],
        ['النشر على Vercel', 'Deploying to Vercel', 18],
        ['مراقبة الأخطاء والتحليلات', 'Error monitoring and analytics', 20],
      ]),
    ],
    preview: {
      title: { ar: 'معاينة: صفحة منتج بـ Server Component', en: 'Preview: a product page as a server component' },
      points: {
        ar: ['ليه السيرفر بيعمل الشغل الأثقل', 'الفرق في السرعة على شبكة بطيئة', 'أخطاء شائعة بتكسر الـ hydration'],
        en: ['Why the server does the heavy work', 'The speed difference on a slow network', 'Common mistakes that break hydration'],
      },
    },
  },
  {
    slug: 'pwa-install',
    art: 'cover-launch',
    accent: 'cyan',
    track: 'programming',
    level: 'intermediate',
    lang: 'ar',
    featured: false,
    price: 1200,
    rating: 4.7,
    students: 274,
    tools: ['Service Workers', 'Web App Manifest', 'Next.js', 'Lighthouse'],
    title: { ar: 'PWAs تتركب زي التطبيقات', en: 'PWAs that install like apps' },
    tagline: { ar: 'موقع واحد بيشتغل أوفلاين وبيتثبت على الشاشة', en: 'One site that works offline and installs to the home screen' },
    summary: {
      ar: 'الـPWA أرخص وأسرع طريق توصل بيه للموبايل من غير متاجر. هنا بنفكك الـmanifest والـservice worker والكاش خطوة خطوة، ونحوّل مشروع Next.js موجود لـPWA شغالة.',
      en: 'A PWA is the cheapest, fastest route to mobile without app stores. We take apart the manifest, the service worker and caching step by step, then turn an existing Next.js project into a working PWA.',
    },
    outcomes: {
      ar: ['تكتب manifest وأيقونات صح لكل منصة', 'تصمم استراتيجية كاش مناسبة لنوع المحتوى', 'تخلي الموقع يشتغل أوفلاين من غير ما تكسر التحديثات', 'تقيس التثبيت والأداء بأرقام'],
      en: ['Write a correct manifest and icon set for every platform', 'Design a caching strategy that fits the content', 'Keep the site working offline without breaking updates', 'Measure installs and performance with real numbers'],
    },
    modules: [
      mod('الأساسيات', 'Fundamentals', [
        ['PWA إيه الفرق بالظبط', 'What a PWA actually is', 16],
        ['manifest صح من أول مرة', 'A manifest that works first time', 22],
        ['الأيقونات والأحجام', 'Icons and sizes', 18],
        ['التثبيت على أندرويد وiOS', 'Installing on Android and iOS', 20],
      ]),
      mod('Service worker', 'The service worker', [
        ['service worker من الأول', 'A service worker from scratch', 28],
        ['استراتيجيات الكاش', 'Caching strategies', 30],
        ['العمل أوفلاين', 'Working offline', 24],
        ['تحديثات من غير كسر', 'Updates without breakage', 22],
      ]),
      mod('قدرات المتصفح', 'Browser capabilities', [
        ['إشعارات الـpush', 'Push notifications', 26],
        ['المزامنة في الخلفية', 'Background sync', 24],
        ['تحسين الأداء', 'Performance', 20],
        ['قياس التثبيت', 'Measuring installs', 16],
      ]),
      mod('مشروع كامل', 'A full project', [
        ['تحويل Next.js لـPWA', 'Turning Next.js into a PWA', 28],
        ['اختبار Lighthouse', 'Testing with Lighthouse', 20],
        ['النشر والتوزيع', 'Deploy and distribution', 18],
        ['دراسة حالة', 'Case study', 26],
      ]),
    ],
    preview: {
      title: { ar: 'معاينة: أول ٢٠ سطر في service worker', en: 'Preview: the first 20 lines of a service worker' },
      points: {
        ar: ['ليه الـinstall event مش بيكفي', 'الفرق بين cache-first وnetwork-first', 'إزاي تمسك نسخة قديمة عالقة'],
        en: ['Why the install event is not enough', 'Cache-first vs network-first', 'How to catch a stuck old version'],
      },
    },
  },
  {
    slug: 'telegram-bots',
    art: 'cover-bot',
    accent: 'cyan',
    track: 'programming',
    level: 'beginner',
    lang: 'ar',
    featured: false,
    price: 900,
    rating: 4.8,
    students: 351,
    tools: ['Node.js', 'Telegram API', 'Webhooks', 'VPS'],
    title: { ar: 'بوتات تيليجرام بتشتغل فعلاً', en: 'Telegram bots that actually work' },
    tagline: { ar: 'من أول /start لبوت بيستقبل طلبات ويدفع', en: 'From the first /start to a bot that takes orders and payments' },
    summary: {
      ar: 'بوتات تيليجرام أسرع حاجة تعملها لعميل. المسار بيغطي الأوامر والأزرار والحالة والتخزين والمدفوعات والنشر على سيرفر رخيص، وينتهي ببوت طلبات كامل.',
      en: 'Telegram bots are the fastest thing you can build for a client. This track covers commands, buttons, state, storage, payments and deploying to a cheap server, ending with a complete ordering bot.',
    },
    outcomes: {
      ar: ['تبني بوت بأوامر وأزرار inline وقوائم', 'تدير حالة المحادثة وتحفظ بيانات المستخدمين', 'تربط البوت بـ webhook ومدفوعات', 'تنشره على سيرفر وتصونه'],
      en: ['Build a bot with commands, inline buttons and menus', 'Manage conversation state and store user data', 'Wire the bot to webhooks and payments', 'Deploy it to a server and keep it running'],
    },
    modules: [
      mod('أول بوت', 'Your first bot', [
        ['البوتات إزاي بتشتغل', 'How bots work', 18],
        ['BotFather والإعداد', 'BotFather and setup', 14],
        ['أول رسالة', 'Your first message', 24],
        ['الأوامر وأزرار الواجهة', 'Commands and inline buttons', 26],
      ]),
      mod('بيانات وحالة', 'State and storage', [
        ['حالة المحادثة', 'Conversation state', 22],
        ['حفظ البيانات', 'Storing data', 26],
        ['الاشتراكات والدفع', 'Subscriptions and payments', 28],
        ['النشر على سيرفر', 'Deploying to a server', 24],
      ]),
      mod('تكاملات', 'Integrations', [
        ['Webhooks بالتفصيل', 'Webhooks in depth', 20],
        ['بوت لخدمة العملاء', 'A customer-support bot', 30],
        ['تكامل مع Google Sheets', 'Google Sheets integration', 22],
        ['الحماية والحدود', 'Security and rate limits', 18],
      ]),
      mod('التسليم', 'Delivery', [
        ['دراسة حالة: بوت طلبات', 'Case study: an ordering bot', 30],
        ['القياس والتحسين', 'Measuring and improving', 18],
        ['خطة صيانة', 'A maintenance plan', 16],
        ['تسليم العميل', 'Handing it to the client', 20],
      ]),
    ],
    preview: {
      title: { ar: 'معاينة: بوت برد على /start في ١٠ دقايق', en: 'Preview: a bot that answers /start in 10 minutes' },
      points: {
        ar: ['التوكن وإزاي تخبيه', 'الأزرار مقابل الأوامر', 'أول خطأ هتشوفه وحله'],
        en: ['The token and how to keep it secret', 'Buttons vs commands', 'The first error you will hit and its fix'],
      },
    },
  },
  {
    slug: 'n8n-automation',
    art: 'cover-flow',
    accent: 'violet',
    track: 'ai',
    level: 'intermediate',
    lang: 'ar',
    featured: true,
    price: 1800,
    rating: 4.9,
    students: 407,
    tools: ['n8n', 'Webhooks', 'APIs', 'Google Sheets', 'OpenAI'],
    title: { ar: 'أتمتة n8n للمستقلين', en: 'n8n automation for freelancers' },
    tagline: { ar: 'وركفلو بيوفر ساعات، وخدمة تبيعها لكل عميل', en: 'Workflows that save hours, and a service you can sell' },
    summary: {
      ar: 'n8n منصّة أتمتة بتخليك توصل أنظمة ببعض من غير ما تكتب سيرفر كامل. بنبني مع بعض workflows حقيقية: رد آلي، تقارير، وربط بالذكاء الاصطناعي، وبعدها إزاي تسعّرها وتسلّمها.',
      en: 'n8n connects systems without writing a whole server. We build real workflows together: auto-replies, reports and AI steps, then how to price and deliver them as a service.',
    },
    outcomes: {
      ar: ['تنصّب n8n على سيرفر وتأمنه', 'تبني workflows بشروط ومعالجة أخطاء', 'تربط n8n بـ AI وGoogle Sheets وNotion', 'تسعّر خدمة الأتمتة وتسلّمها'],
      en: ['Install n8n on a server and lock it down', 'Build workflows with conditions and error handling', 'Connect n8n to AI, Google Sheets and Notion', 'Price and deliver automation as a service'],
    },
    modules: [
      mod('البداية', 'Getting started', [
        ['n8n إيه ومتى تستخدمه', 'What n8n is and when to use it', 16],
        ['تنصيب على سيرفر', 'Installing on a server', 24],
        ['أول workflow', 'Your first workflow', 26],
        ['Webhooks وTriggers', 'Webhooks and triggers', 22],
      ]),
      mod('تكاملات وبيانات', 'Integrations and data', [
        ['Gmail وSheets وNotion', 'Gmail, Sheets and Notion', 30],
        ['تحويل البيانات بـ Code node', 'Transforming data with the Code node', 28],
        ['الشروط والمسارات', 'Conditions and branches', 24],
        ['معالجة الأخطاء', 'Error handling', 20],
      ]),
      mod('أتمتة بتتباع', 'Automation you can sell', [
        ['بوت رد آلي للعملاء', 'An auto-reply bot for clients', 26],
        ['تقارير أسبوعية', 'Weekly reports', 24],
        ['ربط n8n بالذكاء الاصطناعي', 'Connecting n8n to AI', 30],
        ['تسعير الخدمة', 'Pricing the service', 22],
      ]),
      mod('التشغيل الآمن', 'Running it safely', [
        ['مفاتيح API والأمان', 'API keys and security', 18],
        ['النسخ الاحتياطي', 'Backups', 16],
        ['مراقبة التشغيل', 'Monitoring', 18],
        ['مشروع تسليم كامل', 'A full delivery project', 30],
      ]),
    ],
    preview: {
      title: { ar: 'معاينة: من إيميل لتقرير في Sheets', en: 'Preview: from an email to a Sheet report' },
      points: {
        ar: ['الـtrigger اللي بيوفر أكبر وقت', 'تنظيف البيانات قبل ما تتخزن', 'إشعار لما workflow يفشل'],
        en: ['The trigger that saves the most time', 'Cleaning data before it is stored', 'An alert when a workflow fails'],
      },
    },
  },
  {
    slug: 'saas-launch',
    art: 'cover-saas',
    accent: 'amber',
    track: 'saas',
    level: 'intermediate',
    lang: 'ar',
    featured: true,
    price: 2800,
    rating: 4.8,
    students: 219,
    tools: ['Next.js', 'Supabase', 'Stripe', 'Paymob'],
    title: { ar: 'SaaS من الفكرة لأول عميل دافع', en: 'SaaS: from idea to first paying customer' },
    tagline: { ar: 'اختبر الفكرة قبل ما تكتب سطر كود', en: 'Validate the idea before you write a line of code' },
    summary: {
      ar: 'المسار اللي بيفصل بين "فكرة حلوة" و"منتج بيحوش فلوس": التحقق، التسعير، الاشتراكات، بوابة الدفع اللي تناسب السوق المصري، وتشغيل المنتج بعد أول عميل.',
      en: 'What separates a nice idea from a product that earns: validation, pricing, subscriptions, a payment gateway that fits the Egyptian market, and running the thing after the first customer.',
    },
    outcomes: {
      ar: ['تختبر الطلب على فكرتك قبل ما تبني', 'تحدد تسعير وخطط اشتراك منطقية', 'تركب فواتير واشتراكات وبوابة دفع', 'تدير التشغيل والتكاليف بعد الإطلاق'],
      en: ['Test demand before building', 'Set pricing and subscription plans that hold up', 'Wire billing, subscriptions and a payment gateway', 'Run costs and operations after launch'],
    },
    modules: [
      mod('قبل الكود', 'Before the code', [
        ['اختيار الفكرة', 'Choosing the idea', 24],
        ['التحقق قبل ما تبني', 'Validating before you build', 28],
        ['نموذج التسعير', 'The pricing model', 30],
        ['تخطيط MVP', 'Planning the MVP', 26],
      ]),
      mod('بناء النسخة الأولى', 'Building v1', [
        ['بناء المنتج الأساسي', 'Building the core product', 34],
        ['الفواتير والاشتراكات', 'Billing and subscriptions', 32],
        ['بوابة الدفع في مصر', 'Payment gateways in Egypt', 28],
        ['تجربة التسجيل والدفع', 'The signup and checkout flow', 24],
      ]),
      mod('النمو الأول', 'First growth', [
        ['صفحة هبوط تبيع', 'A landing page that sells', 26],
        ['المحتوى والـSEO', 'Content and SEO', 24],
        ['دعم العملاء', 'Customer support', 20],
        ['قياس الاستخدام', 'Measuring usage', 22],
      ]),
      mod('التشغيل', 'Operations', [
        ['الأمان والنسخ الاحتياطي', 'Security and backups', 24],
        ['التكاليف والهامش', 'Costs and margin', 22],
        ['الاسترجاع وإلغاء الاشتراك', 'Refunds and cancellations', 18],
        ['خطة الـ١٢ شهر', 'A 12-month plan', 26],
      ]),
    ],
    preview: {
      title: { ar: 'معاينة: ٥ أسئلة قبل ما تبني SaaS', en: 'Preview: five questions before you build a SaaS' },
      points: {
        ar: ['إزاي تعرف إن فيه ناس هتدفع', 'أرخص طريقة تجرب بيها', 'أكبر خطأ في تسعير المنتجات الصغيرة'],
        en: ['How to know people will pay', 'The cheapest way to test it', 'The biggest pricing mistake small products make'],
      },
    },
  },
  {
    slug: 'ai-builders',
    art: 'cover-ai',
    accent: 'violet',
    track: 'ai',
    level: 'intermediate',
    lang: 'both',
    featured: true,
    price: 2200,
    oldPrice: 2700,
    rating: 4.9,
    students: 396,
    tools: ['OpenAI API', 'Embeddings', 'Node.js', 'n8n'],
    title: { ar: 'البناء بالذكاء الاصطناعي: APIs وأدوات ووكلاء', en: 'Building with AI: APIs, tools and agents' },
    tagline: { ar: 'من prompt عشوائي لنظام بيشتغل على بياناتك', en: 'From random prompts to a system that works on your data' },
    summary: {
      ar: 'مش هنشرح "الذكاء الاصطناعي"، هنبني بيه. واجهات النماذج، هندسة الأوامر عملياً، الأدوات والوكلاء، RAG على مستنداتك، والتكلفة والحدود اللي بتفرق في المنتج.',
      en: 'Not a theory course: we build with AI. Model APIs, practical prompting, tools and agents, RAG over your own documents, and the cost and limits that decide whether a product works.',
    },
    outcomes: {
      ar: ['تستخدم واجهات النماذج بثقة وتحسب التكلفة', 'تبني مساعد داخل موقعك يجاوب من مستنداتك', 'تضيف أدوات وfunction calling للوكيل', 'تقيّم النتائج وتقلل الهلوسة'],
      en: ['Use model APIs confidently and estimate cost', 'Build an assistant that answers from your documents', 'Give an agent tools and function calling', 'Evaluate output and reduce hallucination'],
    },
    modules: [
      mod('الأساس', 'Foundations', [
        ['أساسيات الـLLM بدون رياضيات', 'LLM basics without the math', 24],
        ['هندسة الأوامر عملياً', 'Practical prompt engineering', 30],
        ['التعامل مع الـAPIs', 'Working with the APIs', 28],
        ['التكلفة والحدود', 'Cost and limits', 22],
      ]),
      mod('أدوات ووكلاء', 'Tools and agents', [
        ['Function calling', 'Function calling', 30],
        ['مساعد داخل موقعك', 'An assistant inside your site', 34],
        ['RAG على مستنداتك', 'RAG over your documents', 36],
        ['التقييم والاختبار', 'Evaluation and testing', 24],
      ]),
      mod('قدرات إضافية', 'Beyond text', [
        ['الصور والصوت', 'Images and audio', 26],
        ['أتمتة يومية بالـAI', 'Daily automation with AI', 24],
        ['الخصوصية والبيانات', 'Privacy and data', 20],
        ['أخطاء شائعة', 'Common mistakes', 18],
      ]),
      mod('منتج صغير', 'A small product', [
        ['بناء منتج AI صغير', 'Building a small AI product', 34],
        ['التسعير والتكلفة', 'Pricing and cost', 22],
        ['النشر', 'Deploying', 18],
        ['دراسة حالة', 'Case study', 26],
      ]),
    ],
    preview: {
      title: { ar: 'معاينة: مساعد بيجاوب من PDF بتاعك', en: 'Preview: an assistant that answers from your PDF' },
      points: {
        ar: ['تقطيع المستند بشكل صح', 'ليه الإجابة بتبقى عامة وإزاي تصلحها', 'حساب التكلفة لكل سؤال'],
        en: ['Chunking documents the right way', 'Why answers go generic and how to fix it', 'Cost per question'],
      },
    },
  },
  {
    slug: 'vibe-coding',
    art: 'cover-vibe',
    accent: 'cyan',
    track: 'vibe',
    level: 'beginner',
    lang: 'ar',
    featured: true,
    price: 1600,
    rating: 4.7,
    students: 734,
    tools: ['Claude', 'Cursor', 'Next.js', 'Vercel'],
    title: { ar: 'Vibe Coding من الفكرة للتسليم', en: 'Vibe coding: idea to delivery' },
    tagline: { ar: 'تبني بسرعة، وتفهم اللي بيتبني', en: 'Build fast, and understand what is being built' },
    summary: {
      ar: 'الـvibe coding مش سحر: هو طريقة شغل. هنا بنتعلم إزاي تكتب brief واضح، تتحكم في الكود المولّد، تراجع وتختبر، وتوصل بيه لمنتج حقيقي بدل نموذج شكله حلو وواقف.',
      en: 'Vibe coding is not magic, it is a way of working. We learn to write a clear brief, control the generated code, review and test it, and carry it to a real product instead of a pretty demo that does not run.',
    },
    outcomes: {
      ar: ['تكتب brief يفهمه أي أداة AI من أول مرة', 'تراجع كود مش من كتابتك وتلاقي الخطأ', 'تصمم واجهة مقنعة من غير مصمم', 'تسلّم مشروع لعميل بثقة'],
      en: ['Write a brief any AI tool gets right the first time', 'Review code you did not write and find the bug', 'Design a convincing interface without a designer', 'Deliver a project to a client with confidence'],
    },
    modules: [
      mod('طريقة الشغل', 'The workflow', [
        ['إيه هو الـvibe coding بجد', 'What vibe coding really is', 16],
        ['إعداد الأدوات', 'Setting up your tools', 22],
        ['brief واضح للـAI', 'A clear brief for the AI', 26],
        ['أول مشروع في ساعة', 'Your first project in an hour', 30],
      ]),
      mod('التحكم', 'Staying in control', [
        ['فهم الكود المولّد', 'Understanding generated code', 28],
        ['المراجعة والاختبار', 'Reviewing and testing', 26],
        ['إصلاح الأخطاء بسرعة', 'Fixing bugs fast', 24],
        ['تصميم مقنع بدون مصمم', 'Convincing design without a designer', 30],
      ]),
      mod('من نموذج لمنتج', 'Demo to product', [
        ['تجهيز المشروع للتشغيل', 'Making it production-ready', 30],
        ['الربط بقاعدة بيانات', 'Connecting a database', 28],
        ['التسجيل والدفع', 'Auth and payments', 24],
        ['النشر', 'Deploying', 18],
      ]),
      mod('الحدود', 'Limits', [
        ['إمتى الأسلوب ده يفشل', 'When this approach fails', 20],
        ['إمتى تكتب الكود بنفسك', 'When to write it yourself', 24],
        ['أخلاقيات وشروط الاستخدام', 'Ethics and terms', 18],
        ['تسليم مشروع لعميل', 'Delivering to a client', 26],
      ]),
    ],
    preview: {
      title: { ar: 'معاينة: brief في ٧ سطور بيوفر ساعتين', en: 'Preview: a seven-line brief that saves two hours' },
      points: {
        ar: ['إيه اللي لازم يكون في الـbrief', 'إزاي تمنع الـAI يخترع مكاتب', 'طريقة تقسيم الشغل لمهام صغيرة'],
        en: ['What every brief must include', 'How to stop the AI inventing libraries', 'Breaking work into small tasks'],
      },
    },
  },
  {
    slug: 'ship-stores',
    art: 'cover-mobile',
    accent: 'red',
    track: 'programming',
    level: 'intermediate',
    lang: 'ar',
    featured: false,
    price: 800,
    rating: 4.6,
    students: 187,
    tools: ['Google Play', 'App Store', 'TestFlight', 'Fastlane'],
    title: { ar: 'النشر على المتاجر من غير رفض', en: 'Shipping to the stores without rejections' },
    tagline: { ar: 'حساب، توقيع، مراجعة، وأول إصدار', en: 'Account, signing, review and a first release' },
    summary: {
      ar: 'أغلب المطورين بيتعلموا النشر بالطريقة الصعبة. هنا كل خطوة: حساب المطور، التوقيع، الأيقونات واللقطات، الرفض الشائع وحلوله، والتحديثات بعد الإطلاق.',
      en: 'Most developers learn publishing the hard way. Every step here: the developer account, signing, icons and screenshots, common rejections and their fixes, and updates after launch.',
    },
    outcomes: {
      ar: ['تجهز حساب Google Play وApp Store صح', 'تبني نسخة موقعة وتفهم التوقيع', 'تجهز الأيقونات واللقطات والسياسات', 'تتجنب أسباب الرفض المعروفة'],
      en: ['Set up Google Play and App Store accounts correctly', 'Build a signed release and understand signing', 'Prepare icons, screenshots and policies', 'Avoid the known rejection reasons'],
    },
    modules: [
      mod('Google Play', 'Google Play', [
        ['متطلبات المتجر', 'Store requirements', 22],
        ['حساب المطور والتفعيل', 'Developer account and verification', 18],
        ['بناء AAB وتوقيعه', 'Building and signing an AAB', 26],
        ['مراجعة المتجر', 'Store review', 24],
      ]),
      mod('App Store', 'App Store', [
        ['الحساب والاتفاقيات', 'Account and agreements', 24],
        ['TestFlight', 'TestFlight', 22],
        ['الأيقونات واللقطات', 'Icons and screenshots', 26],
        ['الرفض الشائع وحلوله', 'Common rejections and fixes', 28],
      ]),
      mod('بعد النشر', 'After launch', [
        ['الإصدارات والتحديثات', 'Releases and updates', 20],
        ['التقييمات', 'Ratings and reviews', 16],
        ['الإعلانات الداخلية', 'In-app promotions', 22],
        ['التحليلات', 'Analytics', 20],
      ]),
      mod('الالتزام', 'Compliance', [
        ['سياسة الخصوصية', 'Privacy policy', 18],
        ['حسابات تجريبية للمراجعة', 'Demo accounts for review', 16],
        ['خطة إطلاق', 'A launch plan', 22],
        ['بعد الإطلاق', 'Life after launch', 20],
      ]),
    ],
    preview: {
      title: { ar: 'معاينة: ٦ أسباب رفض وحلولها', en: 'Preview: six rejection reasons and their fixes' },
      points: {
        ar: ['بيانات الدخول للمراجعة', 'وصف المتجر المضلل', 'صلاحيات مش مبررة'],
        en: ['Demo credentials for review', 'Misleading store listing', 'Unjustified permissions'],
      },
    },
  },
  {
    slug: 'freelance-clients',
    art: 'cover-launch',
    accent: 'amber',
    track: 'saas',
    level: 'beginner',
    lang: 'ar',
    featured: false,
    price: 1000,
    rating: 4.8,
    students: 512,
    tools: ['Proposals', 'Contracts', 'Invoicing', 'Payoneer'],
    title: { ar: 'Freelancing: عملاء بيدفعوا', en: 'Freelancing: clients who pay' },
    tagline: { ar: 'من أول عرض لعميل لعلاقة شغل مستمرة', en: 'From your first proposal to a repeat client' },
    summary: {
      ar: 'مهارة إنك تلاقي عميل وتتفق وتسلّم من غير مشاكل. الخدمة والسعر، العرض اللي يقنع، العقد والدفعة المقدمة، إدارة المشروع، والفلوس من بره مصر.',
      en: 'The skill of finding a client, agreeing and delivering without drama. Service and pricing, proposals that convince, contracts and deposits, project management, and getting paid from abroad.',
    },
    outcomes: {
      ar: ['تحدد خدمتك وسعرك بثقة', 'تكتب عرض ورسالة بيردوا عليها', 'تحمي نفسك بعقد ودفعة مقدمة', 'تستقبل فلوسك من بره مصر بطريقة سليمة'],
      en: ['Define your service and price with confidence', 'Write proposals and messages that get replies', 'Protect yourself with a contract and a deposit', 'Receive payments from abroad properly'],
    },
    modules: [
      mod('العرض', 'The offer', [
        ['تحديد الخدمة والسعر', 'Service and pricing', 24],
        ['بورتفوليو بيقنع', 'A portfolio that convinces', 28],
        ['العرض والـproposal', 'Proposals that land', 26],
        ['التفاوض', 'Negotiation', 22],
      ]),
      mod('التعاقد', 'Agreeing', [
        ['العقد والدفعة المقدمة', 'Contract and deposit', 24],
        ['إدارة المشروع', 'Running the project', 22],
        ['التواصل مع العميل', 'Client communication', 20],
        ['التسليم والتسويق', 'Delivery and handover', 18],
      ]),
      mod('عملاء من الخارج', 'Clients abroad', [
        ['الوصول لعملاء بره', 'Reaching clients abroad', 26],
        ['المنصات والعمولات', 'Platforms and fees', 20],
        ['البنوك والتحويلات في مصر', 'Banks and transfers in Egypt', 24],
        ['الضرائب والسجلات', 'Taxes and records', 22],
      ]),
      mod('الاستمرار', 'Lasting', [
        ['بناء سمعة', 'Building a reputation', 18],
        ['طلب الترشيحات', 'Asking for referrals', 16],
        ['رفع السعر', 'Raising your rate', 20],
        ['خطة ٩٠ يوم', 'A 90-day plan', 24],
      ]),
    ],
    preview: {
      title: { ar: 'معاينة: رسالة أول تواصل', en: 'Preview: your first outreach message' },
      points: {
        ar: ['أول سطرين اللي بيحددوا الرد', 'إزاي تعرض قيمة مش سعر', 'متابعة من غير إزعاج'],
        en: ['The two lines that decide the reply', 'Selling value before price', 'Following up without nagging'],
      },
    },
  },
];

export const courseMinutes = (c) => c.modules.reduce((sum, m) => sum + m.lessons.reduce((s, l) => s + l.m, 0), 0);
export const courseLessons = (c) => c.modules.reduce((sum, m) => sum + m.lessons.length, 0);
export const courseHours = (c) => Math.round((courseMinutes(c) / 60) * 10) / 10;

export const getCourse = (slug) => courses.find((c) => c.slug === slug);
export const featuredCourses = courses.filter((c) => c.featured);

export const platformStats = {
  courses: courses.length,
  lessons: courses.reduce((s, c) => s + courseLessons(c), 0),
  hours: Math.round(courses.reduce((s, c) => s + courseMinutes(c), 0) / 60),
  students: 3480,
  rating: 4.8,
};

export const TESTIMONIALS = [
  {
    name: { ar: 'أحمد صابر', en: 'Ahmed Saber' },
    role: { ar: 'مطور Flutter — القاهرة', en: 'Flutter developer — Cairo' },
    quote: {
      ar: 'كنت بكتب كود من غير ما أعرف أنظّمه. بعد مسار Flutter بقيت أبني التطبيق على مراحل واضحة، وأول تطبيق ليّا نزل على المتجر.',
      en: 'I used to write code with no structure. After the Flutter track I build in clear stages, and my first app is on the store.',
    },
  },
  {
    name: { ar: 'منة الله حسن', en: 'Menna Hassan' },
    role: { ar: 'مصممة بتتعلم برمجة', en: 'Designer learning to code' },
    quote: {
      ar: 'أنا مش من خلفية تقنية، والشرح كان بيبدأ من اللي أعرفه. أحسن حاجة إن كل درس بيطلع فيه حاجة شغالة قدامي.',
      en: 'I am not from a technical background and the teaching started from what I knew. Best part: every lesson ends with something working.',
    },
  },
  {
    name: { ar: 'كريم عبد الرحمن', en: 'Karim Abdelrahman' },
    role: { ar: 'فريلانسر — الإسكندرية', en: 'Freelancer — Alexandria' },
    quote: {
      ar: 'مسار الأتمتة غيّر شغلي مع العملاء. بقيت أسلّم workflows بـn8n بدل ما أقعد أرد على نفس الأسئلة كل يوم.',
      en: 'The automation track changed my client work. I deliver n8n workflows instead of answering the same questions every day.',
    },
  },
  {
    name: { ar: 'سارة مصطفى', en: 'Sara Mostafa' },
    role: { ar: 'طالبة هندسة', en: 'Engineering student' },
    quote: {
      ar: 'الـvibe coding خلاني أخلص مشروع التخرج في وقت أقل، والأهم إني فاهمة الكود مش بس شغالة.',
      en: 'Vibe coding got my graduation project done faster, and more importantly I understand the code, not just run it.',
    },
  },
  {
    name: { ar: 'يوسف الشريف', en: 'Youssef El-Sherif' },
    role: { ar: 'مطور ويب', en: 'Web developer' },
    quote: {
      ar: 'الجزء بتاع النشر على المتاجر لوحده يستاهل. كنت برفض مشاريع موبايل بسبب الخوف من المراجعة.',
      en: 'The store-publishing part alone is worth it. I used to turn down mobile projects because of review anxiety.',
    },
  },
  {
    name: { ar: 'نور الدين', en: 'Nour Eldin' },
    role: { ar: 'صاحب وكالة صغيرة', en: 'Small agency owner' },
    quote: {
      ar: 'دخلت عشان أتعلم، لقيت طريقة تفكير بتخليني أقيّم أي فكرة SaaS قبل ما أحرق وقت الفريق.',
      en: 'I came to learn and found a way of thinking that lets me judge a SaaS idea before the team burns time on it.',
    },
  },
];
