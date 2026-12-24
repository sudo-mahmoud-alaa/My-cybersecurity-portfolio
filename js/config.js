/**
 * ============================================================================
 * MAHMOUD ALAA MOHAMED — CYBERSECURITY & WAPT PORTFOLIO CONFIGURATION
 * ============================================================================
 * Edit your social links, future project writeups, or profile details here.
 * All UI copy supports full English (EN) and Arabic (AR) localization.
 */

const PORTFOLIO_CONFIG = {
  profile: {
    nameEn: "Mahmoud Alaa Mohamed",
    nameAr: "محمود علاء محمد",
    shortNameEn: "Mahmoud Alaa",
    shortNameAr: "محمود علاء",
    initials: "MA",
    email: "mahmoud22alaa9@gmail.com",
    phoneDisplay: "+20 111 106 4128",
    phoneRaw: "+201111064128",
    cvPath: "assets/Mahmoud-Alaa-CV.pdf",
    profileImage: "assets/profile.jpg"
  },

  /**
   * Editable Social Links
   * Replace the placeholder URLs below with your real profile links.
   * Set `isPlaceholder: false` once you add your live URL.
   */
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "Mahmoud Alaa",
      url: "https://www.linkedin.com/in/mahmoud-alaa-98b16731b",
      isPlaceholder: false,
      accent: "cyan"
    },
    {
      id: "github",
      label: "GitHub",
      handle: "sudo-mahmoud-alaa",
      url: "https://github.com/sudo-mahmoud-alaa",
      isPlaceholder: false,
      accent: "violet"
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      handle: "+20 111 106 4128",
      url: "https://wa.me/201111064128",
      isPlaceholder: false,
      accent: "teal"
    },
    {
      id: "telegram",
      label: "Telegram",
      handle: "@mahmoud_alaa2006",
      url: "https://t.me/mahmoud_alaa2006",
      isPlaceholder: false,
      accent: "cyan"
    },
    {
      id: "facebook",
      label: "Facebook",
      handle: "Mahmoud Alaa",
      url: "https://www.facebook.com/share/1A9ZYTwvYH/",
      isPlaceholder: false,
      accent: "violet"
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@mahmoudalaa224",
      url: "https://www.instagram.com/mahmoudalaa224?knvt=N2NhZGEweHFpMWc5",
      isPlaceholder: false,
      accent: "coral"
    }
  ],

  /**
   * Hero HTTP Inspector Educational Samples
   * Simulated lab traffic illustrating WAPT analysis workflows.
   */
  httpSamples: [
    {
      tag: "LAB // SQLi ANALYSIS",
      method: "GET",
      endpoint: "/filter?category=Gifts' OR 1=1--",
      host: "academy-lab.local",
      status: "200 OK",
      statusClass: "ok",
      headers: [
        "User-Agent: Mozilla/5.0 (Kali; Linux x86_64)",
        "X-Lab-Tool: Burp Suite Repeater",
        "Content-Type: text/html; charset=utf-8"
      ],
      noteEn: "Analyzing query response anomalies & parameterized query defense.",
      noteAr: "تحليل شذوذ استجابة الاستعلام وفهم الحماية بالاستعلامات المجهزة."
    },
    {
      tag: "LAB // XSS CONTEXT",
      method: "GET",
      endpoint: "/search?q=%3Csvg%2Fonload%3Dalert(1)%3E",
      host: "sandbox-target.local",
      status: "200 OK",
      statusClass: "warn",
      headers: [
        "Content-Security-Policy: missing",
        "X-XSS-Protection: 0",
        "Reflection: Unencoded DOM sink"
      ],
      noteEn: "Inspecting output encoding and Content-Security-Policy headers.",
      noteAr: "فحص ترميز المخرجات وترويسات Content-Security-Policy."
    },
    {
      tag: "LAB // IDOR & ACCESS",
      method: "GET",
      endpoint: "/api/v1/account?user_id=1042",
      host: "lab-portal.local",
      status: "403 / CHECK",
      statusClass: "info",
      headers: [
        "Cookie: session=eyJhbGciOi...",
        "Authorization: Bearer <lab_token>",
        "Test: Horizontal privilege boundary"
      ],
      noteEn: "Verifying server-side object ownership checks across sessions.",
      noteAr: "التحقق من صلاحيات الوصول للموارد على مستوى الخادم بين الجلسات."
    }
  ],

  /**
   * Vulnerability Study Categories (Areas of Study & Lab Practice)
   */
  vulnerabilities: [
    {
      id: "sqli",
      name: "SQL Injection (SQLi)",
      category: "injection",
      en: "Studying UNION-based, error-based, and blind SQLi in controlled labs, alongside prepared statement remediation.",
      ar: "دراسة ثغرات حقن SQL بأنواعها في معامل تدريبية، وفهم الحماية عبر الاستعلامات المجهزة."
    },
    {
      id: "xss",
      name: "Cross-Site Scripting (XSS)",
      category: "injection",
      en: "Practicing Reflected, Stored, and DOM-based XSS contexts, HTML/JS encoding, and CSP defenses.",
      ar: "التدرب على ثغرات XSS المنعكسة والمخزنة وثغرات DOM وطرق الترميز الآمن وCSP."
    },
    {
      id: "idor",
      name: "IDOR",
      category: "access",
      en: "Learning how insecure direct object references expose unauthorized records and how access control stops them.",
      ar: "تعلم كيفية اكتشاف المراجع المباشرة غير الآمنة للكائنات وضبط صلاحيات الوصول."
    },
    {
      id: "bac",
      name: "Broken Access Control",
      category: "access",
      en: "Exploring vertical and horizontal privilege escalation scenarios in web application endpoints.",
      ar: "استكشاف سيناريوهات تصعيد الصلاحيات الأفقي والعمودي في نقاط نهاية تطبيقات الويب."
    },
    {
      id: "auth",
      name: "Authentication Vulnerabilities",
      category: "access",
      en: "Studying session management flaws, weak login workflows, password reset logic, and MFA bypass concepts.",
      ar: "دراسة عيوب إدارة الجلسات، وآليات تسجيل الدخول، ومنطق إعادة تعيين كلمة المرور."
    },
    {
      id: "misconfig",
      name: "Security Misconfiguration",
      category: "config",
      en: "Identifying exposed debug endpoints, verbose error stacks, missing security headers, and default settings.",
      ar: "التعرف على الإعدادات غير الآمنة، ورسائل الخطأ المفصلة، ونقص ترويسات الحماية."
    },
    {
      id: "serverside",
      name: "Server-Side Vulnerabilities",
      category: "server",
      en: "Understanding how backend request handling, template engines, and server-side processing introduce risk.",
      ar: "فهم كيفية نشوء الثغرات في معالجة الطلبات على الخادم ومحركات القوالب."
    },
    {
      id: "logic",
      name: "Business Logic Vulnerabilities",
      category: "config",
      en: "Studying workflow assumptions, multi-step state flaws, and unintended feature interactions.",
      ar: "دراسة عيوب منطق العمل وافتراضات تدفق العمليات متعددة الخطوات في التطبيقات."
    },
    {
      id: "infodisc",
      name: "Information Disclosure",
      category: "config",
      en: "Learning to spot leaked metadata, backup files, source hints, and sensitive data in HTTP responses.",
      ar: "تعلم رصد تسريب البيانات الحساسة، والملفات الاحتياطية، والمعلومات الزائدة في استجابات HTTP."
    },
    {
      id: "fileupload",
      name: "File Upload Vulnerabilities",
      category: "server",
      en: "Studying MIME-type validation flaws, path handling, and safe file upload isolation practices.",
      ar: "دراسة عيوب التحقق من الملفات المرفوعة وآليات عزل وتأمين رفع الملفات."
    },
    {
      id: "csrf",
      name: "CSRF",
      category: "access",
      en: "Understanding cross-site request forgery mechanics, SameSite cookies, and anti-CSRF tokens.",
      ar: "فهم آلية تزوير الطلبات عبر المواقع، وخصائص SameSite، ورموز الحماية ضد CSRF."
    },
    {
      id: "ssrf",
      name: "SSRF",
      category: "server",
      en: "Studying server-side request forgery concepts and how internal network boundaries are protected.",
      ar: "دراسة مفهوم تزوير الطلبات من جانب الخادم وكيفية حماية الشبكات الداخلية."
    },
    {
      id: "pathtraversal",
      name: "Path Traversal",
      category: "server",
      en: "Practicing directory traversal sequence analysis and secure filesystem path canonicalization.",
      ar: "التدرب على تحليل مسارات الملفات وفهم التحقق الصارم من المسارات على الخادم."
    }
  ],

  /**
   * Technical Skills & Toolkit (NO invented numerical percentages)
   */
  skills: [
    // Programming
    { name: "Python", category: "programming", badgeEn: "Scripting & Automation", badgeAr: "السكربتات والأتمتة", icon: "code" },
    { name: "C++", category: "programming", badgeEn: "Core Programming", badgeAr: "برمجة أساسية", icon: "code" },
    { name: "C", category: "programming", badgeEn: "Low-Level Foundations", badgeAr: "أساسيات منخفضة المستوى", icon: "code" },
    { name: "Java", category: "programming", badgeEn: "Object-Oriented", badgeAr: "برمجة كائنية", icon: "code" },
    { name: "JavaScript", category: "programming", badgeEn: "Client & DOM Logic", badgeAr: "منطق الواجهة وDOM", icon: "code" },
    { name: "PHP", category: "programming", badgeEn: "Backend Web Logic", badgeAr: "منطق الخادم", icon: "code" },

    // Web Development
    { name: "HTML", category: "web", badgeEn: "Document Structure", badgeAr: "بنية صفحات الويب", icon: "globe" },
    { name: "CSS", category: "web", badgeEn: "Styling & Layout", badgeAr: "التنسيق والتصميم", icon: "globe" },
    { name: "JavaScript (Web)", category: "web", badgeEn: "Browser APIs & Events", badgeAr: "واجهات المتصفح", icon: "globe" },
    { name: "PHP (Web)", category: "web", badgeEn: "Server-Side Rendering", badgeAr: "معالجة جانب الخادم", icon: "globe" },
    { name: "SQL", category: "web", badgeEn: "Relational Queries", badgeAr: "استعلامات قواعد البيانات", icon: "database" },

    // Cybersecurity Tools
    { name: "Burp Suite", category: "tools", badgeEn: "HTTP Proxy & Repeater", badgeAr: "فحص واعتراض HTTP", icon: "shield" },
    { name: "Kali Linux", category: "tools", badgeEn: "Security Environment", badgeAr: "بيئة اختبار الاختراق", icon: "terminal" },
    { name: "Nmap", category: "tools", badgeEn: "Network Discovery", badgeAr: "استكشاف الشبكات", icon: "radar" },
    { name: "Wireshark", category: "tools", badgeEn: "Packet Inspection", badgeAr: "تحليل الحزم الشبكية", icon: "radar" },
    { name: "Metasploit", category: "tools", badgeEn: "Security Framework", badgeAr: "إطار عمل أمني", icon: "shield" },
    { name: "Gobuster", category: "tools", badgeEn: "Directory Enumeration", badgeAr: "تعداد المسارات", icon: "search" },
    { name: "ffuf", category: "tools", badgeEn: "Web Fuzzing", badgeAr: "فحص وتخمين الويب", icon: "search" },
    { name: "SQLmap", category: "tools", badgeEn: "SQLi Lab Testing", badgeAr: "اختبار SQLi في المعامل", icon: "terminal" },

    // Fundamentals
    { name: "Computer Networking", category: "fundamentals", badgeEn: "TCP/IP, DNS, Routing", badgeAr: "الشبكات وTCP/IP وDNS", icon: "network" },
    { name: "Databases", category: "fundamentals", badgeEn: "Schema & Query Logic", badgeAr: "قواعد البيانات والاستعلام", icon: "database" },
    { name: "Linux Fundamentals", category: "fundamentals", badgeEn: "CLI, Permissions, Shell", badgeAr: "أساسيات لينكس والطرفية", icon: "terminal" },
    { name: "HTTP / HTTPS", category: "fundamentals", badgeEn: "Headers, Cookies, TLS", badgeAr: "بروتوكول الويب والترويسات", icon: "globe" },
    { name: "Problem Solving", category: "fundamentals", badgeEn: "Analytical Thinking", badgeAr: "التفكير التحليلي", icon: "cpu" }
  ],

  /**
   * Editable Future Project / Writeup Cards
   * Add your real GitHub repositories, lab writeups, and screenshots here as you build them.
   */
  futureProjects: [
    {
      slot: "SLOT 01",
      statusEn: "Ready for Future Writeup",
      statusAr: "جاهز لإضافة تقرير معمل مستقبلي",
      titleEn: "PortSwigger Lab Writeups Collection",
      titleAr: "مجموعة تقارير معامل PortSwigger",
      descEn: "Editable template slot reserved for documenting SQLi, XSS, and IDOR lab methodologies, payloads, and remediation notes.",
      descAr: "بطاقة قابلة للتعديل مخصصة لتوثيق منهجية حل معامل SQLi وXSS وIDOR وملاحظات الحماية.",
      tags: ["Writeups", "PortSwigger", "WAPT"],
      repoUrl: "" // Add your GitHub repo URL when ready
    },
    {
      slot: "SLOT 02",
      statusEn: "Ready for Future Tool / Script",
      statusAr: "جاهز لإضافة أداة أو سكربت مستقبلي",
      titleEn: "Web Reconnaissance & Automation Scripts",
      titleAr: "سكربتات الاستطلاع وأتمتة الفحص",
      descEn: "Editable template slot reserved for future Python security utilities, HTTP header analyzers, or enumeration helpers.",
      descAr: "بطاقة قابلة للتعديل مخصصة لأدوات Python الأمنية المستقبلية ومحللات ترويسات HTTP.",
      tags: ["Python", "Recon", "Automation"],
      repoUrl: "" // Add your GitHub repo URL when ready
    },
    {
      slot: "SLOT 03",
      statusEn: "Ready for Future Case Study",
      statusAr: "جاهز لإضافة دراسة حالة مستقبلية",
      titleEn: "Web Security Lab & Methodology Notes",
      titleAr: "ملاحظات ومنهجية اختبار تطبيقات الويب",
      descEn: "Editable template slot for future checklists, Burp Suite workflows, screenshots, and ethical security research notes.",
      descAr: "بطاقة قابلة للتعديل لقوائم الفحص المستقبلية وسير عمل Burp Suite ولقطات الشاشة.",
      tags: ["Methodology", "Burp Suite", "Notes"],
      repoUrl: "" // Add your GitHub repo URL when ready
    }
  ]
};

/**
 * Full Bilingual Translations (EN / AR)
 */
const TRANSLATIONS = {
  en: {
    pageTitle: "Mahmoud Alaa Mohamed — Cybersecurity & WAPT Portfolio",
    preloaderStatus: "INITIALIZING WAPT RESEARCH INTERFACE...",
    nav: {
      brandSub: "WAPT Student",
      about: "About",
      expertise: "Expertise",
      skills: "Skills",
      labs: "Labs",
      terminal: "Terminal",
      contact: "Contact Me",
      themeTooltip: "Toggle Dark / Light Mode",
      langTooltip: "Switch to Arabic"
    },
    hero: {
      badge: "Faculty of Science · IT Dept · WAPT Student",
      headline: "I Explore the Weak Points of the Web.",
      subtext: "I'm Mahmoud Alaa, a cybersecurity student passionate about Web Application Penetration Testing, vulnerability research, and understanding how web applications can be secured.",
      ctaPrimary: "Explore My Journey",
      ctaTerminal: "Launch Terminal",
      ctaCv: "Download CV",
      metaFocusLabel: "Current Focus",
      metaFocusValue: "Web Application Pentesting",
      metaLabLabel: "Active Labs",
      metaLabValue: "PortSwigger Academy",
      metaMindsetLabel: "Mindset",
      metaMindsetValue: "Learn. Test. Improve.",
      radarLabel: "LIVE LAB TELEMETRY",
      radarStatus: "SCANNING SANDBOX",
      floatCard1Title: "Burp Repeater",
      floatCard1Sub: "HTTP Request & Response Analysis",
      floatCard2Title: "OWASP Study Track",
      floatCard2Sub: "SQLi · XSS · IDOR · Access Control"
    },
    about: {
      eyebrow: "01 // ABOUT ME",
      title: "Curiosity Is My Favorite Exploit.",
      p1: "I'm Mahmoud Alaa Mohamed, a student at the Faculty of Science, Information Technology Department.",
      p2: "I'm passionate about cybersecurity and particularly interested in understanding how web applications work, identifying their weaknesses, and learning how to secure them.",
      p3: "My current focus is Web Application Penetration Testing. I continuously improve my skills through practical labs, security research, and hands-on experimentation.",
      eduLabel: "Education",
      eduValue: "Faculty of Science — Information Technology Department",
      specLabel: "Current Specialization",
      specValue: "Web Application Penetration Testing (WAPT)",
      statusLabel: "Current Stage",
      statusValue: "Cybersecurity Student · Active Hands-On Learner",
      interestsTitle: "Professional Interests",
      interests: [
        "Web Application Security",
        "Web Penetration Testing",
        "Vulnerability Research",
        "Bug Bounty Hunting",
        "Ethical Hacking",
        "Security Testing",
        "Reconnaissance & Enumeration",
        "Security Research"
      ],
      imgBadge: "IT Student · WAPT Focus"
    },
    expertise: {
      eyebrow: "02 // AREAS OF STUDY & PRACTICE",
      title: "Building Offensive & Defensive Intuition",
      subtitle: "The domains and vulnerability classes below represent my active areas of study, lab practice, and technical research—not claims of real-world production discoveries.",
      pillars: [
        {
          num: "01",
          title: "Web Application Penetration Testing",
          desc: "Learning structured methodologies to analyze web architecture, inspect HTTP workflows, and test application security controls."
        },
        {
          num: "02",
          title: "Vulnerability Research",
          desc: "Studying root causes behind web security flaws, analyzing how exploits behave in lab environments, and understanding remediation."
        },
        {
          num: "03",
          title: "Reconnaissance & Enumeration",
          desc: "Practicing asset discovery, directory and parameter enumeration, and technology fingerprinting using industry-standard tools."
        },
        {
          num: "04",
          title: "Web Security Testing",
          desc: "Testing authentication flows, session handling, input validation, and authorization boundaries in dedicated practice labs."
        },
        {
          num: "05",
          title: "Bug Bounty Learning",
          desc: "Preparing foundational skills in ethical disclosure, clear vulnerability documentation, and reproducible proof-of-concept reporting."
        }
      ],
      matrixTitle: "Vulnerability Study Matrix",
      matrixHint: "Select a category to filter — all items reflect active study & lab practice.",
      filters: {
        all: "All Categories",
        injection: "Injection",
        access: "Access & Auth",
        server: "Server-Side",
        config: "Logic & Config"
      }
    },
    skills: {
      eyebrow: "03 // TECHNICAL SKILLS & TOOLKIT",
      title: "Languages, Web Stack & Security Tools",
      subtitle: "Core programming languages, web technologies, networking fundamentals, and offensive security tools I use in my daily learning and lab sessions.",
      tabs: {
        all: "All Skills",
        programming: "Programming",
        web: "Web Development",
        tools: "Cybersecurity Tools",
        fundamentals: "Fundamentals"
      }
    },
    labs: {
      eyebrow: "04 // PRACTICAL LABS & LEARNING",
      title: "Hands-On Practice & Learning Log",
      subtitle: "Consistent daily practice in legal, controlled lab environments to turn theoretical security concepts into practical technical fluency.",
      psTitle: "PortSwigger Web Security Academy",
      psBadge: "Active Lab Track",
      psItems: [
        "SQL Injection Labs",
        "Cross-Site Scripting (XSS) Labs",
        "Web Security Fundamentals",
        "Access Control and IDOR Practice"
      ],
      prTitle: "Personal Practice & Workflow",
      prBadge: "Daily Routine",
      prItems: [
        "HTTP Request & Response Analysis",
        "Burp Suite Repeater & Proxy Inspection",
        "Web Application Reconnaissance & Enumeration",
        "Testing Authentication & Access Control",
        "Vulnerability Identification, Validation & Documentation"
      ],
      projectsTitle: "Editable Project & Writeup Showcase",
      projectsSubtitle: "Prepared slots for upcoming GitHub repositories, lab writeups, and screenshots. Edit them easily inside js/config.js once published.",
      slotCtaPending: "Configure URL in js/config.js",
      slotCtaLive: "View Repository"
    },
    terminal: {
      eyebrow: "05 // INTERACTIVE TERMINAL",
      title: "Query My Profile via CLI",
      subtitle: "Type a command below or click any quick-command chip to inspect my background, toolkit, and learning focus.",
      welcomeLine1: "Mahmoud Alaa WebSec Interactive Shell v1.0",
      welcomeLine2: "Type 'help' to see available commands, or click a shortcut below.",
      placeholder: "Type a command (e.g., whoami, skills, tools, help)...",
      runBtn: "Run"
    },
    contact: {
      eyebrow: "06 // CONTACT & CONNECT",
      title: "Let's Make the Web Safer.",
      subtitle: "Open to connecting with fellow cybersecurity students, researchers, mentors, and tech communities. Reach out directly via email, phone, or social platforms.",
      emailLabel: "Direct Email",
      phoneLabel: "Phone / WhatsApp",
      copyBtn: "Copy",
      copiedToast: "Copied to clipboard!",
      placeholderNotice: "Editable placeholder link — update in js/config.js",
      directEmailBtn: "Send Email",
      directCallBtn: "Call Now",
      socialsTitle: "Social & Developer Profiles"
    },
    footer: {
      role: "Cybersecurity Student · Web Application Penetration Testing",
      rights: "All rights reserved.",
      backToTop: "Back to Top"
    }
  },

  ar: {
    pageTitle: "محمود علاء محمد — معرض أعمال الأمن السيبراني واختبار اختراق الويب",
    preloaderStatus: "جاري تهيئة واجهة أبحاث أمن الويب...",
    nav: {
      brandSub: "طالب WAPT",
      about: "نبذة عني",
      expertise: "مجالات الدراسة",
      skills: "المهارات",
      labs: "المعامل",
      terminal: "الطرفية",
      contact: "تواصل معي",
      themeTooltip: "تبديل الوضع الداكن / الفاتح",
      langTooltip: "التبديل إلى الإنجليزية"
    },
    hero: {
      badge: "كلية العلوم · قسم تقنية المعلومات · طالب WAPT",
      headline: "أستكشف نقاط الضعف في تطبيقات الويب.",
      subtext: "أنا محمود علاء، طالب أمن سيبراني شغوف باختبار اختراق تطبيقات الويب (WAPT)، وبحث الثغرات الأمنية، وفهم كيفية تأمين تطبيقات الويب وحمايتها.",
      ctaPrimary: "استكشف مسار تعلّمي",
      ctaTerminal: "افتح الطرفية",
      ctaCv: "تحميل السيرة الذاتية",
      metaFocusLabel: "التركيز الحالي",
      metaFocusValue: "اختبار اختراق تطبيقات الويب",
      metaLabLabel: "منصة التدريب",
      metaLabValue: "PortSwigger Academy",
      metaMindsetLabel: "المنهجية",
      metaMindsetValue: "تعلّم. اختبر. طوّر.",
      radarLabel: "مراقبة المعمل المباشرة",
      radarStatus: "فحص بيئة التدريب",
      floatCard1Title: "Burp Repeater",
      floatCard1Sub: "تحليل طلبات واستجابات HTTP",
      floatCard2Title: "مسار دراسة OWASP",
      floatCard2Sub: "SQLi · XSS · IDOR · التحكم بالوصول"
    },
    about: {
      eyebrow: "01 // نبذة عني",
      title: "الفضول هو ثغرتي المفضلة.",
      p1: "أنا محمود علاء محمد، طالب في كلية العلوم – قسم تقنية المعلومات.",
      p2: "شغوف بالأمن السيبراني ومهتم بشكل خاص بفهم آلية عمل تطبيقات الويب، وتحديد نقاط ضعفها، وتعلّم أفضل الطرق لتأمينها.",
      p3: "تركيزي الحالي هو اختبار اختراق تطبيقات الويب (Web Application Penetration Testing)، وأعمل باستمرار على تطوير مهاراتي من خلال المعامل العملية والبحث الأمني والتجربة التطبيقية.",
      eduLabel: "التعليم الأكاديمي",
      eduValue: "كلية العلوم — قسم تقنية المعلومات",
      specLabel: "التخصص الحالي",
      specValue: "اختبار اختراق تطبيقات الويب (WAPT)",
      statusLabel: "المرحلة الحالية",
      statusValue: "طالب أمن سيبراني · متعلم عملي نشط",
      interestsTitle: "الاهتمامات المهنية",
      interests: [
        "أمن تطبيقات الويب",
        "اختبار اختراق الويب",
        "بحث الثغرات الأمنية",
        "صيد الثغرات (Bug Bounty)",
        "الاختراق الأخلاقي",
        "الاختبار الأمني",
        "الاستطلاع والتعداد (Recon)",
        "الأبحاث الأمنية"
      ],
      imgBadge: "طالب تقنية معلومات · WAPT"
    },
    expertise: {
      eyebrow: "02 // مجالات الدراسة والتدريب",
      title: "بناء الحس الأمني الهجومي والدفاعي",
      subtitle: "المجالات وفئات الثغرات التالية تمثل مسار دراستي النشط وتدريبي العملي داخل المعامل، وليس ادعاءً لاكتشافها في أنظمة إنتاج حقيقية.",
      pillars: [
        {
          num: "01",
          title: "اختبار اختراق تطبيقات الويب (WAPT)",
          desc: "تعلّم المنهجيات المنظمة لتحليل بنية تطبيقات الويب، وفحص تدفق طلبات HTTP، واختبار ضوابط الحماية."
        },
        {
          num: "02",
          title: "بحث الثغرات الأمنية",
          desc: "دراسة الأسباب الجذرية لثغرات الويب، وتحليل سلوك الاستغلال في بيئات المعامل، وفهم طرق المعالجة الآمنة."
        },
        {
          num: "03",
          title: "الاستطلاع والتعداد (Reconnaissance)",
          desc: "التدرب على استكشاف المسارات والمعاملات، وتحديد التقنيات المستخدمة باستخدام أدوات الأمن السيبراني القياسية."
        },
        {
          num: "04",
          title: "الاختبار الأمني للويب",
          desc: "اختبار آليات المصادقة، وإدارة الجلسات، والتحقق من المدخلات، وحدود الصلاحيات في معامل تدريبية مخصصة."
        },
        {
          num: "05",
          title: "تعلّم صيد الثغرات (Bug Bounty)",
          desc: "بناء المهارات الأساسية للإفصاح المسؤول، وتوثيق الثغرات بوضوح، وكتابة تقارير إثبات مفهوم قابلة لإعادة الإنتاج."
        }
      ],
      matrixTitle: "مصفوفة دراسة الثغرات الأمنية",
      matrixHint: "اختر فئة للتصفية — جميع العناصر تمثل مجالات دراسة وتدريب عملي.",
      filters: {
        all: "جميع الفئات",
        injection: "ثغرات الحقن",
        access: "الصلاحيات والمصادقة",
        server: "ثغرات الخادم",
        config: "المنطق والإعدادات"
      }
    },
    skills: {
      eyebrow: "03 // المهارات التقنية والأدوات",
      title: "لغات البرمجة وتقنيات الويب وأدوات الأمن",
      subtitle: "لغات البرمجة الأساسية، وتقنيات الويب، وأساسيات الشبكات، وأدوات الأمن السيبراني التي أستخدمها في التعلّم والتطبيق العملي.",
      tabs: {
        all: "جميع المهارات",
        programming: "البرمجة",
        web: "تطوير الويب",
        tools: "أدوات الأمن السيبراني",
        fundamentals: "الأساسيات التقنية"
      }
    },
    labs: {
      eyebrow: "04 // المعامل العملية ومسار التعلّم",
      title: "التطبيق العملي وسجل التعلّم",
      subtitle: "ممارسة يومية منتظمة في بيئات معامل قانونية ومُعدّة للتدريب لتحويل المفاهيم النظرية إلى مهارة عملية متقنة.",
      psTitle: "أكاديمية PortSwigger لأمن الويب",
      psBadge: "مسار معامل نشط",
      psItems: [
        "معامل ثغرات حقن SQL (SQL Injection)",
        "معامل ثغرات Cross-Site Scripting (XSS)",
        "أساسيات أمن تطبيقات الويب",
        "التدرب على ثغرات التحكم بالوصول وIDOR"
      ],
      prTitle: "الممارسة الشخصية ومنهجية العمل",
      prBadge: "تدريب يومي",
      prItems: [
        "تحليل طلبات واستجابات HTTP",
        "استخدام Burp Suite Repeater وفحص الطلبات",
        "الاستطلاع والتعداد لتطبيقات الويب",
        "اختبار المصادقة والتحكم في الصلاحيات",
        "تحديد الثغرات والتحقق منها وتوثيقها"
      ],
      projectsTitle: "بطاقات المشاريع والتقارير القابلة للتعديل",
      projectsSubtitle: "مساحات جاهزة لإضافة مستودعات GitHub وتقارير المعامل ولقطات الشاشة مستقبلاً بسهولة من خلال ملف js/config.js.",
      slotCtaPending: "أضف الرابط في js/config.js",
      slotCtaLive: "عرض المستودع"
    },
    terminal: {
      eyebrow: "05 // الطرفية التفاعلية",
      title: "استعرض ملفي عبر سطر الأوامر",
      subtitle: "اكتب أمراً في الأسفل أو اضغط على أي زر اختصار لاستعراض بياناتي، أدواتي، ومسار تعلّمي.",
      welcomeLine1: "الطرفية التفاعلية لملف محمود علاء لأمن الويب v1.0",
      welcomeLine2: "اكتب 'help' لعرض الأوامر المتاحة، أو اضغط على أحد الاختصارات بالأسفل.",
      placeholder: "اكتب أمراً (مثل: whoami, skills, tools, help)...",
      runBtn: "تنفيذ"
    },
    contact: {
      eyebrow: "06 // التواصل والروابط",
      title: "لنجعل الويب أكثر أماناً.",
      subtitle: "أرحّب بالتواصل مع طلاب الأمن السيبراني والباحثين والمهتمين بمجال أمن تطبيقات الويب. يمكنك التواصل مباشرة عبر البريد أو الهاتف أو المنصات الاجتماعية.",
      emailLabel: "البريد الإلكتروني المباشر",
      phoneLabel: "الهاتف / واتساب",
      copyBtn: "نسخ",
      copiedToast: "تم النسخ إلى الحافظة!",
      placeholderNotice: "رابط تجريبي قابل للتعديل في ملف js/config.js",
      directEmailBtn: "إرسال بريد",
      directCallBtn: "اتصال مباشر",
      socialsTitle: "الحسابات والمنصات الاجتماعية"
    },
    footer: {
      role: "طالب أمن سيبراني · اختبار اختراق تطبيقات الويب",
      rights: "جميع الحقوق محفوظة.",
      backToTop: "العودة للأعلى"
    }
  }
};
