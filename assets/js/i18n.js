/* ═══════════════════════════════════════════════════════
   SocialKitty 落地页 · 双语词典
   中文为基准语言：直接内联在 index.html 中，
   首次加载时自动捕获为 zh 语言包（保证与页面永远一致）；
   英文对照在此维护。切换逻辑见 main.js。
   ═══════════════════════════════════════════════════════ */
;(function (global) {
  'use strict'

  var EN = {
    /* 页面元信息 */
    '_meta.title': 'SocialKitty — One-stop Social Media Lead-Generation Desktop Client',
    '_meta.desc':
      'SocialKitty is a desktop social-media lead-generation client for Windows and macOS. It helps businesses discover potential customers on Douyin, Xiaohongshu, Kuaishou, TikTok and X, manage leads, and use AI employees to automate outreach and follow-up. Business data stays in a local encrypted database; the cloud keeps only the minimal metadata required for licensing and quota.',

    /* 导航 */
    'nav.features': 'Features',
    'nav.platforms': 'Platforms',
    'nav.pricing': 'Pricing',
    'nav.faq': 'FAQ',
    'nav.cta': 'Free Trial',

    /* Hero */
    'hero.title1': 'Hand lead-gen to AI employees',
    'hero.title2': 'Keep the closing for yourself',
    'hero.sub':
      'Set one goal and AI employees plan and work all day — finding customers, greeting, chatting to intent, helping add WeChat, with key actions approved by you first. No ads, no customer-service hires.',
    'hero.chip1': 'Finds customers · no ad spend',
    'hero.chip2': 'Set a goal · AI employees plan and run it',
    'hero.chip3': 'Account safety · steadier over time',
    'hero.chip4': 'Your customer list stays on your computer',
    'hero.cta1': 'Start 5-Day Free Trial',
    'hero.cta2': 'Do the math',
    'hero.note': '5-day free trial · no card required · your customer data stays on your computer',

    /* a 区 · 正在收客户 */
    'mk.tasks.title': 'Collecting customers for you',
    'mk.tasks.t1n': 'Beauty trending content · watching comments all day',
    'mk.tasks.running': '● Running',
    'mk.tasks.t1c': '+217 today',
    'mk.tasks.t2n': 'Keyword “recommendations” · auto-collect',
    'mk.tasks.t2c': '+139 today',
    'mk.tasks.t3n': 'New account · progressive warm-up',
    'mk.tasks.paused': '○ Stopped',
    'mk.tasks.t3c': 'Day 3/14',
    'mk.tasks.c1': '“recommend one” · 46 found',
    'mk.tasks.c2': '“how much” · 88 found',
    'mk.tasks.c3': '“where to buy?” · 83 found',

    /* b 区 · AI 助手与数字员工 */
    'mk.chat.title': 'Agent assistant',
    'mk.chat.live': 'Online',
    'mk.chat.u1': 'Get me contact details for 30 quality customers this month',
    'mk.chat.a1': 'Got it~ a 3-step plan, about 14 days to run. Take a look:',
    'mk.chat.cc': 'New goal · plan to confirm',
    'mk.chat.f1': 'Goal',
    'mk.chat.f2': 'Plan',
    'mk.chat.f2v': 'Comment intent screening → DMs → get contact details',
    'mk.chat.f3': 'Mode',
    'mk.chat.f3v': 'Auto within budget · daily reports',
    'mk.chat.ok': 'Approve & start',
    'mk.chat.f1v': '30 customers on WeChat · this month',
    'mk.chat.no': 'Revise',
    'mk.agents.title': 'Agent employees · today’s work',
    'mk.agents.a1': 'Mei · Beauty advisor',
    'mk.agents.a1s': '3 accounts · 47 actions today',
    'mk.agents.aireply': 'Agent auto-reply',
    'mk.agents.a3': 'Lin · Mom-and-baby buyer',
    'mk.agents.a3s': '2 accounts · 35 actions today',
    'mk.agents.t1': 'Mei replied to “how much”',
    'mk.st.replied': '✅ Sent',
    'mk.st.sent': '✓ added',
    'mk.agents.t2': 'Follow-up tip → @MomClass waiting for the link',
    'mk.st.todo': '✅ Adopted',
    'mk.agents.t3': 'Mei added a customer on WeChat',
    'mk.agents.t4': 'Customer already contacted',
    'mk.st.skipped': '⏭ No action',
    'mk.aipick.t': 'Most worth following today',
    'mk.aipick.d': '@BeautyReviews — asked price, compared brands, one step from buying',

    /* c 区 · 客户名单 */
    'mk.leads.title': 'Customer list · contact first',
    'mk.leads.n1': '@BeautyReviews',
    'mk.leads.n2': '@LilyGlowUp',
    'mk.leads.n3': '@MomClass',
    'mk.leads.st1': 'Pending',
    'mk.leads.st2': 'Reached',
    'mk.rec.c1': 'Follow first',
    'mk.rec.c2': 'Fresh',
    'mk.rec.c3': 'Gone quiet',
    'mk.rec.reason':
      '3 high-intent customers comparing prices — contact today for the best close rate',
    'mk.rec.btn': 'One-tap contact',

    /* d 区 · 客户跟进 */
    'mk.crm.title': 'Follow-ups · at a glance',
    'mk.crm.c1': '“Send me the link — how much?”',
    'mk.crm.s1': 'Following',
    'mk.crm.delegate': 'Agent auto-reply',
    'mk.crm.c2': '“Added you on WeChat, thanks!”',
    'mk.crm.s2': 'Intent confirmed',
    'mk.crm.human': 'Human',
    'mk.crm.c3': '“Ok for sensitive skin?”',
    'mk.crm.c4': '“Let me think it over”',
    'mk.crm.s3': 'Ignored',

    /* e 区 · 账号健康 */
    'mk.health.title': 'Account health · at a glance',
    'mk.health.online': '● Online',
    'mk.health.good': 'Healthy',
    'mk.health.warmup': '◐ Warming up',
    'mk.health.day': 'Day 3/14 · unlocking gradually',
    'mk.health.c1': 'Gradual warm-up',
    'mk.health.c2': 'Human-like pacing',
    'mk.health.c3': 'Daily caps',
    'mk.health.c4': 'Auto braking',

    /* 算一笔账 */
    'calc.title': 'Same customers, three ways — what’s the cost gap?',
    'calc.sub': 'Same goal — finding customers every day. See how the three ways differ.',
    'calc.hire.name': 'Customer-service hire',
    'calc.perMonth': '/ mo',
    'calc.hire.l1': 'One person, 8 hours a day',
    'calc.hire.l2': 'Can follow up on dozens of customers',
    'calc.hire.l3': 'Stops after work, gone on resignation',
    'calc.ai.ribbon': 'Recommended',
    'calc.ai.name': 'Agent employee',
    'calc.ai.unit': 'from / mo',
    'calc.ai.l1': '<b>24 hours</b> on duty, holidays included',
    'calc.ai.l2': 'Up to <b>800+</b> leads in a single day in internal beta (per account)',
    'calc.ai.l3': 'Learns your business as it goes, never resigns',
    'calc.ad.name': 'Paid ads',
    'calc.ad.unit': '/ campaign',
    'calc.ad.l1': 'Pay-per-click, and costs keep climbing',
    'calc.ad.l2': 'Creative and media-buyer costs never stop',
    'calc.ad.l3': 'Customers dry up when spend stops',
    'calc.bill':
      'Manual acquisition ≈ <span class="num">¥150/customer</span>; with SocialKitty the main cost is the subscription (<span class="num">from ¥388/mo</span>)<span class="sep">·</span>less repetitive work<span class="sep">·</span>business data encrypted on your machine',
    'stats.note':
      '* Figures come from internal beta benchmarks; actual results vary by industry and strategy',

    /* 痛点 */
    'pain.title': 'Still scrolling comments, posts and livestreams by hand to find customers?',
    'pain.p1.t': 'Comment sections never end',
    'pain.p1.d':
      'Scrolling videos and digging comments by hand barely finds a few dozen customers in two hours.',
    'pain.p1.f': 'Agent patrols all day — target customers surface on their own',
    'pain.p2.t': 'One-size-fits-all scripts',
    'pain.p2.d': 'Template blasts get flagged as marketing; reply rates keep sliding.',
    'pain.p2.f': 'AI employees read context and write a personalized opener for every person',
    'pain.p3.t': 'Too many customers to track',
    'pain.p3.d': 'Who you chatted with, who needs a nudge — all in your head and spreadsheets.',
    'pain.p3.f': 'Replies auto-filed into records; follow-up misses nothing',
    'pain.p4.t': 'Data isn’t in your hands',
    'pain.p4.d': 'Your customer list sits in a vendor’s hands — gone when they are.',
    'pain.p4.f': 'List encrypted on your own computer, yours to take',

    /* 五步闭环 */
    'loop.title': 'One goal from you, a batch of customers back',
    'loop.sub':
      'The whole flow runs on Agent — find, greet, chat to intent, add WeChat, daily reports. You do three things: set the goal, approve the plan, take the customers.',
    'loop.s1.t': 'Set a goal',
    'loop.s2.t': 'Plan it out',
    'loop.s3.t': 'Approve once',
    'loop.s4.t': 'Runs all day',
    'loop.s5.t': 'Customers in hand',
    'loop.w1': 'You',
    'loop.w2': 'Agent plans',
    'loop.w3': 'You · just once',
    'loop.w4': 'AI employees all-in',
    'loop.w5': 'Reports · you close',

    /* 功能区 */
    'feat.kicker': 'How it works for you',
    'feat.title': 'One person, a whole team’s firepower',
    'fa.kicker': 'Finds customers',
    'fa.title': 'Comments, posts and livestreams hide your next batch of customers',
    'fa.desc':
      'AI employees watch trending posts, videos and live rooms in your industry all day. Anyone asking “any recommendations”, “how much” or “which brand” is brought into your customer list the moment they ask. No ad spend; up to 800+ leads in a single day per account in internal beta, varying by industry and account.',
    'fa.b1':
      'Watching trending posts, videos and live rooms all day — target customers can’t slip away',
    'fa.b2': 'Bilingual CN/EN — covers home and abroad; overseas lead-gen works just as well',
    'fa.b3': 'Zero ad spend; customers flow into your list automatically',
    'fb.kicker': 'Set a goal · Autonomy · Signature',
    'fb.title': 'Say the goal — Agent employees find the customers and chat them to the close',
    'fb.desc':
      'Just tell the Agent assistant a goal — “30 quality customers on WeChat this month” — and it breaks it into a plan for your approval. Then digital employees push on all day: finding customers, greeting, auto-replying, adding customers on WeChat when they share it, reporting progress daily, and nudging you when a deal is ripe.',
    'fb.b1': 'One sentence sets the goal; Agent plans and schedules the rest',
    'fb.b2': 'Plan reviewed and approved before it runs; manual takeover anytime',
    'fb.b3': 'Find, greet, reply, add WeChat — every action logged, daily reports',
    'fc.kicker': 'Customers at a glance',
    'fc.title': 'A thousand leads in hand — who to follow, who first, clear at a glance',
    'fc.desc':
      'Every prospect is auto-ranked: the most eager at the top, each with a reason — asked the price, compared brands, chased for a link. Who to contact first today takes one glance, and one tap starts the outreach. Pack up your list anytime; it survives any new computer.',
    'fc.b1': 'Most eager ranked first — no guessing who to follow',
    'fc.b2': 'Every customer comes with a “why worth following” reason',
    'fc.b3': 'Export your list anytime — the asset stays yours',
    'fd.kicker': 'Chat & follow-up',
    'fd.title': 'Customers reply — Agent catches them; intent ripens — handed to you',
    'fd.desc':
      'Preview every message before a batch greeting goes out — nothing sent wrong. Replies auto-file into records; however long the chat, nothing is forgotten. When a customer shares WeChat, Agent adds them as a friend automatically; quiet customers get warmed with auto likes and follows — you step in only at the “closing” moment.',
    'fd.b1': 'Batch greetings, each vetted before sending',
    'fd.b2': 'Replies auto-filed; progress at a glance',
    'fd.b3': 'Customer shares WeChat — auto-added, deal chain unbroken',
    'fe.kicker': 'Proprietary safety engine',
    'fe.title': 'Accounts grow steadier, business runs smoother',
    'fe.desc':
      'Guarded end-to-end by our proprietary account-safety engine: human-like behavior, isolated environments per account, and a risk-control brain that brakes the moment risk signs appear — better slow than gambling with your account.',
    'fe.b1': '7–14 day smart gradual onboarding, steady from day one',
    'fe.b2': 'Human-behavior system + smart caps, rock steady',
    'fe.b3': 'Risk-control brain on watch — brakes before risk lands',

    /* 对比表 */
    'cmp.title': 'Same goal — where SocialKitty is faster and cheaper',
    'cmp.sub': 'One table on efficiency and cost: versus paid ads, cloud tools, and manual work.',
    'cmp.h0': 'What you care about',
    'cmp.hint': '← Swipe for the full comparison →',
    'cmp.h2': 'Cloud tools',
    'cmp.h3': 'Paid ads',
    'cmp.h4': 'Manual work',
    'cmp.r1': 'Customers reached per day',
    'cmp.v1a': '✔ Up to <span class="num">800+</span> leads/day per account in internal beta (varies)',
    'cmp.v1b': 'Partially automated',
    'cmp.v1c': 'Volume scales, so does the cost',
    'cmp.v1d': 'Dozens, one by one',
    'cmp.r2': 'Cost per customer',
    'cmp.v2a': '✔ No ad click fees; subscription from <span class="num">¥388/mo</span>',
    'cmp.v2b': 'Subscription + add-ons',
    'cmp.v2c': 'Click costs rise year after year',
    'cmp.v2d': '~¥150–200, mostly labor',
    'cmp.r3': 'Need to hire?',
    'cmp.v3a': '✔ One person is enough',
    'cmp.v3b': 'Needs dedicated setup and upkeep',
    'cmp.v3c': 'Needs a media buyer or agency',
    'cmp.v3d': 'At least one customer-service rep',
    'cmp.r4': 'Who answers customers',
    'cmp.v4a': '✔ Agent replies 24/7, takeover anytime',
    'cmp.v4b': 'Mostly just write scripts',
    'cmp.v4c': 'Inquiries still land on you',
    'cmp.v4d': 'Manual replies, can’t keep up',
    'cmp.r5': 'Are accounts safe',
    'cmp.v5a': '✔ Proprietary safety engine, brakes before risk lands',
    'cmp.v5b': 'Varies by product',
    'cmp.v5c': 'No daily account operations',
    'cmp.v5d': 'Most human-like, just slow',
    'cmp.r6': 'Who owns customer data',
    'cmp.v6a': '✔ Encrypted locally — export or erase anytime',
    'cmp.v6b': 'Held on vendor servers',
    'cmp.v6c': 'Locked in platform dashboards',
    'cmp.v6d': 'Scattered sheets, easily lost',

    /* 平台与系统 */
    'plat.kicker': 'Platforms & OS',
    'plat.title': 'Every platform. Every device.',
    'plat.sub': 'One client covers the leading social platforms at home and abroad.',
    'plat.social.title': 'Social platforms',
    'plat.social.sub': 'Home and overseas — new platforms keep joining',
    'plat.os.title': 'Client systems',
    'plat.os.sub': 'Desktop client + WeChat Mini Program remote control',
    'plat.os.winSub': 'Desktop client',
    'plat.os.macSub': 'Intel / Apple Silicon',
    'plat.os.wxSub': 'Remote control',
    'plat.os.androidSub': 'Mobile app',
    'plat.os.g1': 'Supported',
    'plat.os.g2': 'Coming soon',
    'plat.note':
      'One subscription — new platforms and new systems unlock free as they ship. The longer you use it, the more it’s worth.',
    'plat.g1': 'Live now',
    'plat.g2': 'Coming soon',
    'plat.n1': 'Douyin',
    'plat.n2': 'Xiaohongshu',
    'plat.n3': 'Kuaishou',
    'plat.n4': 'X (Twitter)',
    'plat.liveTag': 'Supported',
    'plat.bilingual': 'CN/EN signals',

    /* 定价 */
    'price.kicker': 'Subscription',
    'price.title': 'Hire a 24/7 lead-gen team — from ¥13 a day',
    'price.mt': '≈ a milk tea a day',
    'price.sub':
      'Start monthly, or save 20% yearly — new features and platforms free while subscribed',
    'price.trial.name': 'Free trial',
    'price.trial.unit': '/ 5 days',
    'price.trial.desc': 'Free for 5 days — your data is kept and exportable',
    'price.trial.f1': '1 account with full permissions — start the flow',
    'price.trial.f2': 'AI employees on standby — take over the moment you upgrade',
    'price.trial.f3': 'Hands-on: find leads and close, step by step',
    'price.trial.cta': 'Start 5 days free',
    'price.basic.name': 'Basic',
    'price.perMonth': '/ mo',
    'price.basic.year': '¥3,720/yr (20% off)',
    'price.basic.desc': 'One person — the output of a whole lead-gen team',
    'price.basic.f1': 'Supports 15 accounts finding customers in parallel',
    'price.basic.f2': 'AI at a steady pace — finds leads, greets, replies',
    'price.basic.f3': 'Leads flow in and customers get answered — key actions need your approval, manual takeover anytime',
    'price.basic.f4': "Digital employees + CRM — one person, a team's output",
    'price.cta': 'Contact us to activate',
    'price.pro.ribbon': 'Best for scale',
    'price.pro.name': 'Pro',
    'price.pro.year': '¥6,600/yr (20% off)',
    'price.pro.desc': 'Turn lead-gen into scale — not manual labor',
    'price.pro.f1': 'No account ceiling — sell across a matrix',
    'price.pro.f2': 'AI at full depth — around the clock, nurturing to intent',
    'price.pro.f3': '3× the AI capacity — keeps up with every lead at peak',
    'price.pro.f4': 'WeChat Mini Program remote control — no need to stay at your desk',
    'price.pro.f5': 'First access to powerful new features',
    'price.pro.f6': 'The more accounts you run, the less each one costs',
    'price.custom.name': 'Enterprise',
    'price.custom.val': 'Custom quote',
    'price.custom.desc': 'Private deployment · custom workflows',
    'price.custom.f1': 'Multi-user, multi-terminal deployment',
    'price.custom.f2': 'Custom workflow development',
    'price.custom.f3': 'Dedicated service & training',
    'price.custom.cta': 'Talk to sales',
    'price.note': 'Official pricing · contact us to activate · monthly or yearly, switch anytime',

    /* FAQ */
    'faq.title': 'FAQ',
    'faq.q1': 'Will it put my accounts at risk?',
    'faq.a1':
      'A proprietary account-safety engine: a human-behavior system makes every action look real, isolated environments separate each account, and a risk-control brain watches health signals around the clock — automatically slowing down the moment risk signs appear, with gradual safe onboarding for new accounts. Better slow than gambling with your account; please also follow platform rules and set sane intensity.',
    'faq.q2': 'Will the Agent send messages or chat with customers on its own?',
    'faq.a2':
      'After you set a goal, Agent drafts the acquisition plan and, together with key actions like contacting new customers, always sends them for your review first — nothing goes out until you approve. Once an account is connected, daily auto-replies follow the persona you set, with every action logged; you can switch back to manual anytime. Agent does the work — you stay in control.',
    'faq.q3': 'Is my customer data safe? Could it leak?',
    'faq.a3':
      'Customer profiles and chats are whole-database encrypted with our proprietary key system, stored on your own computer and bound to the device — a copied file won’t even open; our servers never see your customer data. Export anytime, or erase everything with one tap.',
    'faq.q4': 'Does the free trial cost anything? What happens to my data when it ends?',
    'faq.a4':
      'Completely free — no card required. Run the full lead-gen flow for 5 days; when you upgrade, AI employees take over and all trial data carries over seamlessly. Your data is not deleted or locked — export it anytime.',

    'faq.q5': 'Do future updates or new platforms cost extra?',
    'faq.a5':
      'All feature updates, experience improvements and new platforms are free while subscribed — one subscription, growing value.',
    'cmp.note':
      '* Lead and cost figures come from internal beta benchmarks; actual results vary by industry, account and strategy. Comparison is by generic category, not aimed at any named competitor.',
    /* 最终 CTA */
    'cta.title': 'Put your AI employees to work today',
    'cta.sub':
      'Start your 5-day free trial — no card required. Get your first batch of leads into the list, then decide what’s next.',
    'cta.qqLabel': 'Chat with us (recommended)',
    'cta.mailLabel': 'Business & inquiries',
    'cta.copy': 'Copy',
    'cta.note':
      "Add us with the note 'SocialKitty trial' for a fast response during business hours",

    /* 页脚 */
    'foot.tagline':
      'One-stop AI lead-gen platform: hand lead-gen to AI employees, keep the closing to yourself.',
    'foot.col1': 'Product',
    'foot.col2': 'Support',
    'foot.col3': 'Legal',
    'foot.contact': 'Contact us',
    'foot.terms': 'Terms of Service',
    'foot.privacy': 'Privacy Policy',
    'foot.disclaimer':
      "This product is a productivity tool. Please use it in compliance with each platform's terms of service and local laws.",
    'foot.rights': 'All rights reserved',
  }

  var I18N = { zh: null, en: EN }
  var STORAGE_KEY = 'sa-lang'

  /* 从 DOM 捕获中文基准（index.html 内联中文 → zh 包，永不失同步） */
  function captureZh() {
    var pack = { '_meta.title': document.title }
    var metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) pack['_meta.desc'] = metaDesc.getAttribute('content')
    var nodes = document.querySelectorAll('[data-i18n]')
    for (var i = 0; i < nodes.length; i++) {
      pack[nodes[i].getAttribute('data-i18n')] = nodes[i].innerHTML
    }
    I18N.zh = pack
  }

  function applyLang(lang) {
    var pack = I18N[lang] || I18N.zh
    var nodes = document.querySelectorAll('[data-i18n]')
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n')
      if (pack[key] != null) nodes[i].innerHTML = pack[key]
    }
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN'
    if (pack['_meta.title']) document.title = pack['_meta.title']
    var metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc && pack['_meta.desc']) metaDesc.setAttribute('content', pack['_meta.desc'])
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch (e) {
      /* 隐私模式下静默 */
    }
    var btns = document.querySelectorAll('.lang-btn')
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.toggle('active', btns[j].getAttribute('data-lang') === lang)
    }
  }

  function getStoredLang() {
    try {
      return localStorage.getItem(STORAGE_KEY)
    } catch (e) {
      return null
    }
  }

  global.SAI18N = {
    packs: I18N,
    captureZh: captureZh,
    applyLang: applyLang,
    getStoredLang: getStoredLang,
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { EN: EN }
  }
})(typeof window !== 'undefined' ? window : globalThis)
