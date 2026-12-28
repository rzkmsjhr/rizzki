/**
 * Bilingual helpers and UI copy dictionary for rizzki.id.
 * English lives at /, Indonesian lives at /id/.
 */
export type Locale = 'en' | 'id';

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALES: readonly Locale[] = ['en', 'id'];

export function alternateLocale(locale: Locale): Locale {
  return locale === 'en' ? 'id' : 'en';
}

export function stripLocalePrefix(pathname: string): string {
  let clean = pathname.trim() || '/';
  if (!clean.startsWith('/')) clean = '/' + clean;
  if (clean === '/id' || clean === '/id/') return '/';
  if (clean.startsWith('/id/')) clean = clean.slice(3);
  if (clean !== '/' && !clean.endsWith('/')) clean += '/';
  return clean;
}

export function localizedPath(path: string, locale: Locale): string {
  const base = stripLocalePrefix(path);
  if (locale === 'en') return base;
  return base === '/' ? '/id/' : `/id${base}`;
}

export function alternateLinks(path: string, site: URL | undefined): Array<{ lang: string; href: string }> {
  const origin = site ?? new URL('http://localhost:4321');
  const enUrl = new URL(localizedPath(path, 'en'), origin).href;
  const idUrl = new URL(localizedPath(path, 'id'), origin).href;
  return [
    { lang: 'en', href: enUrl },
    { lang: 'id', href: idUrl },
    { lang: 'x-default', href: enUrl },
  ];
}

const SOCIAL_LABELS: Record<string, string> = {
  'linkedin.com': 'LinkedIn',
  'github.com': 'GitHub',
  'instagram.com': 'Instagram',
  'x.com': 'X',
  'twitter.com': 'X',
  'youtube.com': 'YouTube',
};

export function socialProfileLabel(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, '').toLowerCase();
    return SOCIAL_LABELS[host] ?? host;
  } catch {
    return url;
  }
}

export type FeedKind = 'note' | 'article' | 'build' | 'drop';

export interface CapabilityItem {
  index: string;
  key: 'web' | 'ai' | 'lead' | 'pm';
  title: string;
  summary: string;
  toggleOpen: string;
  deliverables: string[];
}

export interface ProcessStepItem {
  index: string;
  title: string;
  focus: string;
  description: string;
  outcome: string;
}

export interface UiDictionary {
  langName: string;
  switchLangShort: string;
  switchLangLabel: string;
  skipToContent: string;
  navLabel: string;
  footerNavLabel: string;
  menuOpen: string;
  menuClose: string;
  menuTitle: string;
  themeToLight: string;
  themeToDark: string;
  cmsAdmin: string;
  nav: {
    home: string;
    feed: string;
    about: string;
    contact: string;
    privacy: string;
  };
  kind: Record<FeedKind, string>;
  home: {
    seoTitle: string;
    seoDescription: string;
    metaExperience: string;
    metaDirect: string;
    creditsPrefix: string;
    creditsRoles: string[];
    heroPitch: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    snapshotLabel: string;
    snapshotYears: string;
    snapshotYearsLabel: string;
    snapshotCaption: string;
    snapshotPillars: Array<{ label: string; value: string }>;
    manifestoTitleBefore: string;
    manifestoTitleAccent: string;
    manifestoIntro: string;
    manifestoCta: string;
    manifestoCards: Array<{
      index: string;
      key: 'tool' | 'battle' | 'direct';
      title: string;
      body: string;
    }>;
    capabilitiesHeading: string;
    capabilitiesAccent: string;
    capabilitiesIntro: string;
    capabilitiesDeliverablesLabel: string;
    capabilities: CapabilityItem[];
    processHeading: string;
    processAccent: string;
    processIntro: string;
    processTablistLabel: string;
    processOutcomeLabel: string;
    processNextLabel: string;
    processFinalCta: string;
    processSteps: ProcessStepItem[];
    latestHeading: string;
    latestAccent: string;
    latestIntro: string;
    viewAllFeed: string;
    closingTop: string;
    closingBottom: string;
    closingAccent: string;
    closingBody: string;
    closingPrimary: string;
    closingSecondary: string;
  };
  feed: {
    seoTitle: string;
    seoDescription: string;
    heading: string;
    intro: string;
    searchLabel: string;
    searchPlaceholder: string;
    sortLabel: string;
    sortPinned: string;
    sortNewest: string;
    sortOldest: string;
    filterAll: string;
    filterByType: string;
    filterByTag: string;
    pinnedLabel: string;
    readFull: string;
    openExternal: string;
    readingMinSuffix: string;
    showingCount: (visible: number, total: number) => string;
    emptyCollectionTitle: string;
    emptyCollectionBody: string;
    emptyFilterTitle: string;
    emptyFilterBody: string;
    resetFilters: string;
    backToFeed: string;
    olderPost: string;
    newerPost: string;
    articleNotFound: string;
    updatedLabel: string;
    publishedLabel: string;
  };
  about: {
    seoTitle: string;
    seoDescription: string;
    heading: string;
    headingAccent: string;
    intro: string;
    rolesTitle: string;
    rolesIntro: string;
    rolesList: string[];
    whyTitle: string;
    whyBodyOne: string;
    whyBodyTwo: string;
    principlesTitle: string;
    principles: Array<{ label: string; detail: string }>;
    contactLink: string;
    feedLink: string;
  };
  contact: {
    seoTitle: string;
    seoDescription: string;
    heading: string;
    headingAccent: string;
    intro: string;
    emailLabel: string;
    emailUnset: string;
    whatsappLabel: string;
    whatsappChatOnly: string;
    locationLabel: string;
    socialLabel: string;
    socialUnset: string;
    openFormLabel: string;
    closeFormLabel: string;
    formTitle: string;
    formIntro: string;
    nameLabel: string;
    namePlaceholder: string;
    fieldEmailLabel: string;
    fieldEmailPlaceholder: string;
    topicLabel: string;
    topics: Array<{ value: 'web' | 'ai' | 'lead' | 'pm' | 'other'; label: string }>;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    sendingLabel: string;
    validationName: string;
    validationEmail: string;
    validationMessage: string;
    challengeLabel: string;
    challengeLoading: string;
    challengeError: string;
    challengeQuestionPrefix: string;
    challengePlaceholder: string;
    challengeRefresh: string;
    validationChallenge: string;
    validationTurnstile: string;
    successMessage: string;
    errorFallback: string;
    networkError: string;
  };
  privacy: {
    seoTitle: string;
    seoDescription: string;
    heading: string;
    updated: string;
    intro: string;
    sections: Array<{ title: string; paragraphs: string[] }>;
  };
  footer: {
    taglineFallback: string;
    locationLabel: string;
    emailLabel: string;
    whatsappLabel: string;
    contactHeading: string;
    linksHeading: string;
    switchLangCompact: string;
    copyright: (year: number, name: string) => string;
  };
  notFound: {
    seoTitle: string;
    heading: string;
    body: string;
    goHome: string;
    goFeed: string;
  };
}

export const UI: Record<Locale, UiDictionary> = {
  en: {
    langName: 'English',
    switchLangShort: 'ID',
    switchLangLabel: 'Switch language to Bahasa Indonesia',
    skipToContent: 'Skip to main content',
    navLabel: 'Main navigation',
    footerNavLabel: 'Footer navigation',
    menuOpen: 'Menu',
    menuClose: 'Close menu',
    menuTitle: 'Navigation',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    cmsAdmin: 'CMS Admin',
    nav: {
      home: 'Home',
      feed: 'Feed',
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy',
    },
    kind: {
      note: 'Note',
      article: 'Article',
      build: 'Build',
      drop: 'Drop',
    },
    home: {
      seoTitle: 'rizzki.id | Your next digital and IT partner',
      seoDescription:
        'With 10+ years battle-tested in IT across backend, frontend, fullstack, tech leadership, project management, and mentoring. I help you build the right tools in the AI era.',
      metaExperience: '10+ years in IT',
      metaDirect: 'Direct digital & IT partner',
      creditsPrefix: "I'm",
      creditsRoles: [
        'a backend developer.',
        'a frontend developer.',
        'a fullstack developer.',
        'a tech lead.',
        'a project manager.',
        'an IT mentor.',
        'a dad.',
        'your next digital and IT partner.',
      ],
      heroPitch:
        'We live in the AI era. You do not just buy software anymore; you can even build it yourself. But are you sure you are building the right tool? I am here to enable it.',
      heroCtaPrimary: 'Start a conversation',
      heroCtaSecondary: 'Read the feed',
      snapshotLabel: 'Battle-tested profile',
      snapshotYears: '10+',
      snapshotYearsLabel: 'Years in the IT field',
      snapshotCaption: 'One direct partner from technical architecture through launch and mentoring.',
      snapshotPillars: [
        { label: 'Digital presence', value: 'Web & systems' },
        { label: 'Workflows', value: 'Optimized & practical' },
        { label: 'Management', value: 'Easier & direct' },
      ],
      manifestoTitleBefore: 'We live in the AI era. ',
      manifestoTitleAccent: "I'm here to enable it.",
      manifestoIntro:
        'Generating code has never been easier. Making sure you solve the right business problem with reliable, maintainable tools is still where experience wins.',
      manifestoCta: 'Talk through your build',
      manifestoCards: [
        {
          index: '01',
          key: 'tool',
          title: 'Right tool over blind hype',
          body: 'You might be able to build software yourself today. Before investing time or budget, let us confirm whether to buy, configure, or build custom so the result actually sticks.',
        },
        {
          index: '02',
          key: 'battle',
          title: '10+ years, battle-tested',
          body: 'From backend APIs and frontend craft to leading teams and mentoring developers, I have seen what holds up in production and what falls apart six months after launch.',
        },
        {
          index: '03',
          key: 'direct',
          title: 'Easier, direct execution',
          body: 'No telephone game across layers of account managers. You work straight with the person helping your business grow online, optimize workflows, and close problems fast.',
        },
      ],
      capabilitiesHeading: 'What I ',
      capabilitiesAccent: 'do',
      capabilitiesIntro:
        'Practical engineering, technical leadership, and direct project management tailored to real business needs.',
      capabilitiesDeliverablesLabel: 'Included deliverables',
      capabilities: [
        {
          index: '01',
          key: 'web',
          title: 'Digital presence & web engineering',
          summary: 'Fast, maintainable backend and frontend builds that help your business show up clearly online and stay easy to manage.',
          toggleOpen: 'See deliverables',
          deliverables: [
            'Fullstack web applications and APIs',
            'Static-first websites with Git-backed CMS',
            'Performance, SEO, and security hardening',
          ],
        },
        {
          index: '02',
          key: 'ai',
          title: 'AI-era tooling & workflow optimization',
          summary: 'Turn scattered manual processes and AI prototypes into dependable tools your team can actually run every day.',
          toggleOpen: 'See deliverables',
          deliverables: [
            'Build-vs-buy audits for internal tools',
            'Workflow automation across existing software',
            'Production cleanup for AI-assisted prototypes',
          ],
        },
        {
          index: '03',
          key: 'lead',
          title: 'Tech leadership & architecture',
          summary: 'Clear technical judgment to validate direction, untangle legacy bottlenecks, and avoid costly rewrites.',
          toggleOpen: 'See deliverables',
          deliverables: [
            'Architecture and database design reviews',
            'Codebase audits and refactoring roadmaps',
            'Vendor, stack, and hosting evaluations',
          ],
        },
        {
          index: '04',
          key: 'pm',
          title: 'Direct project management & IT mentoring',
          summary: 'Straightforward milestones, direct communication with the builder, and practical mentoring that grows your internal team.',
          toggleOpen: 'See deliverables',
          deliverables: [
            'Plain-language project scoping and schedules',
            'Direct weekly delivery checkpoints',
            'Hands-on mentoring for developers and leads',
          ],
        },
      ],
      processHeading: 'How we ',
      processAccent: 'solve it',
      processIntro: 'Four direct stages from messy question to working system.',
      processTablistLabel: 'Engagement process steps',
      processOutcomeLabel: 'What you walk away with',
      processNextLabel: 'Next step',
      processFinalCta: 'Start a conversation',
      processSteps: [
        {
          index: '01',
          title: 'Audit & clarify',
          focus: 'Understand the real bottleneck before picking any tech.',
          description:
            'We look at how your business operates today, where time is leaking, and what success actually looks like in plain terms.',
          outcome: 'A concise problem statement and clear priority list without jargon.',
        },
        {
          index: '02',
          title: 'Choose the right tool',
          focus: 'Buy, configure, or build custom with eyes open.',
          description:
            'In the AI era, building everything from scratch is tempting. We weigh maintenance cost, security, and team skill before committing.',
          outcome: 'A realistic architecture and build-vs-buy plan you can defend.',
        },
        {
          index: '03',
          title: 'Build & optimize',
          focus: 'Clean engineering and streamlined workflows.',
          description:
            'Whether I ship the system directly or guide your developers, progress stays visible through short, direct checkpoints.',
          outcome: 'Working software, optimized workflows, and zero hidden handoff layers.',
        },
        {
          index: '04',
          title: 'Enable & mentor',
          focus: 'Keep your business in control after launch.',
          description:
            'You get readable documentation and direct mentoring for your team so the solution stays healthy long after day one.',
          outcome: 'Self-sufficient ownership with a partner you can still call when needed.',
        },
      ],
      latestHeading: 'Latest from the ',
      latestAccent: 'feed',
      latestIntro: 'Notes, build logs, and practical write-ups published directly from Git.',
      viewAllFeed: 'Browse all posts',
      closingTop: 'Need the right tool,',
      closingBottom: 'not just more code?',
      closingAccent: 'Problem solved.',
      closingBody:
        'With 10+ years battle-tested in IT, I help your business grow with a stronger digital presence, optimized workflows, and easier, direct project management.',
      closingPrimary: 'Get in touch',
      closingSecondary: 'Read the feed',
    },
    feed: {
      seoTitle: 'Feed | rizzki.id',
      seoDescription: 'Searchable stream of notes, build logs, and long-form articles on rizzki.id.',
      heading: 'Feed',
      intro: 'Short notes, build logs, and longer write-ups. Search, filter by type or tag, and sort without leaving the page.',
      searchLabel: 'Search feed',
      searchPlaceholder: 'Search titles, summaries, or tags',
      sortLabel: 'Sort by',
      sortPinned: 'Pinned first',
      sortNewest: 'Newest first',
      sortOldest: 'Oldest first',
      filterAll: 'All',
      filterByType: 'Filter by type',
      filterByTag: 'Filter by tag',
      pinnedLabel: 'Pinned',
      readFull: 'Read full article',
      openExternal: 'Open original post',
      readingMinSuffix: 'min read',
      showingCount: (visible, total) => `Showing ${visible} of ${total} ${total === 1 ? 'post' : 'posts'}`,
      emptyCollectionTitle: 'No posts yet',
      emptyCollectionBody: 'Add a feed entry inside Keystatic CMS under Content > Feed to see it here.',
      emptyFilterTitle: 'No matching posts',
      emptyFilterBody: 'Try a different keyword or clear the active filters to view every entry.',
      resetFilters: 'Reset filters',
      backToFeed: 'Back to feed',
      olderPost: 'Older',
      newerPost: 'Newer',
      articleNotFound: 'Article not found',
      updatedLabel: 'Updated',
      publishedLabel: 'Published',
    },
    about: {
      seoTitle: 'About | rizzki.id',
      seoDescription: '10+ years battle-tested in IT across backend, frontend, fullstack engineering, tech leadership, project management, and mentoring.',
      heading: 'Battle-tested in IT for ',
      headingAccent: '10+ years',
      intro:
        'With 10+ years in the IT field, I help businesses grow through clearer digital presence, optimized workflows, and direct project management.',
      rolesTitle: 'Hats I have worn',
      rolesIntro: 'Every role shapes how I solve technical and business problems today.',
      rolesList: [
        'Backend developer',
        'Frontend developer',
        'Fullstack developer',
        'Tech lead',
        'Project manager',
        'IT mentor',
        'Dad',
        'Your next digital and IT partner',
      ],
      whyTitle: 'Why rizzki.id exists',
      whyBodyOne:
        'We live in the AI era. Software is easier to generate than ever, yet choosing the right tool and keeping workflows simple still takes real-world experience.',
      whyBodyTwo:
        'rizzki.id is my direct home on the web: no inflated agency layers, no buzzword filler, just practical writing and direct access to your next digital and IT partner.',
      principlesTitle: 'How I work',
      principles: [
        { label: 'Problem first, tools second', detail: 'Validate whether to buy, configure, or custom build before writing code.' },
        { label: 'Direct communication', detail: 'Talk straight to the person designing, building, and reviewing the work.' },
        { label: 'Static speed & security', detail: 'Keep websites lightweight, readable, and protected with strict headers.' },
        { label: 'Long-term mentoring', detail: 'Leave teams stronger with clear docs and practical guidance.' },
      ],
      contactLink: 'Go to contact',
      feedLink: 'Read the feed',
    },
    contact: {
      seoTitle: 'Contact | rizzki.id',
      seoDescription: 'Reach out to Rizki for digital presence, workflow optimization, tech leadership, or direct project management.',
      heading: 'Get in ',
      headingAccent: 'touch',
      intro: 'Have a tool to validate, a workflow to fix, or a project that needs direct technical leadership? Reach me directly, or open the message form.',
      emailLabel: 'Email',
      emailUnset: 'Not added yet. Set Contact Email in Keystatic Site Settings to publish it here.',
      whatsappLabel: 'WhatsApp',
      whatsappChatOnly: 'chat only',
      locationLabel: 'Location',
      socialLabel: 'Profiles',
      socialUnset: 'No public profile URLs configured yet in Keystatic Site Settings.',
      openFormLabel: 'Send a message',
      closeFormLabel: 'Close message form',
      formTitle: 'Send a message',
      formIntro: 'Messages go straight to my inbox. No newsletter, no sales sequence.',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      fieldEmailLabel: 'Email',
      fieldEmailPlaceholder: 'you@domain.com',
      topicLabel: 'Topic',
      topics: [
        { value: 'web', label: 'Digital presence & web engineering' },
        { value: 'ai', label: 'AI-era tooling & workflow optimization' },
        { value: 'lead', label: 'Tech leadership & architecture' },
        { value: 'pm', label: 'Direct project management & IT mentoring' },
        { value: 'other', label: 'Something else' },
      ],
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me what you are building or trying to fix...',
      submitLabel: 'Send message',
      sendingLabel: 'Sending...',
      validationName: 'Please enter your name (at least 2 characters).',
      validationEmail: 'Please enter a valid email address.',
      validationMessage: 'Please write a short message (at least 10 characters).',
      challengeLabel: 'Human check',
      challengeLoading: 'Loading verification...',
      challengeError: 'Could not load verification. Try refreshing.',
      challengeQuestionPrefix: 'What is',
      challengePlaceholder: 'Answer',
      challengeRefresh: 'New question',
      validationChallenge: 'Please answer the human check question.',
      validationTurnstile: 'Please complete the Cloudflare verification check.',
      successMessage: 'Message sent. Thanks for reaching out, I will reply to your email.',
      errorFallback: 'Could not send your message right now. Please email workwith.rizzki@gmail.com or message on WhatsApp.',
      networkError: 'Network error while sending. Please check your connection and try again.',
    },
    privacy: {
      seoTitle: 'Privacy Policy | rizzki.id',
      seoDescription: 'How rizzki.id handles theme preferences, analytics, cookies, and external links.',
      heading: 'Privacy policy',
      updated: 'Last updated: December 28, 2026',
      intro:
        'rizzki.id is designed to stay lightweight and collect as little data as possible. This page explains what is stored in your browser and what happens when optional tools are enabled.',
      sections: [
        {
          title: 'Theme preference',
          paragraphs: [
            'When you switch between light and dark mode, your browser saves a single key (color-scheme) in localStorage so the choice persists between visits. Returning to your system default removes that key.',
          ],
        },
        {
          title: 'Analytics and cookies',
          paragraphs: [
            'By default, rizzki.id loads no advertising or tracking scripts. If analytics or a consent banner is enabled in the future, consent mode will be respected before analytics cookies are set.',
          ],
        },
        {
          title: 'Contact form submissions',
          paragraphs: [
            'When you submit the contact form, your name, email address, selected topic, and message are sent through Resend directly to workwith.rizzki@gmail.com so I can reply to you. Submissions are not stored in a public repository or sold to third parties.',
          ],
        },
        {
          title: 'External links',
          paragraphs: [
            'Feed entries may link directly to third-party sites. Once you leave a page on rizzki.id, the privacy policy of the destination site applies.',
          ],
        },
        {
          title: 'Hosting logs',
          paragraphs: [
            'Standard web server or CDN request logs (such as IP address, user agent, and timestamp) may be processed temporarily by the hosting provider for security and uptime protection.',
          ],
        },
        {
          title: 'Updates and contact',
          paragraphs: [
            'This policy will be updated whenever new features or services are introduced. Reach out through the contact page for any privacy question.',
          ],
        },
      ],
    },
    footer: {
      taglineFallback: '10+ years in IT. Your next digital and IT partner.',
      locationLabel: 'Location',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      contactHeading: 'Direct',
      linksHeading: 'Pages',
      switchLangCompact: 'Bahasa Indonesia',
      copyright: (year, name) => `${year} ${name}. Built with Astro and Keystatic.`,
    },
    notFound: {
      seoTitle: 'Page not found | rizzki.id',
      heading: 'Page not found',
      body: 'The page you requested does not exist or may have moved.',
      goHome: 'Return home',
      goFeed: 'Open feed',
    },
  },
  id: {
    langName: 'Bahasa Indonesia',
    switchLangShort: 'EN',
    switchLangLabel: 'Ganti bahasa ke English',
    skipToContent: 'Lewati ke konten utama',
    navLabel: 'Navigasi utama',
    footerNavLabel: 'Navigasi footer',
    menuOpen: 'Menu',
    menuClose: 'Tutup menu',
    menuTitle: 'Navigasi',
    themeToLight: 'Ganti ke tema terang',
    themeToDark: 'Ganti ke tema gelap',
    cmsAdmin: 'Admin CMS',
    nav: {
      home: 'Beranda',
      feed: 'Linimasa',
      about: 'Tentang',
      contact: 'Kontak',
      privacy: 'Privasi',
    },
    kind: {
      note: 'Catatan',
      article: 'Artikel',
      build: 'Progres',
      drop: 'Rilis',
    },
    home: {
      seoTitle: 'rizzki.id | Partner digital dan IT Anda berikutnya',
      seoDescription:
        'Pengalaman 10+ tahun teruji di bidang IT: backend, frontend, fullstack, tech lead, manajemen proyek, dan mentoring IT untuk era AI.',
      metaExperience: '10+ tahun di dunia IT',
      metaDirect: 'Partner digital & IT langsung',
      creditsPrefix: 'Saya',
      creditsRoles: [
        'seorang backend developer.',
        'seorang frontend developer.',
        'seorang fullstack developer.',
        'seorang tech lead.',
        'seorang project manager.',
        'seorang mentor IT.',
        'seorang ayah.',
        'partner digital dan IT Anda berikutnya.',
      ],
      heroPitch:
        'Kita hidup di era AI. Anda tidak lagi sekadar membeli software; bahkan Anda bisa membuatnya sendiri. Tapi apakah Anda yakin alat yang dibangun sudah tepat? Saya hadir untuk mewujudkannya.',
      heroCtaPrimary: 'Mulai diskusi',
      heroCtaSecondary: 'Baca linimasa',
      snapshotLabel: 'Profil teruji',
      snapshotYears: '10+',
      snapshotYearsLabel: 'Tahun di bidang IT',
      snapshotCaption: 'Satu partner langsung dari arsitektur teknis hingga rilis dan mentoring.',
      snapshotPillars: [
        { label: 'Kehadiran digital', value: 'Web & sistem' },
        { label: 'Alur kerja', value: 'Optimal & praktis' },
        { label: 'Manajemen', value: 'Mudah & langsung' },
      ],
      manifestoTitleBefore: 'Kita hidup di era AI. ',
      manifestoTitleAccent: 'Saya hadir untuk mewujudkannya.',
      manifestoIntro:
        'Membuat kode tidak pernah semudah ini. Memastikan Anda menyelesaikan masalah bisnis yang tepat dengan alat yang andal dan mudah dirawat tetap membutuhkan pengalaman.',
      manifestoCta: 'Diskusikan kebutuhan Anda',
      manifestoCards: [
        {
          index: '01',
          key: 'tool',
          title: 'Alat yang tepat di atas sekadar tren',
          body: 'Sekarang siapa pun bisa membuat prototipe sendiri. Sebelum menghabiskan waktu dan biaya, mari pastikan apakah lebih tepat membeli, mengonfigurasi, atau membangun khusus.',
        },
        {
          index: '02',
          key: 'battle',
          title: '10+ tahun, teruji di lapangan',
          body: 'Dari API backend dan tampilan frontend hingga memimpin tim dan membimbing developer, saya tahu apa yang bertahan di produksi dan apa yang runtuh enam bulan kemudian.',
        },
        {
          index: '03',
          key: 'direct',
          title: 'Eksekusi lebih mudah & langsung',
          body: 'Tanpa rantai komunikasi panjang. Anda bekerja langsung dengan orang yang membantu bisnis Anda tampil digital, mengoptimalkan alur kerja, dan menyelesaikan masalah.',
        },
      ],
      capabilitiesHeading: 'Yang saya ',
      capabilitiesAccent: 'kerjakan',
      capabilitiesIntro:
        'Rekayasa praktis, kepemimpinan teknis, dan manajemen proyek langsung sesuai kebutuhan bisnis nyata.',
      capabilitiesDeliverablesLabel: 'Cakupan pengerjaan',
      capabilities: [
        {
          index: '01',
          key: 'web',
          title: 'Kehadiran digital & rekayasa web',
          summary: 'Sistem backend dan frontend yang cepat serta mudah dirawat agar bisnis Anda tampil jelas di internet.',
          toggleOpen: 'Lihat cakupan',
          deliverables: [
            'Aplikasi web fullstack dan API',
            'Website statis cepat dengan CMS berbasis Git',
            'Optimasi performa, SEO, dan keamanan',
          ],
        },
        {
          index: '02',
          key: 'ai',
          title: 'Alat era AI & optimasi alur kerja',
          summary: 'Ubah proses manual yang tercecer dan prototipe AI menjadi alat kerja andal yang benar-benar dipakai tim setiap hari.',
          toggleOpen: 'Lihat cakupan',
          deliverables: [
            'Audit beli vs bangun untuk alat internal',
            'Otomasi alur kerja antar software yang sudah ada',
            'Perapian prototipe berbantuan AI siap produksi',
          ],
        },
        {
          index: '03',
          key: 'lead',
          title: 'Tech lead & arsitektur sistem',
          summary: 'Pertimbangan teknis yang jelas untuk memvalidasi arah, mengurai hambatan sistem lama, dan mencegah bangun ulang yang mahal.',
          toggleOpen: 'Lihat cakupan',
          deliverables: [
            'Tinjauan arsitektur dan struktur database',
            'Audit codebase dan peta jalan refactoring',
            'Evaluasi vendor, stack, dan hosting',
          ],
        },
        {
          index: '04',
          key: 'pm',
          title: 'Manajemen proyek langsung & mentoring IT',
          summary: 'Target jelas, komunikasi langsung dengan pelaksana, dan mentoring praktis untuk mengembangkan tim internal Anda.',
          toggleOpen: 'Lihat cakupan',
          deliverables: [
            'Perencanaan ruang lingkup dan jadwal dalam bahasa jelas',
            'Evaluasi progres mingguan secara langsung',
            'Mentoring praktis untuk developer dan tech lead',
          ],
        },
      ],
      processHeading: 'Cara kita ',
      processAccent: 'menyelesaikannya',
      processIntro: 'Empat tahap langsung dari masalah yang rumit menjadi sistem yang bekerja.',
      processTablistLabel: 'Tahapan kerja sama',
      processOutcomeLabel: 'Hasil yang Anda dapatkan',
      processNextLabel: 'Tahap berikut',
      processFinalCta: 'Mulai diskusi',
      processSteps: [
        {
          index: '01',
          title: 'Audit & pemetaan',
          focus: 'Pahami hambatan nyata sebelum memilih teknologi.',
          description:
            'Kita meninjau cara bisnis Anda berjalan saat ini, di mana waktu terbuang, dan seperti apa keberhasilan dalam bahasa sederhana.',
          outcome: 'Ringkasan masalah yang tegas dan daftar prioritas bebas istilah rumit.',
        },
        {
          index: '02',
          title: 'Pilih alat yang tepat',
          focus: 'Beli, konfigurasi, atau bangun khusus secara sadar.',
          description:
            'Di era AI, membangun segalanya dari nol sangat menggoda. Kita menimbang biaya perawatan, keamanan, dan kesiapan tim sebelum memutuskan.',
          outcome: 'Rencana arsitektur dan keputusan beli-vs-bangun yang masuk akal.',
        },
        {
          index: '03',
          title: 'Bangun & optimalkan',
          focus: 'Rekayasa rapi dan alur kerja yang lebih ringkas.',
          description:
            'Baik saya membangun sistemnya langsung maupun mendampingi developer Anda, progres tetap terlihat lewat titik cek rutin yang singkat.',
          outcome: 'Software yang berjalan, alur kerja optimal, dan tanpa lapisan serah terima berbelit.',
        },
        {
          index: '04',
          title: 'Serah terima & mentoring',
          focus: 'Pastikan bisnis Anda tetap memegang kendali.',
          description:
            'Anda mendapatkan dokumentasi yang mudah dibaca dan bimbingan langsung bagi tim agar solusi tetap sehat dalam jangka panjang.',
          outcome: 'Tim yang mandiri dengan partner teknis yang siap diajak diskusi kapan perlu.',
        },
      ],
      latestHeading: 'Terbaru di ',
      latestAccent: 'linimasa',
      latestIntro: 'Catatan, progres pengembangan, dan tulisan praktis yang diterbitkan langsung dari Git.',
      viewAllFeed: 'Lihat semua tulisan',
      closingTop: 'Butuh alat yang tepat,',
      closingBottom: 'bukan sekadar lebih banyak kode?',
      closingAccent: 'Masalah selesai.',
      closingBody:
        'Dengan pengalaman 10+ tahun yang teruji di dunia IT, saya membantu bisnis Anda bertumbuh lewat kehadiran digital, alur kerja yang optimal, dan manajemen proyek yang mudah serta langsung.',
      closingPrimary: 'Hubungi saya',
      closingSecondary: 'Baca linimasa',
    },
    feed: {
      seoTitle: 'Linimasa | rizzki.id',
      seoDescription: 'Aliran catatan, progres build, dan artikel panjang yang bisa dicari dan disaring di rizzki.id.',
      heading: 'Linimasa',
      intro: 'Catatan singkat, progres build, dan artikel panjang. Cari, saring berdasarkan jenis atau tag, dan urutkan langsung di halaman ini.',
      searchLabel: 'Cari linimasa',
      searchPlaceholder: 'Cari judul, ringkasan, atau tag',
      sortLabel: 'Urutkan',
      sortPinned: 'Disematkan dulu',
      sortNewest: 'Terbaru dulu',
      sortOldest: 'Terlama dulu',
      filterAll: 'Semua',
      filterByType: 'Saring jenis',
      filterByTag: 'Saring tag',
      pinnedLabel: 'Disematkan',
      readFull: 'Baca artikel lengkap',
      openExternal: 'Buka tautan asli',
      readingMinSuffix: 'menit baca',
      showingCount: (visible, total) => `Menampilkan ${visible} dari ${total} tulisan`,
      emptyCollectionTitle: 'Belum ada tulisan',
      emptyCollectionBody: 'Tambahkan entri di Keystatic CMS pada menu Content > Feed agar muncul di sini.',
      emptyFilterTitle: 'Tidak ada tulisan yang cocok',
      emptyFilterBody: 'Coba kata kunci lain atau hapus filter aktif untuk menampilkan semua tulisan.',
      resetFilters: 'Reset filter',
      backToFeed: 'Kembali ke linimasa',
      olderPost: 'Lebih lama',
      newerPost: 'Lebih baru',
      articleNotFound: 'Artikel tidak ditemukan',
      updatedLabel: 'Diperbarui',
      publishedLabel: 'Diterbitkan',
    },
    about: {
      seoTitle: 'Tentang | rizzki.id',
      seoDescription: 'Pengalaman 10+ tahun teruji di bidang IT: backend, frontend, fullstack, tech lead, manajemen proyek, dan mentoring IT.',
      heading: 'Teruji di dunia IT selama ',
      headingAccent: '10+ tahun',
      intro:
        'Dengan pengalaman 10+ tahun di bidang IT, saya membantu bisnis bertumbuh lewat kehadiran digital yang kuat, alur kerja optimal, dan manajemen proyek yang langsung.',
      rolesTitle: 'Peran yang saya jalani',
      rolesIntro: 'Setiap peran membentuk cara saya menyelesaikan masalah teknis dan bisnis hari ini.',
      rolesList: [
        'Backend developer',
        'Frontend developer',
        'Fullstack developer',
        'Tech lead',
        'Project manager',
        'Mentor IT',
        'Ayah',
        'Partner digital dan IT Anda berikutnya',
      ],
      whyTitle: 'Mengapa rizzki.id ada',
      whyBodyOne:
        'Kita hidup di era AI. Software semakin mudah dihasilkan, namun memilih alat yang tepat dan menjaga alur kerja tetap sederhana tetap membutuhkan pengalaman nyata.',
      whyBodyTwo:
        'rizzki.id adalah rumah utama saya di web: tanpa lapisan birokrasi agensi, tanpa jargon kosong, hanya tulisan praktis dan akses langsung ke partner digital dan IT Anda berikutnya.',
      principlesTitle: 'Cara saya bekerja',
      principles: [
        { label: 'Masalah dulu, alat kemudian', detail: 'Validasi apakah lebih baik beli, konfigurasi, atau bangun khusus sebelum menulis kode.' },
        { label: 'Komunikasi langsung', detail: 'Bicara langsung dengan orang yang merancang, membangun, dan meninjau pekerjaan.' },
        { label: 'Cepat & aman secara statis', detail: 'Jaga website tetap ringan, mudah dibaca, dan terlindungi header ketat.' },
        { label: 'Mentoring jangka panjang', detail: 'Tinggalkan tim dalam kondisi lebih kuat dengan dokumentasi jelas dan panduan praktis.' },
      ],
      contactLink: 'Buka kontak',
      feedLink: 'Baca linimasa',
    },
    contact: {
      seoTitle: 'Kontak | rizzki.id',
      seoDescription: 'Hubungi Rizki untuk kehadiran digital, optimasi alur kerja, tech lead, atau manajemen proyek langsung.',
      heading: 'Hubungi ',
      headingAccent: 'saya',
      intro: 'Punya alat yang ingin divalidasi, alur kerja yang perlu dirapikan, atau proyek yang butuh arahan teknis langsung? Hubungi langsung, atau buka formulir pesan.',
      emailLabel: 'Email',
      emailUnset: 'Belum diisi. Tambahkan Contact Email di pengaturan Site Settings Keystatic agar tampil di sini.',
      whatsappLabel: 'WhatsApp',
      whatsappChatOnly: 'chat saja',
      locationLabel: 'Lokasi',
      socialLabel: 'Profil',
      socialUnset: 'Belum ada tautan profil publik yang diatur di Site Settings Keystatic.',
      openFormLabel: 'Kirim pesan',
      closeFormLabel: 'Tutup formulir pesan',
      formTitle: 'Kirim pesan',
      formIntro: 'Pesan masuk langsung ke email saya. Tanpa newsletter, tanpa spam.',
      nameLabel: 'Nama',
      namePlaceholder: 'Nama Anda',
      fieldEmailLabel: 'Email',
      fieldEmailPlaceholder: 'anda@domain.com',
      topicLabel: 'Topik',
      topics: [
        { value: 'web', label: 'Kehadiran digital & rekayasa web' },
        { value: 'ai', label: 'Alat era AI & optimasi alur kerja' },
        { value: 'lead', label: 'Tech lead & arsitektur sistem' },
        { value: 'pm', label: 'Manajemen proyek langsung & mentoring IT' },
        { value: 'other', label: 'Topik lainnya' },
      ],
      messageLabel: 'Pesan',
      messagePlaceholder: 'Ceritakan apa yang sedang Anda bangun atau ingin diperbaiki...',
      submitLabel: 'Kirim pesan',
      sendingLabel: 'Mengirim...',
      validationName: 'Mohon isi nama Anda (minimal 2 karakter).',
      validationEmail: 'Mohon masukkan alamat email yang valid.',
      validationMessage: 'Mohon tulis pesan singkat (minimal 10 karakter).',
      challengeLabel: 'Verifikasi manusia',
      challengeLoading: 'Memuat verifikasi...',
      challengeError: 'Gagal memuat verifikasi. Coba muat ulang.',
      challengeQuestionPrefix: 'Berapa hasil',
      challengePlaceholder: 'Jawaban',
      challengeRefresh: 'Soal baru',
      validationChallenge: 'Mohon jawab pertanyaan verifikasi manusia.',
      validationTurnstile: 'Mohon selesaikan verifikasi Cloudflare terlebih dahulu.',
      successMessage: 'Pesan terkirim. Terima kasih sudah menghubungi, saya akan membalas lewat email.',
      errorFallback: 'Pesan belum dapat dikirim saat ini. Silakan email ke workwith.rizzki@gmail.com atau chat via WhatsApp.',
      networkError: 'Terjadi gangguan jaringan saat mengirim. Periksa koneksi Anda dan coba lagi.',
    },
    privacy: {
      seoTitle: 'Kebijakan Privasi | rizzki.id',
      seoDescription: 'Cara rizzki.id menangani preferensi tema, analitik, cookie, dan tautan eksternal.',
      heading: 'Kebijakan privasi',
      updated: 'Terakhir diperbarui: 28 Desember 2026',
      intro:
        'rizzki.id dirancang agar tetap ringan dan mengumpulkan data sesedikit mungkin. Halaman ini menjelaskan apa yang disimpan di browser dan bagaimana fitur opsional bekerja.',
      sections: [
        {
          title: 'Preferensi tema',
          paragraphs: [
            'Saat Anda beralih antara mode terang dan gelap, browser menyimpan satu kunci (color-scheme) di localStorage agar pilihan tetap bertahan. Kembali ke setelan sistem akan menghapus kunci tersebut.',
          ],
        },
        {
          title: 'Analitik dan cookie',
          paragraphs: [
            'Secara default, rizzki.id tidak memuat skrip iklan atau pelacakan. Jika analitik atau spanduk persetujuan diaktifkan nanti, mode persetujuan akan diterapkan sebelum cookie analitik dipasang.',
          ],
        },
        {
          title: 'Pengiriman formulir kontak',
          paragraphs: [
            'Saat Anda mengirim formulir kontak, nama, alamat email, topik pilihan, dan isi pesan dikirim melalui Resend langsung ke workwith.rizzki@gmail.com agar saya bisa membalas. Pesan tidak disimpan di repositori publik atau dijual ke pihak ketiga.',
          ],
        },
        {
          title: 'Tautan eksternal',
          paragraphs: [
            'Entri di linimasa dapat mengarah langsung ke situs pihak ketiga. Setelah Anda meninggalkan rizzki.id, kebijakan privasi situs tujuan berlaku.',
          ],
        },
        {
          title: 'Log server hosting',
          paragraphs: [
            'Log permintaan standar server atau CDN (seperti alamat IP, user agent, dan waktu akses) dapat diproses sementara oleh penyedia hosting untuk keamanan dan ketersediaan layanan.',
          ],
        },
        {
          title: 'Pembaruan dan kontak',
          paragraphs: [
            'Kebijakan ini akan diperbarui setiap kali fitur atau layanan baru ditambahkan. Silakan gunakan halaman kontak jika Anda memiliki pertanyaan terkait privasi.',
          ],
        },
      ],
    },
    footer: {
      taglineFallback: '10+ tahun di dunia IT. Partner digital dan IT Anda berikutnya.',
      locationLabel: 'Lokasi',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      contactHeading: 'Kontak langsung',
      linksHeading: 'Halaman',
      switchLangCompact: 'English',
      copyright: (year, name) => `${year} ${name}. Dibangun dengan Astro dan Keystatic.`,
    },
    notFound: {
      seoTitle: 'Halaman tidak ditemukan | rizzki.id',
      heading: 'Halaman tidak ditemukan',
      body: 'Halaman yang Anda cari tidak tersedia atau mungkin sudah dipindahkan.',
      goHome: 'Kembali ke beranda',
      goFeed: 'Buka linimasa',
    },
  },
};
