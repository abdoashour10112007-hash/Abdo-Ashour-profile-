import type { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    fullName: {
      en: 'Abdo Ashour Kamal',
      ar: 'عبدو عاشور كمال',
    },
    displayName: {
      en: 'ABDO ASHOUR',
      ar: 'عبدو عاشور',
    },
    professionalTitle: {
      en: 'Software Developer | AI Enthusiast | Technology Educator',
      ar: 'مطور برمجيات | شغوف بالذكاء الاصطناعي | مدرب تقني',
    },
    heroHeadlineRole: {
      en: 'Software Developer & AI Enthusiast',
      ar: 'مطور برمجيات وشغوف بالذكاء الاصطناعي',
    },
    heroIntro: {
      en: "I'm a technology enthusiast and Computer Science student passionate about software development, artificial intelligence, and building meaningful digital solutions. I enjoy transforming real-world problems into practical technology projects and sharing knowledge through education.",
      ar: 'أنا شغوف بالتكنولوجيا وطالب في علوم الحاسب مهتم بتطوير البرمجيات والذكاء الاصطناعي وبناء حلول رقمية هادفة. أستمتع بتحويل المشكلات الواقعية إلى مشاريع تقنية عملية ومشاركة المعرفة من خلال التعليم والتدريب.',
    },
    availabilityIndicator: {
      en: 'Open to academic collaborations & community tech initiatives · Luxor, Egypt',
      ar: 'منفتح للتعاون الأكاديمي والمبادرات التقنية المجتمعية · الأقصر، مصر',
    },
    aboutLead: {
      en: 'Bridging foundational computer science, artificial intelligence exploration, and community-driven technology education from Luxor University.',
      ar: 'الجمع بين أسس علوم الحاسب، واستكشاف الذكاء الاصطناعي، والتعليم التقني المجتمعي انطلاقاً من جامعة الأقصر.',
    },
    aboutParagraphs: {
      en: [
        'As a first-year student at the Faculty of Computers and Information, Luxor University, I approach software engineering as a practical craft rooted in problem-solving, clean system design, and continuous learning.',
        'My curiosity extends across programming fundamentals, full-stack web architectures, database modeling, and emerging artificial intelligence workflows—focusing on how thoughtful digital tools can serve libraries, learners, and local communities.',
        'Beyond writing code, I actively share foundational programming concepts as a volunteer and course trainer, helping new learners build confidence in computational thinking and collaborative engineering.',
      ],
      ar: [
        'بصفتي طالباً في الفرقة الأولى بكلية الحاسبات والمعلومات بجامعة الأقصر، أتعامل مع هندسة البرمجيات كحرفة عملية ترتكز على حل المشكلات وتصميم الأنظمة بوضوح والتعلم المستمر.',
        'يمتد اهتمامي ليشمل أساسيات البرمجة، وتطوير تطبيقات الويب، وقواعد البيانات، وتطبيقات الذكاء الاصطناعي الناشئة—مع التركيز على تسخير الأدوات الرقمية لخدمة المكتبات والمتعلمين والمجتمع المحلي.',
        'وإلى جانب كتابة الشيفرة البرمجية، أشارك بنشاط في تدريب وتوجيه المبتدئين في أساسيات البرمجة والتفكير الخوارزمي من خلال المبادرات التعليمية والأنشطة التطوعية.',
      ],
    },
    aboutPillars: [
      {
        id: 'pillar-dev',
        title: {
          en: 'Software Development & Problem Solving',
          ar: 'تطوير البرمجيات وحل المشكلات',
        },
        description: {
          en: 'Designing structured applications across C++, Python, C#, JavaScript, and SQL to solve concrete operational and educational challenges.',
          ar: 'تصميم تطبيقات منظمة باستخدام C++ وPython وC# وJavaScript وSQL لمعالجة تحديات تعليمية وتنظيمية واقعية.',
        },
      },
      {
        id: 'pillar-ai',
        title: {
          en: 'Artificial Intelligence Curiosity',
          ar: 'الشغف بالذكاء الاصطناعي',
        },
        description: {
          en: 'Exploring intelligent educational tools, guided learning systems, and data visualization workflows that make technical concepts accessible.',
          ar: 'استكشاف الأدوات التعليمية الذكية وأنظمة التعلم الموجهة وتقنيات تصور البيانات لتبسيط المفاهيم التقنية.',
        },
      },
      {
        id: 'pillar-edu',
        title: {
          en: 'Technology Education & Community',
          ar: 'التعليم التقني والمشاركة المجتمعية',
        },
        description: {
          en: 'Teaching introductory programming to groups of learners and contributing to youth-led initiatives in Luxor.',
          ar: 'تدريس أساسيات البرمجيات لمجموعات من المتعلمين والمساهمة في المبادرات الشبابية والمجتمعية في الأقصر.',
        },
      },
    ],
    location: {
      en: 'Luxor, Egypt',
      ar: 'الأقصر، مصر',
    },
    university: {
      en: 'Luxor University',
      ar: 'جامعة الأقصر',
    },
    faculty: {
      en: 'Faculty of Computers and Information',
      ar: 'كلية الحاسبات والمعلومات',
    },
    academicStatus: {
      en: 'First-Year University Student',
      ar: 'طالب جامعي — الفرقة الأولى',
    },
    expectedGraduation: '2029',
    email: 'Abdoashour10112007@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/abdo-ashour-81483b44a',
    githubUrl: '',
    portraitUrl: '',
    cvPdfUrl: '',
    cvFileName: '',
  },
  skillCategories: [
    {
      id: 'cat-programming',
      title: {
        en: 'Programming',
        ar: 'لغات البرمجة',
      },
      subtitle: {
        en: 'Core languages for algorithms, problem-solving, and software logic',
        ar: 'اللغات الأساسية للخوارزميات وحل المشكلات ومنطق البرمجيات',
      },
      items: [
        { id: 'skill-cpp', name: 'C++', iconKey: 'terminal' },
        { id: 'skill-python', name: 'Python', iconKey: 'code' },
        { id: 'skill-csharp', name: 'C#', iconKey: 'cpu' },
        { id: 'skill-js', name: 'JavaScript', iconKey: 'braces' },
      ],
    },
    {
      id: 'cat-web',
      title: {
        en: 'Web Development',
        ar: 'تطوير الويب',
      },
      subtitle: {
        en: 'Semantic interfaces, responsive styling, and server-side JavaScript',
        ar: 'واجهات الويب الدلالية والتصميم المتجاوب وبرمجة الخادم',
      },
      items: [
        { id: 'skill-html', name: 'HTML', iconKey: 'layout' },
        { id: 'skill-css', name: 'CSS', iconKey: 'palette' },
        { id: 'skill-nodejs', name: 'Node.js', iconKey: 'server' },
      ],
    },
    {
      id: 'cat-database',
      title: {
        en: 'Database',
        ar: 'قواعد البيانات',
      },
      subtitle: {
        en: 'Structured relational schema design and data querying',
        ar: 'تصميم الجداول العلائقية المهيكلة واستعلام البيانات',
      },
      items: [
        { id: 'skill-sql', name: 'SQL', iconKey: 'database' },
      ],
    },
  ],
  projects: [
    {
      id: 'proj-devacademy',
      slug: 'devacademy',
      numberLabel: '01',
      title: {
        en: 'DevAcademy',
        ar: 'DevAcademy — منصة التعليم التقني',
      },
      category: {
        en: 'EdTech & AI Learning Platform',
        ar: 'تكنولوجيا التعليم والذكاء الاصطناعي',
      },
      stageLabel: {
        en: 'Platform Architecture & Concept',
        ar: 'تصميم معماري ومفهوم منصة',
      },
      year: '2025',
      shortDescription: {
        en: 'An educational platform focused on programming and artificial intelligence, unifying video lessons, PDF guides, quizzes, practical projects, and dedicated student and admin dashboards.',
        ar: 'منصة تعليمية متخصصة في البرمجة والذكاء الاصطناعي تجمع بين دروس الفيديو، وملفات PDF، والاختبارات، والمشاريع العملية، ولوحات تحكم للطلاب والإدارة.',
      },
      fullDescription: {
        en: 'DevAcademy is envisioned as a structured bilingual learning environment for aspiring programmers and AI learners. Rather than scattering tutorials across disconnected channels, the platform brings curated courses, downloadable study materials, assessments, and hands-on projects into one cohesive academic experience.',
        ar: 'تُصمَّم منصة DevAcademy كبيئة تعليمية منظمة لمتعلمي البرمجة والذكاء الاصطناعي. فبدلاً من تشتيت المصادر عبر قنوات متفرقة، توحّد المنصة المساقات التدريبية، والمواد المقروءة، والتقييمات، والمشاريع التطبيقية في تجربة أكاديمية متكاملة.',
      },
      problemStatement: {
        en: 'Beginners learning programming and artificial intelligence often struggle with fragmented study resources, lack of structured checkpoints, and minimal feedback between theory and practical implementation.',
        ar: 'يواجه المبتدئون في تعلم البرمجة والذكاء الاصطناعي تشتتاً في المصادر التعليمية، وغياباً للمسارات المرحلية الواضحة التي تربط الشرح النظري بالتطبيق العملي والتقييم.',
      },
      proposedSolution: {
        en: 'Design a modular learning platform featuring curated video tracks, structured PDF handbooks, interactive quizzes, project submissions, a personal student progress dashboard, and an administrative course management console.',
        ar: 'تصميم منصة تعليمية معيارية تضم مسارات فيديو متدرجة، ومذكرات PDF منظمة، واختبارات تفاعلية، ومتابعة للمشاريع العملية عبر لوحة تحكم للطالب وأخرى لإدارة المحتوى والمساقات.',
      },
      keyFeatures: {
        en: [
          'Structured programming and AI educational courses',
          'Video lessons paired with downloadable PDF learning materials',
          'Quizzes and milestone assessments to verify comprehension',
          'Practical project tracks bridging concepts and real code',
          'Dedicated student progress dashboard',
          'Administrative dashboard for full course and content management',
        ],
        ar: [
          'مساقات تعليمية منظمة في البرمجة والذكاء الاصطناعي',
          'دروس مرئية مقترنة بملفات PDF تعليمية قابلة للتحميل',
          'اختبارات وتقييمات دورية لقياس استيعاب المفاهيم',
          'مشاريع عملية تطبيقية تربط المعرفة بكتابة الشيفرة',
          'لوحة تحكم مخصصة لمتابعة تقدم الطالب',
          'لوحة إدارة متكاملة لتنظيم المساقات والمحتوى',
        ],
      },
      techStack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQL'],
      techStackNote: {
        en: 'Planned stack aligned with verified core skills; implementation details editable as development progresses.',
        ar: 'الحزمة التقنية المقترحة متوافقة مع المهارات الأساسية الموثقة وقابلة للتحديث مع تطور التنفيذ.',
      },
      coverImage: '/src/assets/images/project_devacademy_cover_1796065270484.jpg',
      screenshots: [],
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'proj-smart-library',
      slug: 'smart-misr-public-library',
      numberLabel: '02',
      title: {
        en: 'Smart Misr Public Library',
        ar: 'المكتبة الذكية — مكتبة مصر العامة بالأقصر',
      },
      category: {
        en: 'Library Management & Inventory',
        ar: 'إدارة المكتبات والمخزون الرقمي',
      },
      stageLabel: {
        en: 'System Design & Concept',
        ar: 'تصميم نظام ومفهوم تشغيلي',
      },
      year: '2025',
      shortDescription: {
        en: 'A smart library management and inventory system tailored for Misr Public Library – Luxor Branch, featuring barcode scanning, shelf location tracking, fast book search, and a bilingual interface.',
        ar: 'نظام ذكي لإدارة المكتبة والمخزون مصمم لمكتبة مصر العامة – فرع الأقصر، يدعم البحث السريع، ومسح الباركود، وتحديد مواقع الكتب، وواجهة عربية وإنجليزية.',
      },
      fullDescription: {
        en: 'Inspired directly by community involvement at Misr Public Library in Luxor, this system concept modernizes catalog lookup and physical inventory auditing for librarians and visitors alike, supporting seamless Arabic and English workflows.',
        ar: 'استُلهم هذا النظام من المشاركة المجتمعية المباشرة في مكتبة مصر العامة بالأقصر، ويهدف إلى تحديث آليات البحث في الفهرس وجرد الكتب وتنظيم الرفوف بواجهة ثنائية اللغة تدعم العربية والإنجليزية.',
      },
      problemStatement: {
        en: 'Manual catalog indexing and shelf verification across thousands of physical books slow down circulation workflows, make misplaced volumes harder to locate, and complicate routine inventory audits.',
        ar: 'يؤدي الاعتماد على الفهرسة اليدوية ومراجعة الرفوف تقليدياً إلى إبطاء عمليات البحث والإعارة وصعوبة تتبع الكتب غير المرتبة أو إجراء الجرد الدوري بدقة.',
      },
      proposedSolution: {
        en: 'Build a unified digital catalog with instant search, barcode scanning integration, structured shelf-location mapping, and real-time inventory records accessible in both Arabic and English.',
        ar: 'تطوير فهرس رقمي موحد يدعم البحث الفوري، وقراءة الباركود، وخرائط تحديد مواقع الأرفف والأقسام، وإدارة المخزون باللغتين العربية والإنجليزية.',
      },
      keyFeatures: {
        en: [
          'Structured digital book catalog with metadata indexing',
          'Fast multi-field book search by title, author, or category',
          'Barcode scanning workflow for check-in, check-out, and auditing',
          'Clear physical book location and shelf organization mapping',
          'Library inventory management and availability tracking',
          'Full Arabic and English bilingual user interface',
        ],
        ar: [
          'فهرس رقمي منظم للكتب مع تصنيف البيانات الوصفية',
          'بحث سريع ومتعدد الحقول بالعنوان أو المؤلف أو التصنيف',
          'دعم مسح الباركود لتسريع عمليات الجرد والإعارة',
          'تحديد دقيق لمواقع الكتب وتنظيم الأرفف والأقسام',
          'إدارة المخزون ومتابعة حالة توفر النسخ',
          'واجهة مستخدم متكاملة باللغتين العربية والإنجليزية',
        ],
      },
      techStack: ['C#', 'SQL', 'HTML', 'CSS', 'JavaScript'],
      techStackNote: {
        en: 'Conceptual architecture built around relational inventory storage and barcode workflows.',
        ar: 'معمارية مقترحة تعتمد على قواعد البيانات العلائقية وتكامل قراءة الباركود.',
      },
      coverImage: '/src/assets/images/project_smart_library_cover_1796065270634.jpg',
      screenshots: [],
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'proj-luxor-market',
      slug: 'luxor-market',
      numberLabel: '03',
      title: {
        en: 'LUXOR MARKET',
        ar: 'سوق الأقصر — LUXOR MARKET',
      },
      category: {
        en: 'Local Digital Marketplace Concept',
        ar: 'منصة تجارة محلية رقمية',
      },
      stageLabel: {
        en: 'Product Concept',
        ar: 'مفهوم منتج رقمي',
      },
      year: '2025',
      shortDescription: {
        en: 'A digital marketplace concept connecting authentic local Luxor products, artisans, and businesses directly with residents and visitors.',
        ar: 'مفهوم سوق رقمي يربط المنتجات الحرفية والتجارية المحلية في الأقصر مباشرة بالعملاء والزوار.',
      },
      fullDescription: {
        en: 'Luxor is home to rich artisanal heritage and vibrant local businesses. LUXOR MARKET explores a clean digital storefront platform designed to increase local visibility, simplify product discovery for visitors, and support regional commerce.',
        ar: 'تزخر الأقصر بالحرف اليدوية الأصيلة والأعمال التجارية المحلية. يستكشف مشروع سوق الأقصر منصة رقمية واضحة تساعد المتاجر والحرفيين المحليين على عرض منتجاتهم والوصول إلى السكان والزوار بسهولة.',
      },
      problemStatement: {
        en: 'Many talented local artisans and neighborhood businesses in Luxor lack an organized digital presence, making it difficult for visitors and new customers to discover authentic local goods online.',
        ar: 'يفتقر العديد من الحرفيين والمتاجر المحلية في الأقصر إلى حضور رقمي منظم، مما يصعّب على الزوار والعملاء اكتشاف المنتجات المحلية الأصيلة عبر الإنترنت.',
      },
      proposedSolution: {
        en: 'Provide a curated local commerce directory and marketplace interface featuring verified vendor profiles, structured product categories, and visitor-friendly discovery.',
        ar: 'توفير منصة عرض وتسوق محلية تضم ملفات تعريفية للبائعين المحليين، وتصنيفات واضحة للمنتجات، وتجربة تصفح ميسّرة للزوار.',
      },
      keyFeatures: {
        en: [
          'Curated directory highlighting local Luxor artisans and businesses',
          'Categorized product showcase designed for clarity and trust',
          'Bilingual discovery experience tailored for both locals and visitors',
          'Direct inquiry and local storefront connection pathways',
        ],
        ar: [
          'دليل منظم يبرز الحرفيين والمتاجر المحلية في الأقصر',
          'عرض مصنّف للمنتجات يركز على الوضوح والمصداقية',
          'تجربة تصفح ثنائية اللغة تناسب السكان المحليين والزوار',
          'قنوات تواصل مباشرة تربط العملاء بالمتاجر المحلية',
        ],
      },
      techStack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQL'],
      techStackNote: {
        en: 'Concept architecture focused on clean catalog browsing and vendor profiles.',
        ar: 'بنية مفاهيمية تركز على سهولة تصفح المنتجات وملفات المتاجر.',
      },
      coverImage: '/src/assets/images/project_luxor_market_cover_1796065271713.jpg',
      screenshots: [],
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'proj-mars-horizon',
      slug: 'mars-horizon',
      numberLabel: '04',
      title: {
        en: 'MARS HORIZON',
        ar: 'أفق المريخ — MARS HORIZON',
      },
      category: {
        en: 'NASA Space Apps Exploration Concept',
        ar: 'مفهوم استكشاف فضائي — تحدي ناسا',
      },
      stageLabel: {
        en: 'Hackathon / Space Apps Concept',
        ar: 'مفهوم تحدي تطبيقات الفضاء',
      },
      year: '2025',
      shortDescription: {
        en: 'A NASA Space Apps-related project concept centered on Mars exploration, interactive planetary maps, scientific data organization, and visual discovery.',
        ar: 'مفهوم مشروع مرتبط بتحدي ناسا لتطبيقات الفضاء يركز على استكشاف المريخ، والخرائط التفاعلية، وتنظيم البيانات العلمية وتصورها بصرياً.',
      },
      fullDescription: {
        en: 'MARS HORIZON translates complex Martian terrain and mission datasets into an approachable interactive exploration concept, empowering students and enthusiasts to inspect planetary landmarks and scientific telemetry visually.',
        ar: 'يهدف مفهوم MARS HORIZON إلى تحويل بيانات التضاريس والمهام الفضائية المريخية إلى تجربة استكشاف تفاعلية ميسّرة تتيح للطلاب والمهتمين تصفح المعالم والبيانات العلمية بصرياً.',
      },
      problemStatement: {
        en: 'Public planetary and space-mission datasets are often dense and difficult for students or non-specialists to explore interactively without specialized GIS tooling.',
        ar: 'غالباً ما تكون البيانات الفضائية والجيولوجية للمريخ معقدة ويصعب على الطلاب وغير المتخصصين استكشافها تفاعلياً دون أدوات متخصصة.',
      },
      proposedSolution: {
        en: 'Conceptualize an interactive Mars mapping and scientific visualization interface pairing topographic layers with structured landmark notes and mission data summaries.',
        ar: 'تصميم واجهة تفاعلية لخرائط المريخ وتصور البيانات العلمية تجمع بين طبقات التضاريس والمعلومات البحثية المبسطة.',
      },
      keyFeatures: {
        en: [
          'Interactive planetary map concept for Martian regions and landmarks',
          'Scientific dataset visualization and elevation context',
          'Educational mission summaries built for accessible exploration',
          'Modular frontend architecture ready for open planetary APIs',
        ],
        ar: [
          'خريطة تفاعلية لاستكشاف مناطق ومعالم كوكب المريخ',
          'تصور بصري للبيانات العلمية وخطوط الارتفاعات التضاريسية',
          'ملخصات علمية تعليمية مصممة لسهولة الاستكشاف',
          'بنية واجهة مرنة قابلة للربط بواجهات البيانات الفضائية المفتوحة',
        ],
      },
      techStack: ['Python', 'JavaScript', 'HTML', 'CSS'],
      techStackNote: {
        en: 'Concept visualization and data processing workflow.',
        ar: 'مفهوم يجمع بين تصور الواجهات ومعالجة البيانات العلمية.',
      },
      coverImage: '/src/assets/images/project_mars_horizon_cover_1796065270401.jpg',
      screenshots: [],
      githubUrl: '',
      liveDemoUrl: '',
    },
  ],
  achievements: [
    {
      id: 'ach-icpc-2025',
      title: {
        en: 'ICPC Programming Competition Participation & National Recognition',
        ar: 'المشاركة في مسابقة البرمجة التنافسية (ICPC) والمركز الثاني على مستوى الجمهورية',
      },
      organization: {
        en: 'GAMAL TECH Team · Competitive Programming',
        ar: 'فريق GAMAL TECH · البرمجة التنافسية',
      },
      year: '2025',
      teamOrScope: {
        en: 'Reported Achievement: Second Place at the Republic Level',
        ar: 'الإنجاز المُسجَّل: المركز الثاني على مستوى الجمهورية',
      },
      description: {
        en: 'Participated in ICPC-related algorithmic problem-solving and competitive programming activities in 2025 as part of the GAMAL TECH team, with a reported achievement of Second Place at the Republic Level.',
        ar: 'المشاركة في أنشطة ومنافسات البرمجة التنافسية المرتبطة بـ ICPC عام 2025 ضمن فريق GAMAL TECH، مع تسجيل تحقيق المركز الثاني على مستوى الجمهورية.',
      },
      category: 'competition',
      certificateId: 'cert-icpc-placeholder',
    },
    {
      id: 'ach-moys-volunteer',
      title: {
        en: 'Youth Technology & Community Volunteering',
        ar: 'العمل التطوعي التقني والمجتمعي مع وزارة الشباب والرياضة',
      },
      organization: {
        en: 'Egyptian Ministry of Youth and Sports',
        ar: 'وزارة الشباب والرياضة المصرية',
      },
      year: '2025',
      teamOrScope: {
        en: 'Volunteering & Youth Initiatives',
        ar: 'تطوع ومبادرات شبابية',
      },
      description: {
        en: 'Contributed as an active volunteer supporting youth programs, digital literacy initiatives, and community technology activities coordinated with the Egyptian Ministry of Youth and Sports.',
        ar: 'المساهمة بفاعلية في الأنشطة التطوعية ودعم البرامج الشبابية ومبادرات نشر الثقافة الرقمية والفعاليات المجتمعية بالتعاون مع وزارة الشباب والرياضة المصرية.',
      },
      category: 'volunteering',
      certificateId: 'cert-moys-placeholder',
    },
    {
      id: 'ach-programming-training',
      title: {
        en: 'Community Programming Training & Educational Outreach',
        ar: 'التدريب البرمجي والأنشطة التعليمية المجتمعية',
      },
      organization: {
        en: 'Misr Public Library – Luxor',
        ar: 'مكتبة مصر العامة – الأقصر',
      },
      year: '2025',
      teamOrScope: {
        en: 'Approximately 30 Learners Guided',
        ar: 'تدريب قرابة 30 متعلماً',
      },
      description: {
        en: 'Delivered structured introductory programming sessions and hands-on workshops, helping approximately 30 learners take their first steps in logic, problem-solving, and writing code.',
        ar: 'تقديم جلسات تدريبية منظمة وورش عمل تطبيقية في أساسيات البرمجة، مما ساعد قرابة 30 متعلماً على بناء أساس متين في التفكير المنطقي وكتابة الشيفرة.',
      },
      category: 'education',
      certificateId: 'cert-library-placeholder',
    },
  ],
  timeline: [
    {
      id: 'tl-trainer-library',
      role: {
        en: 'Basic Programming Course Trainer',
        ar: 'مدرب دورة أساسيات البرمجة',
      },
      organization: {
        en: 'Misr Public Library – Luxor',
        ar: 'مكتبة مصر العامة – الأقصر',
      },
      location: {
        en: 'Luxor, Egypt',
        ar: 'الأقصر، مصر',
      },
      period: {
        en: 'Community Training Initiative',
        ar: 'مبادرة تدريب مجتمعي',
      },
      entryType: 'training',
      summary: {
        en: 'Delivered introductory programming education and guided hands-on coding exercises in a supportive community learning setting.',
        ar: 'تقديم محتوى تعليمي في أساسيات البرمجة والإشراف على التمارين التطبيقية ضمن بيئة تعليمية مجتمعية داعمة.',
      },
      highlights: {
        en: [
          'Delivered introductory programming education tailored for beginners',
          'Worked closely with approximately 30 learners across guided sessions',
          'Participated in educational and community outreach activities at the library',
        ],
        ar: [
          'تقديم منهج تعريفي مبسط لأساسيات البرمجة للمبتدئين',
          'العمل المباشر مع قرابة 30 متعلماً عبر جلسات تدريبية منظمة',
          'المشاركة في الأنشطة التعليمية والفعاليات المجتمعية داخل المكتبة',
        ],
      },
    },
    {
      id: 'tl-moys-volunteer',
      role: {
        en: 'Youth & Technology Volunteer',
        ar: 'متطوع في البرامج الشبابية والتقنية',
      },
      organization: {
        en: 'Egyptian Ministry of Youth and Sports',
        ar: 'وزارة الشباب والرياضة المصرية',
      },
      location: {
        en: 'Luxor, Egypt',
        ar: 'الأقصر، مصر',
      },
      period: {
        en: 'Volunteering Activity',
        ar: 'نشاط تطوعي',
      },
      entryType: 'volunteering',
      summary: {
        en: 'Supported youth-focused educational initiatives, event coordination, and community engagement activities.',
        ar: 'دعم المبادرات التعليمية الموجهة للشباب وتنظيم الفعاليات والأنشطة المجتمعية.',
      },
      highlights: {
        en: [
          'Assisted in organizing educational and youth development activities',
          'Encouraged peer participation in technology and programming events',
        ],
        ar: [
          'المساهمة في تنظيم الفعاليات التعليمية وأنشطة تنمية الشباب',
          'تشجيع المشاركة الطلابية والشبابية في الأنشطة التقنية والبرمجية',
        ],
      },
    },
    {
      id: 'tl-luxor-uni',
      role: {
        en: 'B.Sc. Student — Computers and Information',
        ar: 'طالب بكلية الحاسبات والمعلومات',
      },
      organization: {
        en: 'Faculty of Computers and Information, Luxor University',
        ar: 'كلية الحاسبات والمعلومات، جامعة الأقصر',
      },
      location: {
        en: 'Luxor, Egypt',
        ar: 'الأقصر، مصر',
      },
      period: {
        en: 'First Year · Expected Graduation 2029',
        ar: 'الفرقة الأولى · التخرج المتوقع 2029',
      },
      entryType: 'academic',
      summary: {
        en: 'Pursuing undergraduate studies in computer science, building strong foundations in programming, algorithms, and software architecture.',
        ar: 'دراسة جامعية في علوم الحاسب وبناء أساس أكاديمي متين في البرمجة والخوارزميات وهندسة البرمجيات.',
      },
      highlights: {
        en: [
          'Academic Status: First-Year University Student',
          'Expected Graduation Year: 2029',
          'Active participant in competitive programming and student tech projects',
        ],
        ar: [
          'الحالة الأكاديمية: طالب جامعي في الفرقة الأولى',
          'سنة التخرج المتوقعة: 2029',
          'مشاركة فاعلة في البرمجة التنافسية والمشاريع التقنية الطلابية',
        ],
      },
    },
  ],
  certificates: [
    {
      id: 'cert-icpc-placeholder',
      title: {
        en: 'ICPC Competitive Programming — GAMAL TECH',
        ar: 'شهادة مسابقة البرمجة التنافسية ICPC — فريق GAMAL TECH',
      },
      issuer: {
        en: 'ICPC / Competitive Programming Track',
        ar: 'مسابقة ICPC للبرمجة التنافسية',
      },
      category: {
        en: 'Competitions',
        ar: 'المسابقات',
      },
      issueDate: '2025',
      imageUrl: '',
      isEditablePlaceholder: true,
      notes: {
        en: 'Upload-ready credential slot for 2025 ICPC participation and GAMAL TECH team recognition (Second Place at the Republic Level).',
        ar: 'مساحة جاهزة لرفع صورة شهادة المشاركة في مسابقة ICPC لعام 2025 وإنجاز فريق GAMAL TECH (المركز الثاني على مستوى الجمهورية).',
      },
    },
    {
      id: 'cert-moys-placeholder',
      title: {
        en: 'Community & Youth Volunteering Recognition',
        ar: 'شهادة تقدير العمل التطوعي الشبابي',
      },
      issuer: {
        en: 'Egyptian Ministry of Youth and Sports',
        ar: 'وزارة الشباب والرياضة المصرية',
      },
      category: {
        en: 'Volunteering',
        ar: 'التطوع',
      },
      issueDate: '2025',
      imageUrl: '',
      isEditablePlaceholder: true,
      notes: {
        en: 'Upload-ready credential slot for volunteering recognition from the Egyptian Ministry of Youth and Sports.',
        ar: 'مساحة جاهزة لرفع صورة شهادة التطوع والأنشطة الشبابية الصادرة عن وزارة الشباب والرياضة المصرية.',
      },
    },
    {
      id: 'cert-library-placeholder',
      title: {
        en: 'Basic Programming Course Trainer Recognition',
        ar: 'شهادة تدريب دورة أساسيات البرمجة',
      },
      issuer: {
        en: 'Misr Public Library – Luxor',
        ar: 'مكتبة مصر العامة – الأقصر',
      },
      category: {
        en: 'Teaching & Training',
        ar: 'التدريب والتعليم',
      },
      issueDate: '2025',
      imageUrl: '',
      isEditablePlaceholder: true,
      notes: {
        en: 'Upload-ready credential slot documenting introductory programming training delivered to ~30 learners at Misr Public Library – Luxor.',
        ar: 'مساحة جاهزة لرفع شهادة أو توثيق تقديم دورة أساسيات البرمجة لقرابة 30 متعلماً بمكتبة مصر العامة بالأقصر.',
      },
    },
  ],
};
