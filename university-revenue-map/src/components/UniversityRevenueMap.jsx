import React, { useState, useCallback, useEffect, useRef } from 'react';

// ============================================================================
// UNIVERSITY REVENUE MAP — Interactive Visualization
// ============================================================================
// A three-level interactive map showing all university revenue streams,
// value multipliers, and infrastructure assets.
//
// L1: Overview Map — clickable cards showing all categories
// L2: Deep Dive — formula, narrative, sub-tracks, magnitude, AI fit
// L3: Drill Down — strategic implications, comparison matrix
//
// Design System: Data-Dense Dashboard (UI/UX Pro Max)
// Colors: Blue data + amber highlights
// Typography: Fira Sans / Fira Code
// ============================================================================

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────

const TOKENS = {
  colors: {
    primary: '#1E40AF',
    onPrimary: '#FFFFFF',
    secondary: '#3B82F6',
    accent: '#D97706',
    background: '#F8FAFC',
    foreground: '#1E3A8A',
    muted: '#E9EEF6',
    mutedForeground: '#64748B',
    border: '#DBEAFE',
    destructive: '#DC2626',
    ring: '#1E40AF',
    // Category colors
    incomeBg: '#EFF6FF',
    incomeBorder: '#BFDBFE',
    incomeText: '#1E40AF',
    multiplierBg: '#FEF3C7',
    multiplierBorder: '#FDE68A',
    multiplierText: '#92400E',
    infrastructureBg: '#F0FDF4',
    infrastructureBorder: '#BBF7D0',
    infrastructureText: '#166534',
    // Card states
    cardHover: '#DBEAFE',
    cardActive: '#1E40AF',
    overlayBg: 'rgba(0, 0, 0, 0.5)',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
  },
  typography: {
    fontFamily: "'Fira Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontFamilyMono: "'Fira Code', 'SF Mono', 'Fira Code', monospace",
    h1: { fontSize: '32px', fontWeight: 700, lineHeight: '1.2' },
    h2: { fontSize: '24px', fontWeight: 600, lineHeight: '1.3' },
    h3: { fontSize: '18px', fontWeight: 600, lineHeight: '1.4' },
    body: { fontSize: '16px', fontWeight: 400, lineHeight: '1.6' },
    small: { fontSize: '14px', fontWeight: 400, lineHeight: '1.5' },
    xs: { fontSize: '12px', fontWeight: 500, lineHeight: '1.4' },
  },
  radius: {
    sm: '6px',
    md: '10px',
    lg: '16px',
    xl: '20px',
  },
  shadow: {
    sm: '0 1px 2px rgba(0,0,0,0.05)',
    md: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
    lg: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)',
    xl: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
  },
  animation: {
    fast: '150ms',
    normal: '200ms',
    slow: '300ms',
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
};

// ─── DATA: ALL CATEGORIES ────────────────────────────────────────────────────

const CATEGORIES = {
  income: {
    id: 'income',
    title: 'INCOME STREAMS',
    subtitle: 'Direct money flowing into the university\'s P&L',
    icon: '💰',
    color: TOKENS.colors.incomeText,
    bg: TOKENS.colors.incomeBg,
    border: TOKENS.colors.incomeBorder,
    cards: [
      {
        id: 'tuition',
        title: 'Tuition',
        description: 'Students pay to learn',
        magnitude: '50-80%',
        margin: '20-40%',
        aiPotential: 4,
      },
      {
        id: 'research-grants',
        title: 'Research Grants',
        description: 'External bodies pay for research (overhead portion)',
        magnitude: '2-10%',
        margin: '60-80%',
        aiPotential: 5,
      },
      {
        id: 'donations',
        title: 'Donations & Endowment',
        description: 'Donors give; endowment earns returns',
        magnitude: '0-30%',
        margin: '90%+',
        aiPotential: 2,
      },
      {
        id: 'events',
        title: 'Events & Executive Ed',
        description: 'Conferences, bootcamps, exec programs, festivals',
        magnitude: '1-15%',
        margin: '60-80%',
        aiPotential: 4,
      },
      {
        id: 'ip-licensing',
        title: 'IP & Licensing',
        description: 'Patents, curricula, software, trademarks licensed out',
        magnitude: '0-2%',
        margin: '80-95%',
        aiPotential: 3,
      },
      {
        id: 'real-estate',
        title: 'Real Estate & Facilities',
        description: 'Hostels, venue rental, parking, retail concessions',
        magnitude: '1-5%',
        margin: '30-50%',
        aiPotential: 2,
      },
      {
        id: 'government',
        title: 'Government Funding',
        description: 'Operational grants, scheme-based funding (NEP, RUSA)',
        magnitude: '0-80%',
        margin: '10-25%',
        aiPotential: 2,
      },
      {
        id: 'other-revenue',
        title: 'Other Revenue',
        description: 'Entrance exams, certifications, publishing, incubation equity',
        magnitude: '1-15%',
        margin: '40-70%',
        aiPotential: 3,
      },
    ],
  },
  multipliers: {
    id: 'multipliers',
    title: 'VALUE MULTIPLIERS',
    subtitle: 'Things that don\'t generate money directly but inflate the value of everything else',
    icon: '📈',
    color: TOKENS.colors.multiplierText,
    bg: TOKENS.colors.multiplierBg,
    border: TOKENS.colors.multiplierBorder,
    cards: [
      {
        id: 'placement',
        title: 'Placement Quality',
        description: 'Drives tuition premium, brand prestige, alumni donations',
        magnitude: 'N/A',
        margin: 'N/A',
        aiPotential: 5,
        exception: 'Co-op programs (Waterloo), sponsored chairs (Infosys), T&P fees (student-paid) can make this a direct income stream.',
      },
      {
        id: 'brand',
        title: 'Brand & Reputation',
        description: 'Drives student quality, faculty recruitment, donor willingness',
        magnitude: 'N/A',
        margin: 'N/A',
        aiPotential: 3,
      },
      {
        id: 'alumni',
        title: 'Alumni Network',
        description: 'Drives donations, hiring, partnerships, referrals',
        magnitude: 'N/A',
        margin: 'N/A',
        aiPotential: 3,
      },
      {
        id: 'student-life',
        title: 'Student Life & Engagement',
        description: 'Conferences, activities, culture — drives brand, loyalty, outcomes',
        magnitude: 'N/A',
        margin: 'N/A',
        aiPotential: 3,
      },
    ],
  },
  infrastructure: {
    id: 'infrastructure',
    title: 'INFRASTRUCTURE',
    subtitle: 'Physical/intangible assets that enable everything',
    icon: '🏗️',
    color: TOKENS.colors.infrastructureText,
    bg: TOKENS.colors.infrastructureBg,
    border: TOKENS.colors.infrastructureBorder,
    cards: [
      {
        id: 'labs',
        title: 'Labs & Research Infrastructure',
        description: 'Equipment, specialized spaces, maker spaces, industry-sponsored labs',
        magnitude: 'N/A',
        margin: 'N/A',
        aiPotential: 5,
      },
      {
        id: 'media',
        title: 'Media & Content',
        description: 'Journals, textbooks, online courses, brand content',
        magnitude: '0-5%',
        margin: '80-95%',
        aiPotential: 4,
      },
      {
        id: 'audience',
        title: 'Audience & Network',
        description: 'Student body as network, industry partnerships, employer relationships',
        magnitude: 'N/A',
        margin: 'N/A',
        aiPotential: 3,
      },
      {
        id: 'digital',
        title: 'Digital Platforms',
        description: 'LMS, ERP, campus software, AI tools (Claude, Lovable, Purple Fabric)',
        magnitude: '0-5%',
        margin: '80-95%',
        aiPotential: 5,
        note: 'Starts as Infrastructure → becomes Multiplier when leveraged for outcomes → becomes Income when sold as certified programs.',
      },
    ],
  },
};

// ─── DATA: LEVEL 2 CONTENT ───────────────────────────────────────────────────

const L2_CONTENT = {
  'tuition': {
    title: 'TUITION',
    formula: 'Revenue = (Enrolled Students) × (Student Tier π) × (Fee per Student)',
    variables: [
      {
        name: 'Q = Quantity',
        description: 'Total enrolled students (UG + PG + doctoral)',
        range: '500 → 50,000',
      },
      {
        name: 'P = Price',
        description: 'Fee per student per year',
        range: '₹50K–2L (India) | $30K–80K (US/UK)',
      },
      {
        name: 'π = Positioning',
        description: 'Student quality tier (entrance selectivity, brand pull)',
        range: 'Tier 3: 1× → Tier 1: 5–10×',
      },
    ],
    narrative: [
      'Imagine you\'re a student in India. You can go to a local government college for ₹50,000 a year, or you can go to IIM-Ahmedabad for ₹25 lakhs. Same product — a management degree. Ten times the price for the same thing.',
      'What are you actually paying for? Not the classes. You\'re paying for the brand. The IIM-A tag on your resume opens doors that a government college tag never will. That\'s the π — the positioning multiplier.',
      'Here\'s how it works step by step:',
      'Step 1: The university builds its brand over decades — great faculty, great alumni, great placement records.',
      'Step 2: Better brand → better students want to come → higher entrance scores → more selective admissions.',
      'Step 3: More selective → employers take notice → higher placement rates → higher starting salaries.',
      'Step 4: Higher salaries → alumni donate more → university gets more resources → better facilities, more scholarships.',
      'Step 5: Better resources → even better reputation → the cycle continues.',
      'That cycle is why IIM-A can charge ₹25 lakhs while a state college charges ₹50,000. The π multiplier is the single biggest driver of university revenue.',
    ],
    subTracks: [
      { name: 'UG programs', desc: 'High volume, low price, π varies by brand' },
      { name: 'PG/MBA', desc: 'Moderate volume, high price, π is the biggest lever' },
      { name: 'Doctoral programs', desc: 'Low volume, often funded, high indirect value' },
      { name: 'Online/distance learning', desc: 'Very high volume, very low price, π ≈ 0.5×' },
      { name: 'Short courses/certificates', desc: 'Moderate volume, moderate price, growing fast' },
    ],
    magnitude: [
      { institution: 'Tier-1 Indian University', students: '10,000', pi: '5×', fee: '₹3L', total: '₹1,500 Cr/year' },
      { institution: 'Tier-3 Indian University', students: '15,000', pi: '1×', fee: '₹1L', total: '₹150 Cr/year' },
      { institution: 'Harvard University', students: '20,000', pi: '10×', fee: '$55K', total: '$1.1B/year' },
    ],
    aiFit: {
      potential: 4,
      description: 'AI for admissions prospecting, personalized outreach, chat-based student support, dropout prediction.',
      opportunity: 'The bottleneck isn\'t teaching — it\'s student acquisition and retention. AI can compress admissions from months to weeks and predict which students will drop out before they decide to leave.',
    },
  },
  'research-grants': {
    title: 'RESEARCH GRANTS',
    formula: 'Revenue = (Number of Grants) × (Grant Prestige π) × (Grant Value × Overhead Rate)',
    variables: [
      {
        name: 'Q = Quantity',
        description: 'Active research grants / contracts',
        range: '10 → 2,000',
      },
      {
        name: 'P = Price',
        description: 'Grant value × institutional overhead rate (typically 8–60%)',
        range: '₹10L–₹50Cr per grant; overhead capture ₹8L–₹30Cr',
      },
      {
        name: 'π = Positioning',
        description: 'Grant prestige tier (govt basic vs. industry-sponsored vs. international foundation)',
        range: 'Basic: 1× → Industry/NIH: 5–20×',
      },
    ],
    narrative: [
      'Imagine you\'re a professor at IIT-Bombay. You write a research proposal and win a ₹5 Crore grant from the government.',
      'Here\'s what happens next:',
      'Step 1: The ₹5 Crore doesn\'t all go to your lab. Most of it goes to "direct costs" — equipment, PhD student stipends, travel, reagents.',
      'Step 2: But a slice — usually 10–15% in India, 50–60% in the US — goes to the university as "overhead." This is the university\'s cut for using its buildings, library, IT infrastructure, and compliance team.',
      'Step 3: That overhead money pays for the things that make research possible but nobody thinks about — the electricity for the lab, the library subscriptions, the HR team that hires research assistants.',
      'Step 4: The more prestigious the grant, the bigger the overhead rate. A government grant might give you 15% overhead. An NIH grant in the US gives you 60%. That\'s the π multiplier.',
      'Step 5: Why does this matter? Because research output drives university rankings. Rankings drive student quality. Student quality drives tuition pricing. It\'s a flywheel, not just a P&L line.',
    ],
    subTracks: [
      { name: 'Government research grants', desc: 'Predictable, low prestige, moderate volume' },
      { name: 'Industry-sponsored research', desc: 'High prestige, low volume, strategic value' },
      { name: 'International foundation grants', desc: 'Very high prestige, very low volume (Wellcome, Gates, NSF)' },
      { name: 'Consulting contracts', desc: 'High price, episodic volume' },
      { name: 'Lab/spin-off revenue', desc: 'Very high prestige if successful, lottery-ticket volume' },
    ],
    magnitude: [
      { institution: 'IIT-Bombay', total: '~₹800–1,200 Cr/year' },
      { institution: 'State University (India)', total: '~₹5–20 Cr/year' },
      { institution: 'Harvard University', total: '~$2.5B/year' },
    ],
    aiFit: {
      potential: 5,
      description: 'Literature review agents, grant-writing assistants, data analysis, compliance documentation.',
      opportunity: 'The bottleneck isn\'t writing proposals. It\'s the 200+ hours of literature review, data extraction, and compliance documentation that precede them. AI can compress this from weeks to days.',
    },
  },
  'donations': {
    title: 'DONATIONS & ENDOWMENT',
    formula: 'Revenue = (Donor Base) × (Donor Wealth π) × (Average Gift × Annual Campaign Rate)',
    variables: [
      {
        name: 'Q = Quantity',
        description: 'Active donors (alumni + corporations + foundations)',
        range: '100 → 500,000+',
      },
      {
        name: 'P = Price',
        description: 'Average gift × annual giving rate',
        range: '₹1,000–50L per gift; 5–20% of donor base gives annually',
      },
      {
        name: 'π = Positioning',
        description: 'Donor wealth tier (alumnus earning ₹10L/year vs. ₹100Cr/year)',
        range: 'Mid-tier: 1× → Ultra-high-net-worth: 50–10,000×',
      },
    ],
    narrative: [
      'Imagine you graduated from a university 20 years ago. You\'re now earning well. Every year, the university sends you a letter: "Help us build a new library." You send ₹10,000.',
      'That\'s one donor. Now imagine you\'re a billionaire who graduated from Harvard. Harvard asks for a gift. You give ₹50 Crore.',
      'Same action. 50 lakh times difference. That\'s the π multiplier.',
      'Here\'s how donations work:',
      'Step 1: The university builds an alumni database — everyone who ever enrolled.',
      'Step 2: It segments them by wealth, loyalty, and engagement. The top 1% of donors give 50% of all donations.',
      'Step 3: It runs annual campaigns — "Give Back Month," "Building Fund Drive," etc.' ,
      'Step 4: For major donors, it assigns relationship managers who visit, build relationships, and propose named gifts — "This building will be the [Your Name] School of Business."',
      'Step 5: The endowment is the pile of money that\'s been donated and invested. It earns returns every year. Harvard\'s endowment is $50 billion. It earns about $2 billion per year just from investments.',
    ],
    subTracks: [
      { name: 'Alumni donations', desc: 'Recurring, moderate volume, moderate π' },
      { name: 'Corporate donations/sponsorships', desc: 'Low volume, very high value (₹Cr+ per deal)' },
      { name: 'Foundation/grant donations', desc: 'Episodic, high value, low volume' },
      { name: 'Endowment returns', desc: 'For established universities (Harvard: $50B → ~$2B/year)' },
      { name: 'Named chairs/buildings', desc: 'Very high value (₹5–50Cr per naming), very low volume' },
    ],
    magnitude: [
      { institution: 'Harvard Endowment', total: '$50B corpus → ~$2B/year returns' },
      { institution: 'IIM-A Corpus', total: '~₹2,000–3,000 Cr' },
      { institution: 'Typical Indian Private University', total: '~₹0–10 Cr (young, limited alumni wealth)' },
    ],
    aiFit: {
      potential: 2,
      description: 'AI for donor segmentation, personalized outreach, campaign optimization.',
      opportunity: 'AI can help identify which alumni are most likely to donate and personalize outreach. But the core driver is brand prestige and alumni wealth — things AI can\'t create directly.',
    },
  },
  'placement': {
    title: 'PLACEMENT QUALITY',
    formula: 'Value = (Students Placed) × (Placement Quality π) × (Placement-Driven Fee Premium)',
    variables: [
      {
        name: 'Q = Quantity',
        description: 'Students placed per year',
        range: '500 → 15,000',
      },
      {
        name: 'P = Price',
        description: 'The premium students pay because of placement outcomes',
        range: '₹0 (public) → ₹25L premium for IIM' },
      {
        name: 'π = Positioning',
        description: 'Placement quality (T1 company vs. T3, median CTC)',
        range: 'T3: 1× → T1 (FAANG/MBB): 5–20×',
      },
    ],
    narrative: [
      'Here\'s the thing about placements: for 95% of universities, companies don\'t pay the university for placements. It works the other way around.',
      'Students (or their parents) pay the university tuition. The university provides access to companies. The company gets free access to pre-filtered, campus-trained talent.',
      'Why? Because the university\'s #1 marketing metric is its placement rate. A 90% placement rate at median ₹15 LPA is worth more than any advertising campaign. It attracts better students, who pay higher fees, who become better alumni, who donate more.',
      'Here\'s how placements create value:',
      'Step 1: The Training & Placement Office (TPO) builds relationships with companies.',
      'Step 2: Companies send job descriptions. The TPO matches students to roles.',
      'Step 3: Students prepare — resumes, interviews, coding tests.',
      'Step 4: Companies hire. The placement rate goes up. The median salary goes up.',
      'Step 5: Next year, more students apply. The university can charge higher fees. The brand gets stronger.',
      'Exceptions exist: Co-op programs (University of Waterloo) where companies pay $8–12K per student. Sponsored chairs (Infosys programs) where companies fund dedicated tracks. T&P fees (many Indian private colleges) where students pay ₹1–3L only if placed.',
    ],
    subTracks: [
      { name: 'Placement-driven fee premium', desc: 'Students pay 3–10× more because of placement outcomes' },
      { name: 'Co-op programs', desc: 'Companies pay university per student (Waterloo model)' },
      { name: 'Sponsored chairs/programs', desc: 'Companies fund dedicated tracks for first-right to hire' },
      { name: 'T&P fees (student-paid)', desc: 'Institute charges fee only if student gets placed' },
      { name: 'Alumni network value', desc: 'Placed alumni drive donations, hiring, referrals' },
    ],
    magnitude: [
      { institution: 'IIM-A (Top Tier)', total: '100% placement, median ₹34 LPA, drives ₹25L fee premium' },
      { institution: 'State University (India)', total: '30–50% placement, median ₹3–5 LPA, minimal fee premium' },
      { institution: 'University of Waterloo (Co-op)', total: 'Companies pay $8–12K per co-op student' },
    ],
    aiFit: {
      potential: 5,
      description: 'Job-student matching, CV/cover-letter AI, interview prep, placement analytics.',
      opportunity: 'AI can compress the placement prep cycle from weeks to days. Resume optimization, mock interviews, skill gap analysis — all things AI does better than humans at scale.',
    },
  },
  'digital': {
    title: 'DIGITAL PLATFORMS',
    formula: 'Value = (Active Users) × (Platform Quality π) × (Usage Frequency)',
    variables: [
      {
        name: 'Q = Quantity',
        description: 'Active users on the platform (students, faculty, admin)',
        range: '100 → 50,000+',
      },
      {
        name: 'P = Price',
        description: 'License fee per seat or per campus',
        range: '₹99,500/month (Purple Fabric India) | £2,000/month (LBS)' },
      {
        name: 'π = Positioning',
        description: 'Platform quality (basic LMS vs. AI-powered agentic platform)',
        range: 'Basic: 1× → AI Platform: 5–10×',
      },
    ],
    narrative: [
      'Imagine you\'re a university. You have a Learning Management System (LMS) — something like Moodle or Canvas. Teachers upload slides. Students download them. It works. It\'s basic.',
      'Now imagine you add Purple Fabric — an AI platform where faculty can build agents that grade assignments, answer student questions, track progress, and automate admin work.',
      'Same category — a digital platform. Ten times the value. That\'s the π multiplier.',
      'Here\'s how digital platforms create value:',
      'Step 1: The university licenses the platform — Purple Fabric, Claude API, Lovable, whatever.',
      'Step 2: Faculty and students start using it for daily work — teaching, learning, research, admin.',
      'Step 3: Outcomes improve — better grades, faster research, less admin time.',
      'Step 4: The university brands this as "AI-powered campus" — which attracts better students and faculty.',
      'Step 5: If the platform is good enough, the university can sell certified programs — "Purple Fabric Certified AI Practitioner" — and charge students extra for the certification.',
      'The key insight: the same partnership can live in different categories depending on how it\'s used. Just giving students access to Claude = Infrastructure. Using Claude to improve placement outcomes = Multiplier. Selling a "Claude-certified" program = Income.',
    ],
    subTracks: [
      { name: 'LMS/ERP systems', desc: 'Basic teaching and admin infrastructure' },
      { name: 'AI tool partnerships', desc: 'Claude, Lovable, Purple Fabric — start as Infrastructure' },
      { name: 'Industry-sponsored labs', desc: 'Companies fund labs on campus for talent pipeline' },
      { name: 'Certified programs', desc: 'When platform access becomes a sellable credential' },
      { name: 'Data/analytics layer', desc: 'Student performance analytics, early warning systems' },
    ],
    magnitude: [
      { institution: 'Basic LMS (Moodle)', total: '₹5–50L/year, 1–2% of revenue' },
      { institution: 'AI Platform (Purple Fabric)', total: '₹99,500/month per campus, growing' },
      { institution: 'Integrated AI Campus', total: 'Strategic value: drives π for Tuition, Placement, Brand' },
    ],
    aiFit: {
      potential: 5,
      description: 'This IS the AI play. Purple Fabric on campus is Infrastructure that becomes Multiplier when leveraged for outcomes.',
      opportunity: 'The flywheel: Governed AI access → Students + faculty use Purple Fabric → Outcomes improve + campus knowledge enriches EKG → Graduates specify PF + reference logos → Faster enterprise adoption.',
    },
  },
};

// Add default content for categories not yet fully fleshed out
Object.keys(CATEGORIES).forEach((categoryKey) => {
  CATEGORIES[categoryKey].cards.forEach((card) => {
    if (!L2_CONTENT[card.id]) {
      L2_CONTENT[card.id] = {
        title: card.title,
        formula: 'Revenue = (Quantity) × (Price) × (Positioning π)',
        variables: [
          { name: 'Q = Quantity', description: 'Units sold or transactions', range: 'Varies' },
          { name: 'P = Price', description: 'Revenue per unit', range: 'Varies' },
          { name: 'π = Positioning', description: 'Quality/premium tier', range: 'Low: 1× → High: 5–10×' },
        ],
        narrative: [
          'This is a revenue stream for universities. The exact mechanics depend on the specific category.',
          'The formula is always: Quantity × Price × Positioning. The positioning multiplier is what separates commodity from premium.',
          'Click through to explore the full breakdown with concrete examples and AI opportunities.',
        ],
        subTracks: [],
        magnitude: [],
        aiFit: { potential: 3, description: 'AI value potential in this category.', opportunity: 'To be explored.' },
      };
    }
  });
});

// ─── HELPER COMPONENTS ───────────────────────────────────────────────────────

const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <span
        key={i}
        style={{
          color: i < rating ? TOKENS.colors.accent : TOKENS.colors.muted,
          fontSize: '16px',
          transition: TOKENS.animation.normal,
        }}
      >
        ★
      </span>
    );
  }
  return <div style={{ display: 'flex', gap: '2px' }}>{stars}</div>;
};

const Badge = ({ children, color, bg }) => (
  <span
    style={{
      display: 'inline-block',
      padding: '2px 8px',
      borderRadius: TOKENS.radius.sm,
      fontSize: TOKENS.typography.xs.fontSize,
      fontWeight: TOKENS.typography.xs.fontWeight,
      color,
      backgroundColor: bg,
      fontFamily: TOKENS.typography.fontFamilyMono,
    }}
  >
    {children}
  </span>
);

// ─── LEVEL 1: THE MAP ────────────────────────────────────────────────────────

const Level1Map = ({ onCardClick, onCategoryClick }) => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredCategory, setHoveredCategory] = useState(null);

  return (
    <div style={{ padding: TOKENS.spacing.xl, maxWidth: '1400px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: TOKENS.xxl }}>
        <h1 style={{ ...TOKENS.typography.h1, color: TOKENS.colors.foreground, marginBottom: TOKENS.spacing.sm }}>
          University Revenue Map
        </h1>
        <p style={{ ...TOKENS.typography.body, color: TOKENS.colors.mutedForeground, maxWidth: '600px', margin: '0 auto' }}>
          Click any card to explore. Three categories. Sixteen tracks. One formula.
        </p>
      </div>

      {/* Income Streams */}
      <div
        onMouseEnter={() => setHoveredCategory('income')}
        onMouseLeave={() => setHoveredCategory(null)}
        style={{
          marginBottom: TOKENS.xxl,
          padding: TOKENS.spacing.lg,
          backgroundColor: hoveredCategory === 'income' ? TOKENS.colors.incomeBg : 'transparent',
          borderRadius: TOKENS.radius.lg,
          border: `1px solid ${hoveredCategory === 'income' ? TOKENS.colors.incomeBorder : 'transparent'}`,
          transition: `${TOKENS.animation.normal} ${TOKENS.animation.easing}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: TOKENS.spacing.sm, marginBottom: TOKENS.spacing.md }}>
          <span style={{ fontSize: '24px' }}>{CATEGORIES.income.icon}</span>
          <h2 style={{ ...TOKENS.typography.h2, color: TOKENS.colors.incomeText, margin: 0 }}>
            {CATEGORIES.income.title}
          </h2>
          <Badge color={TOKENS.colors.incomeText} bg={TOKENS.colors.incomeBg}>
            8 tracks
          </Badge>
        </div>
        <p style={{ ...TOKENS.typography.small, color: TOKENS.colors.incomeText, opacity: 0.7, marginBottom: TOKENS.spacing.md }}>
          {CATEGORIES.income.subtitle}
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: TOKENS.spacing.md }}>
          {CATEGORIES.income.cards.map((card) => (
            <button
              key={card.id}
              onClick={() => onCardClick(card)}
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                padding: TOKENS.spacing.md,
                backgroundColor: hoveredCard === card.id ? TOKENS.colors.cardHover : TOKENS.colors.incomeBg,
                border: `1px solid ${hoveredCard === card.id ? TOKENS.colors.incomeBorder : TOKENS.colors.incomeBorder}`,
                borderRadius: TOKENS.radius.md,
                cursor: 'pointer',
                textAlign: 'left',
                transition: `${TOKENS.animation.normal} ${TOKENS.animation.easing}`,
                transform: hoveredCard === card.id ? 'translateY(-2px)' : 'translateY(0)',
                boxShadow: hoveredCard === card.id ? TOKENS.shadow.md : TOKENS.shadow.sm,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: TOKENS.spacing.sm }}>
                <h3 style={{ ...TOKENS.typography.h3, color: TOKENS.colors.incomeText, margin: 0, flex: 1 }}>
                  {card.title}
                </h3>
                <Badge color={TOKENS.colors.incomeText} bg={TOKENS.colors.incomeBg}>
                  {card.magnitude}
                </Badge>
              </div>
              <p style={{ ...TOKENS.typography.small, color: TOKENS.colors.incomeText, opacity: 0.8, margin: '0 0 TOKENS.spacing.sm 0' }}>
                {card.description}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: TOKENS.spacing.sm }}>
                <span style={{ ...TOKENS.typography.xs, color: TOKENS.colors.mutedForeground }}>AI Value:</span>
                <StarRating rating={card.aiPotential} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Value Multipliers */}
      <div
        onMouseEnter={() => setHoveredCategory('multipliers')}
        onMouseLeave={() => setHoveredCategory(null)}
        style={{
          marginBottom: TOKENS.xxl,
          padding: TOKENS.spacing.lg,
          backgroundColor: hoveredCategory === 'multipliers' ? TOKENS.colors.multiplierBg : 'transparent',
          borderRadius: TOKENS.radius.lg,
          border: `1px solid ${hoveredCategory === 'multipliers' ? TOKENS.colors.multiplierBorder : 'transparent'}`,
          transition: `${TOKENS.animation.normal} ${TOKENS.animation.easing}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: TOKENS.spacing.sm, marginBottom: TOKENS.spacing.md }}>
          <span style={{ fontSize: '24px' }}>{CATEGORIES.multipliers.icon}</span>
          <h2 style={{ ...TOKENS.typography.h2, color: TOKENS.colors.multiplierText, margin: 0 }}>
            {CATEGORIES.multipliers.title}
          </h2>
          <Badge color={TOKENS.colors.multiplierText} bg={TOKENS.colors.multiplierBg}>
            4 tracks
          </Badge>
        </div>
        <p style={{ ...TOKENS.typography.small, color: TOKENS.colors.multiplierText, opacity: 0.7, marginBottom: TOKENS.spacing.md }}>
          {CATEGORIES.multipliers.subtitle}
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: TOKENS.spacing.md }}>
          {CATEGORIES.multipliers.cards.map((card) => (
            <button
              key={card.id}
              onClick={() => onCardClick(card)}
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                padding: TOKENS.spacing.md,
                backgroundColor: hoveredCard === card.id ? TOKENS.colors.cardHover : TOKENS.colors.multiplierBg,
                border: `1px solid ${hoveredCard === card.id ? TOKENS.colors.multiplierBorder : TOKENS.colors.multiplierBorder}`,
                borderRadius: TOKENS.radius.md,
                cursor: 'pointer',
                textAlign: 'left',
                transition: `${TOKENS.animation.normal} ${TOKENS.animation.easing}`,
                transform: hoveredCard === card.id ? 'translateY(-2px)' : 'translateY(0)',
                boxShadow: hoveredCard === card.id ? TOKENS.shadow.md : TOKENS.shadow.sm,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: TOKENS.spacing.sm }}>
                <h3 style={{ ...TOKENS.typography.h3, color: TOKENS.colors.multiplierText, margin: 0, flex: 1 }}>
                  {card.title}
                </h3>
                <Badge color={TOKENS.colors.multiplierText} bg={TOKENS.colors.multiplierBg}>
                  Multiplier
                </Badge>
              </div>
              <p style={{ ...TOKENS.typography.small, color: TOKENS.colors.multiplierText, opacity: 0.8, margin: '0 0 TOKENS.spacing.sm 0' }}>
                {card.description}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: TOKENS.spacing.sm }}>
                <span style={{ ...TOKENS.typography.xs, color: TOKENS.colors.mutedForeground }}>AI Value:</span>
                <StarRating rating={card.aiPotential} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Infrastructure */}
      <div
        onMouseEnter={() => setHoveredCategory('infrastructure')}
        onMouseLeave={() => setHoveredCategory(null)}
        style={{
          marginBottom: TOKENS.xxl,
          padding: TOKENS.spacing.lg,
          backgroundColor: hoveredCategory === 'infrastructure' ? TOKENS.colors.infrastructureBg : 'transparent',
          borderRadius: TOKENS.radius.lg,
          border: `1px solid ${hoveredCategory === 'infrastructure' ? TOKENS.colors.infrastructureBorder : 'transparent'}`,
          transition: `${TOKENS.animation.normal} ${TOKENS.animation.easing}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: TOKENS.spacing.sm, marginBottom: TOKENS.spacing.md }}>
          <span style={{ fontSize: '24px' }}>{CATEGORIES.infrastructure.icon}</span>
          <h2 style={{ ...TOKENS.typography.h2, color: TOKENS.colors.infrastructureText, margin: 0 }}>
            {CATEGORIES.infrastructure.title}
          </h2>
          <Badge color={TOKENS.colors.infrastructureText} bg={TOKENS.colors.infrastructureBg}>
            4 tracks
          </Badge>
        </div>
        <p style={{ ...TOKENS.typography.small, color: TOKENS.colors.infrastructureText, opacity: 0.7, marginBottom: TOKENS.spacing.md }}>
          {CATEGORIES.infrastructure.subtitle}
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: TOKENS.spacing.md }}>
          {CATEGORIES.infrastructure.cards.map((card) => (
            <button
              key={card.id}
              onClick={() => onCardClick(card)}
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                padding: TOKENS.spacing.md,
                backgroundColor: hoveredCard === card.id ? TOKENS.colors.cardHover : TOKENS.colors.infrastructureBg,
                border: `1px solid ${hoveredCard === card.id ? TOKENS.colors.infrastructureBorder : TOKENS.colors.infrastructureBorder}`,
                borderRadius: TOKENS.radius.md,
                cursor: 'pointer',
                textAlign: 'left',
                transition: `${TOKENS.animation.normal} ${TOKENS.animation.easing}`,
                transform: hoveredCard === card.id ? 'translateY(-2px)' : 'translateY(0)',
                boxShadow: hoveredCard === card.id ? TOKENS.shadow.md : TOKENS.shadow.sm,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: TOKENS.spacing.sm }}>
                <h3 style={{ ...TOKENS.typography.h3, color: TOKENS.colors.infrastructureText, margin: 0, flex: 1 }}>
                  {card.title}
                </h3>
                <Badge color={TOKENS.colors.infrastructureText} bg={TOKENS.colors.infrastructureBg}>
                  Enabler
                </Badge>
              </div>
              <p style={{ ...TOKENS.typography.small, color: TOKENS.colors.infrastructureText, opacity: 0.8, margin: '0 0 TOKENS.spacing.sm 0' }}>
                {card.description}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: TOKENS.spacing.sm }}>
                <span style={{ ...TOKENS.typography.xs, color: TOKENS.colors.mutedForeground }}>AI Value:</span>
                <StarRating rating={card.aiPotential} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── LEVEL 2: DEEP DIVE ──────────────────────────────────────────────────────

const Level2DeepDive = ({ card, onBack, onDrillDown }) => {
  const content = L2_CONTENT[card.id] || L2_CONTENT['default'];
  const category = Object.values(CATEGORIES).find((cat) =>
    cat.cards.some((c) => c.id === card.id)
  );

  return (
    <div style={{ padding: TOKENS.spacing.xl, maxWidth: '1000px', margin: '0 auto' }}>
      {/* Back button */}
      <button
        onClick={onBack}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: TOKENS.spacing.sm,
          padding: `${TOKENS.spacing.sm} ${TOKENS.spacing.md}`,
          backgroundColor: 'transparent',
          border: `1px solid ${TOKENS.colors.border}`,
          borderRadius: TOKENS.radius.md,
          cursor: 'pointer',
          color: TOKENS.colors.foreground,
          fontFamily: TOKENS.typography.fontFamily,
          fontSize: TOKENS.typography.small.fontSize,
          marginBottom: TOKENS.spacing.xl,
          transition: `${TOKENS.animation.normal} ${TOKENS.animation.easing}`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = TOKENS.colors.muted;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
        }}
      >
        ← Back to Map
      </button>

      {/* Title */}
      <h1 style={{ ...TOKENS.typography.h1, color: TOKENS.colors.foreground, marginBottom: TOKENS.spacing.lg }}>
        {content.title}
      </h1>

      {/* Formula */}
      <div
        style={{
          padding: TOKENS.spacing.lg,
          backgroundColor: TOKENS.colors.incomeBg,
          border: `1px solid ${TOKENS.colors.incomeBorder}`,
          borderRadius: TOKENS.radius.lg,
          marginBottom: TOKENS.spacing.xl,
        }}
      >
        <h2 style={{ ...TOKENS.typography.h3, color: TOKENS.colors.incomeText, marginBottom: TOKENS.spacing.sm }}>
          The Formula
        </h2>
        <p
          style={{
            ...TOKENS.typography.body,
            fontFamily: TOKENS.typography.fontFamilyMono,
            color: TOKENS.colors.foreground,
            lineHeight: '1.8',
          }}
        >
          {content.formula}
        </p>
      </div>

      {/* Variables */}
      <div style={{ marginBottom: TOKENS.spacing.xl }}>
        <h2 style={{ ...TOKENS.typography.h2, color: TOKENS.colors.foreground, marginBottom: TOKENS.spacing.md }}>
          The Variables
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: TOKENS.spacing.md }}>
          {content.variables.map((variable) => (
            <div
              key={variable.name}
              style={{
                padding: TOKENS.spacing.md,
                backgroundColor: TOKENS.colors.background,
                border: `1px solid ${TOKENS.colors.border}`,
                borderRadius: TOKENS.radius.md,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: TOKENS.spacing.sm }}>
                <h3 style={{ ...TOKENS.typography.h3, color: TOKENS.colors.primary, margin: 0 }}>
                  {variable.name}
                </h3>
                <Badge color={TOKENS.colors.primary} bg={TOKENS.colors.incomeBg}>
                  {variable.range}
                </Badge>
              </div>
              <p style={{ ...TOKENS.typography.body, color: TOKENS.colors.foreground, margin: 0 }}>
                {variable.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Narrative */}
      <div style={{ marginBottom: TOKENS.spacing.xl }}>
        <h2 style={{ ...TOKENS.typography.h2, color: TOKENS.colors.foreground, marginBottom: TOKENS.spacing.md }}>
          How It Works (Step by Step)
        </h2>
        <div style={{ padding: TOKENS.spacing.lg, backgroundColor: TOKENS.colors.background, border: `1px solid ${TOKENS.colors.border}`, borderRadius: TOKENS.radius.lg }}>
          {content.narrative.map((paragraph, index) => (
            <p
              key={index}
              style={{
                ...TOKENS.typography.body,
                color: TOKENS.colors.foreground,
                marginBottom: index < content.narrative.length - 1 ? TOKENS.spacing.md : 0,
                lineHeight: '1.7',
              }}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* Sub-Tracks */}
      {content.subTracks.length > 0 && (
        <div style={{ marginBottom: TOKENS.spacing.xl }}>
          <h2 style={{ ...TOKENS.typography.h2, color: TOKENS.colors.foreground, marginBottom: TOKENS.spacing.md }}>
            Sub-Tracks
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: TOKENS.spacing.md }}>
            {content.subTracks.map((track) => (
              <div
                key={track.name}
                style={{
                  padding: TOKENS.spacing.md,
                  backgroundColor: TOKENS.colors.background,
                  border: `1px solid ${TOKENS.colors.border}`,
                  borderRadius: TOKENS.radius.md,
                }}
              >
                <h4 style={{ ...TOKENS.typography.h3, color: TOKENS.colors.primary, margin: '0 0 TOKENS.spacing.sm 0' }}>
                  {track.name}
                </h4>
                <p style={{ ...TOKENS.typography.small, color: TOKENS.colors.mutedForeground, margin: 0 }}>
                  {track.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Exception Note */}
      {card.exception && (
        <div
          style={{
            padding: TOKENS.spacing.md,
            backgroundColor: TOKENS.colors.multiplierBg,
            border: `1px solid ${TOKENS.colors.multiplierBorder}`,
            borderRadius: TOKENS.radius.md,
            marginBottom: TOKENS.spacing.xl,
          }}
        >
          <p style={{ ...TOKENS.typography.small, color: TOKENS.colors.multiplierText, margin: 0 }}>
            <strong>⚠️ Exception:</strong> {card.exception}
          </p>
        </div>
      )}

      {/* Platform Note */}
      {card.note && (
        <div
          style={{
            padding: TOKENS.spacing.md,
            backgroundColor: TOKENS.colors.infrastructureBg,
            border: `1px solid ${TOKENS.colors.infrastructureBorder}`,
            borderRadius: TOKENS.radius.md,
            marginBottom: TOKENS.spacing.xl,
          }}
        >
          <p style={{ ...TOKENS.typography.small, color: TOKENS.colors.infrastructureText, margin: 0 }}>
            <strong>💡 Note:</strong> {card.note}
          </p>
        </div>
      )}

      {/* Magnitude Check */}
      {content.magnitude.length > 0 && (
        <div style={{ marginBottom: TOKENS.spacing.xl }}>
          <h2 style={{ ...TOKENS.typography.h2, color: TOKENS.colors.foreground, marginBottom: TOKENS.spacing.md }}>
            Magnitude Check
          </h2>
          <div
            style={{
              overflowX: 'auto',
              borderRadius: TOKENS.radius.md,
              border: `1px solid ${TOKENS.colors.border}`,
            }}
          >
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: TOKENS.typography.fontFamily }}>
              <thead>
                <tr style={{ backgroundColor: TOKENS.colors.muted }}>
                  <th style={{ ...TOKENS.typography.small, padding: TOKENS.spacing.md, textAlign: 'left', color: TOKENS.colors.foreground, borderBottom: `1px solid ${TOKENS.colors.border}` }}>
                    Institution
                  </th>
                  <th style={{ ...TOKENS.typography.small, padding: TOKENS.spacing.md, textAlign: 'left', color: TOKENS.colors.foreground, borderBottom: `1px solid ${TOKENS.colors.border}` }}>
                    Details
                  </th>
                  <th style={{ ...TOKENS.typography.small, padding: TOKENS.spacing.md, textAlign: 'left', color: TOKENS.colors.foreground, borderBottom: `1px solid ${TOKENS.colors.border}` }}>
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {content.magnitude.map((row, index) => (
                  <tr key={index} style={{ borderBottom: `1px solid ${TOKENS.colors.border}` }}>
                    <td style={{ ...TOKENS.typography.small, padding: TOKENS.spacing.md, color: TOKENS.colors.foreground }}>
                      {row.institution}
                    </td>
                    <td style={{ ...TOKENS.typography.small, padding: TOKENS.spacing.md, color: TOKENS.colors.mutedForeground }}>
                      {row.students || row.total}
                    </td>
                    <td style={{ ...TOKENS.typography.small, padding: TOKENS.spacing.md, color: TOKENS.colors.primary, fontFamily: TOKENS.typography.fontFamilyMono, fontWeight: 600 }}>
                      {row.total}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* AI Fit */}
      <div
        style={{
          padding: TOKENS.spacing.lg,
          backgroundColor: TOKENS.colors.incomeBg,
          border: `1px solid ${TOKENS.colors.incomeBorder}`,
          borderRadius: TOKENS.radius.lg,
          marginBottom: TOKENS.spacing.xl,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: TOKENS.spacing.md }}>
          <h2 style={{ ...TOKENS.typography.h2, color: TOKENS.colors.incomeText, margin: 0 }}>
            Why This Matters for AI / IDA
          </h2>
          <StarRating rating={content.aiFit.potential} />
        </div>
        <p style={{ ...TOKENS.typography.body, color: TOKENS.colors.foreground, marginBottom: TOKENS.spacing.md }}>
          {content.aiFit.description}
        </p>
        <p style={{ ...TOKENS.typography.body, color: TOKENS.colors.foreground }}>
          <strong>Opportunity:</strong> {content.aiFit.opportunity}
        </p>
      </div>

      {/* Drill Down Button */}
      <button
        onClick={onDrillDown}
        style={{
          width: '100%',
          padding: `${TOKENS.spacing.md} ${TOKENS.spacing.lg}`,
          backgroundColor: TOKENS.colors.primary,
          color: TOKENS.colors.onPrimary,
          border: 'none',
          borderRadius: TOKENS.radius.md,
          cursor: 'pointer',
          fontFamily: TOKENS.typography.fontFamily,
          fontSize: TOKENS.typography.body.fontSize,
          fontWeight: 600,
          transition: `${TOKENS.animation.normal} ${TOKENS.animation.easing}`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = TOKENS.colors.secondary;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = TOKENS.colors.primary;
        }}
      >
        Drill Down → Strategic Implications & Comparison
      </button>
    </div>
  );
};

// ─── LEVEL 3: DRILL DOWN ─────────────────────────────────────────────────────

const Level3DrillDown = ({ card, onBack }) => {
  return (
    <div style={{ padding: TOKENS.spacing.xl, maxWidth: '1000px', margin: '0 auto' }}>
      {/* Back button */}
      <button
        onClick={onBack}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: TOKENS.spacing.sm,
          padding: `${TOKENS.spacing.sm} ${TOKENS.spacing.md}`,
          backgroundColor: 'transparent',
          border: `1px solid ${TOKENS.colors.border}`,
          borderRadius: TOKENS.radius.md,
          cursor: 'pointer',
          color: TOKENS.colors.foreground,
          fontFamily: TOKENS.typography.fontFamily,
          fontSize: TOKENS.typography.small.fontSize,
          marginBottom: TOKENS.spacing.xl,
          transition: `${TOKENS.animation.normal} ${TOKENS.animation.easing}`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = TOKENS.colors.muted;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
        }}
      >
        ← Back to Deep Dive
      </button>

      <h1 style={{ ...TOKENS.typography.h1, color: TOKENS.colors.foreground, marginBottom: TOKENS.spacing.lg }}>
        {card.title} — Strategic Drill Down
      </h1>

      {/* Strategic Implications */}
      <div style={{ marginBottom: TOKENS.spacing.xl }}>
        <h2 style={{ ...TOKENS.typography.h2, color: TOKENS.colors.foreground, marginBottom: TOKENS.spacing.md }}>
          Strategic Implications
        </h2>
        <div
          style={{
            padding: TOKENS.spacing.lg,
            backgroundColor: TOKENS.colors.background,
            border: `1px solid ${TOKENS.colors.border}`,
            borderRadius: TOKENS.radius.lg,
          }}
        >
          <p style={{ ...TOKENS.typography.body, color: TOKENS.colors.foreground, marginBottom: TOKENS.spacing.md }}>
            <strong>1. The Flywheel Effect:</strong> Every revenue track connects to every other track through the π multiplier. Better placements → higher tuition premiums → more resources for research → better rankings → better faculty → more research → higher prestige → more donations. It\'s a system, not a set of isolated P&L lines.
          </p>
          <p style={{ ...TOKENS.typography.body, color: TOKENS.colors.foreground, marginBottom: TOKENS.spacing.md }}>
            <strong>2. AI\'s Real Opportunity:</strong> AI doesn\'t just automate tasks — it compresses time. What takes weeks (literature review, admissions processing, placement prep) can take days. Time compression is value creation.
          </p>
          <p style={{ ...TOKENS.typography.body, color: TOKENS.colors.foreground }}>
            <strong>3. The Purple Fabric Play:</strong> Purple Fabric on campus is Infrastructure that becomes a Value Multiplier when leveraged for outcomes (better placements, faster research, happier students). When the university sells "Purple Fabric Certified" programs, it becomes Income. The same asset lives in three categories depending on how it\'s used.
          </p>
        </div>
      </div>

      {/* Comparison Matrix */}
      <div style={{ marginBottom: TOKENS.spacing.xl }}>
        <h2 style={{ ...TOKENS.typography.h2, color: TOKENS.colors.foreground, marginBottom: TOKENS.spacing.md }}>
          Comparison Matrix — All Tracks
        </h2>
        <div
          style={{
            overflowX: 'auto',
            borderRadius: TOKENS.radius.md,
            border: `1px solid ${TOKENS.colors.border}`,
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: TOKENS.typography.fontFamily, minWidth: '600px' }}>
            <thead>
              <tr style={{ backgroundColor: TOKENS.colors.muted }}>
                <th style={{ ...TOKENS.typography.small, padding: TOKENS.spacing.md, textAlign: 'left', color: TOKENS.colors.foreground, borderBottom: `1px solid ${TOKENS.colors.border}` }}>
                  Track
                </th>
                <th style={{ ...TOKENS.typography.small, padding: TOKENS.spacing.md, textAlign: 'left', color: TOKENS.colors.foreground, borderBottom: `1px solid ${TOKENS.colors.border}` }}>
                  Typical % of Revenue
                </th>
                <th style={{ ...TOKENS.typography.small, padding: TOKENS.spacing.md, textAlign: 'left', color: TOKENS.colors.foreground, borderBottom: `1px solid ${TOKENS.colors.border}` }}>
                  Margin
                </th>
                <th style={{ ...TOKENS.typography.small, padding: TOKENS.spacing.md, textAlign: 'left', color: TOKENS.colors.foreground, borderBottom: `1px solid ${TOKENS.colors.border}` }}>
                  AI Value
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                { track: 'Tuition', pct: '50–80%', margin: '20–40%', ai: 4 },
                { track: 'Research Grants', pct: '2–10%', margin: '60–80%', ai: 5 },
                { track: 'Donations & Endowment', pct: '0–30%', margin: '90%+', ai: 2 },
                { track: 'Events & Executive Ed', pct: '1–15%', margin: '60–80%', ai: 4 },
                { track: 'IP & Licensing', pct: '0–2%', margin: '80–95%', ai: 3 },
                { track: 'Real Estate & Facilities', pct: '1–5%', margin: '30–50%', ai: 2 },
                { track: 'Government Funding', pct: '0–80%', margin: '10–25%', ai: 2 },
                { track: 'Other Revenue', pct: '1–15%', margin: '40–70%', ai: 3 },
                { track: 'Placement Quality', pct: 'N/A (multiplier)', margin: 'N/A', ai: 5 },
                { track: 'Brand & Reputation', pct: 'N/A (multiplier)', margin: 'N/A', ai: 3 },
                { track: 'Alumni Network', pct: 'N/A (multiplier)', margin: 'N/A', ai: 3 },
                { track: 'Student Life', pct: 'N/A (multiplier)', margin: 'N/A', ai: 3 },
                { track: 'Labs & Research Infra', pct: 'N/A (enabler)', margin: 'N/A', ai: 5 },
                { track: 'Media & Content', pct: '0–5%', margin: '80–95%', ai: 4 },
                { track: 'Audience & Network', pct: 'N/A (enabler)', margin: 'N/A', ai: 3 },
                { track: 'Digital Platforms', pct: '0–5%', margin: '80–95%', ai: 5 },
              ].map((row, index) => (
                <tr key={index} style={{ borderBottom: `1px solid ${TOKENS.colors.border}` }}>
                  <td style={{ ...TOKENS.typography.small, padding: TOKENS.spacing.md, color: TOKENS.colors.foreground }}>
                    {row.track}
                  </td>
                  <td style={{ ...TOKENS.typography.small, padding: TOKENS.spacing.md, color: TOKENS.colors.mutedForeground }}>
                    {row.pct}
                  </td>
                  <td style={{ ...TOKENS.typography.small, padding: TOKENS.spacing.md, color: TOKENS.colors.mutedForeground }}>
                    {row.margin}
                  </td>
                  <td style={{ ...TOKENS.typography.small, padding: TOKENS.spacing.md }}>
                    <StarRating rating={row.ai} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Key Insight */}
      <div
        style={{
          padding: TOKENS.spacing.lg,
          backgroundColor: TOKENS.colors.accent,
          color: TOKENS.colors.onPrimary,
          borderRadius: TOKENS.radius.lg,
        }}
      >
        <h3 style={{ ...TOKENS.typography.h3, margin: '0 0 TOKENS.spacing.sm 0' }}>
          Key Insight
        </h3>
        <p style={{ ...TOKENS.typography.body, margin: 0, lineHeight: '1.7' }}>
          The highest AI-value tracks (Research, Placement, Digital Platforms, Media) are also the tracks where Purple Fabric creates the most measurable, immediate ROI. The highest-revenue tracks (Tuition, Donations) are the ones where AI creates strategic, compounding value through the π multiplier. Focus on the intersection: AI that improves placement outcomes → higher tuition premiums → more donations. That\'s the flywheel.
        </p>
      </div>
    </div>
  );
};

// ─── MAIN APP COMPONENT ──────────────────────────────────────────────────────

const UniversityRevenueMap = () => {
  const [level, setLevel] = useState(1); // 1 = Map, 2 = Deep Dive, 3 = Drill Down
  const [selectedCard, setSelectedCard] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleCardClick = useCallback((card) => {
    setIsAnimating(true);
    setSelectedCard(card);
    setTimeout(() => {
      setLevel(2);
      setIsAnimating(false);
    }, 150);
  }, []);

  const handleBack = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      if (level === 3) {
        setLevel(2);
      } else {
        setLevel(1);
        setSelectedCard(null);
      }
      setIsAnimating(false);
    }, 150);
  }, [level]);

  const handleDrillDown = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setLevel(3);
      setIsAnimating(false);
    }, 150);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleBack]);

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: TOKENS.colors.background,
        fontFamily: TOKENS.typography.fontFamily,
        color: TOKENS.colors.foreground,
      }}
    >
      {/* Transition overlay */}
      {isAnimating && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: TOKENS.colors.overlayBg,
            zIndex: 1000,
            opacity: 0.3,
            animation: `${TOKENS.animation.normal} ${TOKENS.animation.easing}`,
          }}
        />
      )}

      {/* Content */}
      <div
        style={{
          opacity: isAnimating ? 0 : 1,
          transform: isAnimating ? 'translateY(10px)' : 'translateY(0)',
          transition: `${TOKENS.animation.slow} ${TOKENS.animation.easing}`,
        }}
      >
        {level === 1 && (
          <Level1Map onCardClick={handleCardClick} />
        )}
        {level === 2 && selectedCard && (
          <Level2DeepDive
            card={selectedCard}
            onBack={handleBack}
            onDrillDown={handleDrillDown}
          />
        )}
        {level === 3 && selectedCard && (
          <Level3DrillDown
            card={selectedCard}
            onBack={handleBack}
          />
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: 'center',
          padding: `${TOKENS.spacing.xl} ${TOKENS.spacing.md}`,
          color: TOKENS.colors.mutedForeground,
          fontSize: TOKENS.typography.xs.fontSize,
        }}
      >
        University Revenue Map • Three Categories • Sixteen Tracks • One Formula
      </div>
    </div>
  );
};

export default UniversityRevenueMap;
