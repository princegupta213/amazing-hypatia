import { PRDTemplate, InterviewQuestion, LaunchStrategy } from '../types';

export interface FullTemplatePreset {
  prd: PRDTemplate;
  questions: InterviewQuestion[];
  baseStrategy: LaunchStrategy;
  alternateStrategy: LaunchStrategy;
  disagreements: {
    [key: string]: {
      pmChoice: string;
      reason: string;
      recommendedOption: string;
      confidenceScore: number;
      supportingEvidence: string[];
    };
  };
}

export const TEMPLATES: { [id: string]: FullTemplatePreset } = {
  'spotify-wrapped': {
    prd: {
      id: 'spotify-wrapped',
      name: 'Spotify Wrapped',
      tagline: 'Your year in music, visualized.',
      focus: 'Viral Consumer Launch',
      description: 'An annual interactive campaign summarizing users\' listening habits over the past year, designed to drive massive organic social sharing and user engagement.',
      content: `## Product Requirement Document: Spotify Wrapped (2026 Edition)
      
### 1. Product Overview
Spotify Wrapped is our flagship annual engagement campaign. It compiles personalized data (top tracks, genres, artists, and listening minutes) into a highly shareable, animated mobile-first experience.

### 2. Objectives & Goals
* **Engagement**: Drive monthly active users (MAU) to open the app and consume their wrapped story.
* **Social Reach**: Encourage organic sharing on Instagram, TikTok, Twitter/X, and WhatsApp.
* **Retention**: Remind users of the value they received from Spotify throughout the year.

### 3. Core Features
* **Interactive Story Deck**: Animated slides summarizing listening stats (e.g., "Your top artist", "Your audio aura", "Minutes listened").
* **Social Share Cards**: Exportable, beautifully designed graphics optimized for mobile stories.
* **Personalized Playlist**: A curated playlist of the user's top 100 songs, saved to their library.
* **Artist Thank You Messages**: Short video clips from the user's top artists, triggered upon view.

### 4. Technical & Compliance Requirements
* **Data Pipelines**: Synthesize 11 months of user listening histories (January to November) securely.
* **Scale**: Support peak load of 400M+ concurrent users on launch day.
* **GDPR/CCPA Compliance**: Allow users to opt-out of data tracking and delete personal summary statistics.`
    },
    questions: [
      {
        id: 'targetAudience',
        question: 'Who is the primary target for this launch?',
        options: [
          { label: 'Existing Active Users', value: 'existing', contextFeedback: 'Focusing on retaining and engaging the current active user base.' },
          { label: 'New/Inactive Users', value: 'new', contextFeedback: 'Leveraging virality to acquire new users and reactivate churned accounts.' }
        ]
      },
      {
        id: 'successGoal',
        question: 'What is the primary objective of this launch campaign?',
        options: [
          { label: 'Engagement & Retention', value: 'retention', contextFeedback: 'Driving user loyalty, sharing, and active listening hours.' },
          { label: 'Revenue & Premium Conversion', value: 'revenue', contextFeedback: 'Promoting upgrade offers to Free tier users and selling artist merchandise.' }
        ]
      },
      {
        id: 'launchType',
        question: 'What rollout strategy will you employ?',
        options: [
          { label: 'Global Release (100%)', value: 'global', contextFeedback: 'Simultaneous worldwide release for maximum social impact.' },
          { label: 'Phased Soft Launch (10%)', value: 'soft', contextFeedback: 'Iterative rollout to test backend load and stability.' }
        ]
      },
      {
        id: 'successMetric',
        question: 'What is the North Star metric for the launch?',
        options: [
          { label: 'Social Shares (Virality)', value: 'shares', contextFeedback: 'Total number of Wrapped cards shared across social platforms.' },
          { label: 'Premium Signups (Monetization)', value: 'signups', contextFeedback: 'Number of Free users upgraded to Premium during the campaign.' }
        ]
      }
    ],
    disagreements: {
      'revenue-shares': {
        pmChoice: 'North Star: Premium Signups (Monetization) & Success Goal: Revenue',
        reason: 'Spotify Wrapped is fundamentally a brand engagement and virality vehicle. Forcing monetization as the primary North Star risks polluting the share cards with promotional upgrades, reducing social sharing by up to 25%.',
        recommendedOption: 'North Star: Social Shares (Virality)',
        confidenceScore: 89,
        supportingEvidence: [
          'Historical analysis of 2024 Wrapped showed 92% of new signups were driven organically by friends sharing wrapped cards, not direct upgrades.',
          'Injecting ads or conversion blockades in the wrapped deck correlates with a 15% increase in user drop-off rate.'
        ]
      }
    },
    baseStrategy: {
      mission: {
        productGoal: 'Increase platform loyalty and drive organic viral marketing by presenting a highly personalized listening wrap.',
        launchObjective: 'Deliver personalized Wrapped stories to 400M+ active listeners, achieving a 60% share rate.',
        successCriteria: ['60%+ users sharing at least 1 card', 'Increase platform daily listening hours by 12%', 'No downtime on launch day'],
        launchStatus: 'Pre-launch Preparation',
        tradeoffs: {
          optionSelected: 'Global Release (100%)',
          advantages: ['Creates instant social buzz', 'Syncs marketing and influencer campaigns worldwide', 'Simplifies public relations messaging'],
          disadvantages: ['Massive backend infrastructure load', 'Cannot patch critical UI bugs in production easily', 'Support channels risk instant overload'],
          alternative: 'Rollout to 10% of users in Australia/NZ 2 days early to verify data rendering.'
        }
      },
      positioning: {
        valueProposition: 'Relive your year in sound through a beautiful, shareable personal history.',
        differentiators: [
          'High emotional relevance based on actual listening history',
          'Aesthetics customized to the user\'s "Audio Aura"',
          'Interactive artist video thank-yous'
        ],
        competitorComparison: [
          { competitor: 'Apple Music Replay', featureComparison: 'Static web dashboard updated weekly.', ourAdvantage: 'High-fidelity dynamic mobile slides, personal aura visualization, and social sharing optimization.' },
          { competitor: 'YouTube Music Recap', featureComparison: 'Seasonal recap photos and playlists.', ourAdvantage: 'Cohesive, globally anticipated event with high viral-loop integration.' }
        ],
        productNarrative: 'Spotify Wrapped isn\'t just a dashboard; it\'s a cultural moment. We translate cold data points into personal stories of love, heartbreak, work, and workouts.'
      },
      personas: [
        {
          name: 'The Music Fanatic',
          role: 'Active Spotify User (Gen Z / Millennial)',
          goals: ['Showcase their unique music taste to friends', 'Compare top genres with peers', 'Discover their exact minutes listened'],
          painPoints: ['Embarrassing "guilty pleasure" tracks skewing statistics', 'App crashes during high-traffic load'],
          buyingTriggers: ['Seeing others post Wrapped cards on Instagram stories', 'App notification on December 1st'],
          objections: ['Privacy concerns regarding listening history aggregation'],
          successDefinition: 'Successfully posting their top-artist card with pride and receiving reactions from friends.'
        },
        {
          name: 'The Passive Listener',
          role: 'Free/Ad-Supported User',
          goals: ['Quickly browse stats out of curiosity', 'Access the top-songs playlist'],
          painPoints: ['Frequent ad interruptions while viewing the Wrapped deck', 'Less personalized data if active listening hours were low'],
          buyingTriggers: ['Email newsletter containing a teaser summary'],
          objections: ['Don\'t want to download the app; prefer reading stats on the web'],
          successDefinition: 'Opening the app, checking the top artist in under 3 minutes, and adding the top-songs playlist.'
        }
      ],
      messaging: {
        landingPage: '# Your Year in Music is Here\nDiscover your top tracks, artists, and the unique music genres that defined your 2026. Only on Spotify Wrapped.',
        emailCampaign: 'Subject: Your 2026 Wrapped has arrived! 🎧\nHi {name},\nThe wait is over. Open the Spotify app to see your top songs, your Audio Aura, and a special thank you message from your top artist of the year.',
        linkedinPost: '🚀 Today, Spotify launches Wrapped 2026. Behind the scenes, our engineering and data teams have synthesized over 400 billion listening events to deliver personalized, compliance-secure summaries to 400M+ users globally in a single day. Read how we scaled our infrastructure: [Link]',
        twitterThread: 'It\'s finally December. That means your #SpotifyWrapped is officially ready! 🧵👇\n\n1/ Open the app now to find out who your top artist was. Did they send you a message?\n2/ Share your audio aura and tag your friends to compare. Who\'s got the highest minutes listened?\n3/ Listen to your personal Top 100 songs playlist, curated just for you.',
        pushNotification: 'Your 2026 Wrapped is ready! 🎁 Tap to see your top artists, tracks, and your audio aura.',
        salesPitch: 'Not applicable for B2C consumer engagement campaign.',
        customerFAQs: 'Q: Why is my top song incorrect?\nA: Wrapped computes data from Jan 1st to Nov 15th. Listening after this date isn\'t counted.\n\nQ: How can I share my cards?\nA: Tap the "Share" button at the bottom of any slide to export it to Instagram, TikTok, or download it to your device.',
        supportMacros: 'Macro 1: Customer complaining about data opt-out.\n"Thank you for contacting Spotify. Under GDPR/CCPA, you can opt-out of personalized marketing campaigns by going to Settings > Privacy in your app. Your Wrapped will then be disabled."'
      },
      checklist: [
        { id: 'eng-1', task: 'Finalize listening data aggregations and export database shards', department: 'Engineering', status: 'completed', description: 'Compile historical analytics records through November 15th.' },
        { id: 'eng-2', task: 'Load test the static assets delivery network (CDN) up to 500M hits/hr', department: 'Engineering', status: 'pending', description: 'Stress-test image generation servers and video delivery.' },
        { id: 'mkt-1', task: 'Coordinate global PR embargo with tech and lifestyle outlets', department: 'Marketing', status: 'completed', description: 'Prepare press kits and pre-brief top journalists.' },
        { id: 'mkt-2', task: 'Launch influencer seed campaigns with top-tier musicians', department: 'Marketing', status: 'pending', description: 'Coordinate artist video announcements on Instagram/TikTok.' },
        { id: 'cs-1', task: 'Pre-schedule support staff and brief on GDPR data issues', department: 'Customer Success', status: 'pending', description: 'Prepare team for questions about data deletion and incorrect stats.' },
        { id: 'leg-1', task: 'Validate COPPA and general data privacy guidelines for underage accounts', department: 'Legal', status: 'completed', description: 'Review data processing consent for minors.' },
        { id: 'prod-1', task: 'Conduct final QA check on iOS/Android native animation rendering', department: 'Product', status: 'pending', description: 'Verify smooth transitions on older phone models.' }
      ],
      kpis: [
        { id: 'kpi-1', name: 'Social Shares', value: '250,000,000', trend: [50, 100, 150, 200, 250], type: 'northstar', description: 'Total shared Wrapped stories across Instagram, TikTok, X, and Facebook.' },
        { id: 'kpi-2', name: 'Active Users', value: '380,000,000', trend: [100, 180, 260, 320, 380], type: 'primary', description: 'Monthly active users opening the Wrapped experience.' },
        { id: 'kpi-3', name: 'Retention Lift', value: '+4.2%', trend: [1, 2, 2.5, 3.5, 4.2], type: 'supporting', description: 'Increase in 30-day retention for users who view their Wrapped.' },
        { id: 'kpi-4', name: 'API Latency (p99)', value: '180ms', trend: [250, 210, 190, 185, 180], type: 'guardrail', description: 'Target API response time for fetching customized user data packages.' }
      ],
      risks: [
        { name: 'Server Failure Under High Concurrent Load', category: 'Infrastructure', impact: 'High', likelihood: 'Medium', mitigation: 'Provision 2.5x overhead auto-scaling server capacity and cache static assets aggressively.' },
        { name: 'Underage User Privacy Compliance Violation', category: 'Compliance', impact: 'High', likelihood: 'Low', mitigation: 'Filter out specific data metrics for accounts marked under 13 under COPPA regulations.' },
        { name: 'Social Media Backlash Over "Audio Aura" Accuracies', category: 'Messaging', impact: 'Low', likelihood: 'Medium', mitigation: 'Keep the tone playful and include a disclaimer that data matches listening algorithms.' }
      ],
      decisionMemory: [
        { id: 'd-1', decisionNumber: 1, title: 'Scope of Aggregated Data Period', changedFrom: 'Jan 1 - Dec 31', changedTo: 'Jan 1 - Nov 15', reason: 'Ensures data processing can be completed, sharded, and loaded onto static databases by December launch date.', impacts: ['Reduces database queries on live storage', 'Excludes late-year listening habits', 'Reduces customer support inquiries about latency'] },
        { id: 'd-2', decisionNumber: 2, title: 'Release Cadence', changedFrom: 'Phased rollout by region', changedTo: 'Global Release (100%)', reason: 'To build massive social media momentum, synchronization is preferred over safety.', impacts: ['Requires maximum server scalability pre-provisioning', 'Maximizes initial day virality and Twitter trends'] }
      ]
    },
    alternateStrategy: {
      mission: {
        productGoal: 'Utilize Wrapped social sharing as a referral campaign to convert non-users and reactivate lapsed listeners.',
        launchObjective: 'Reacquire 25M churned listeners and convert 5M free accounts to Premium tier via viral signups.',
        successCriteria: ['10M new app downloads', '5% upgrade rate from Free to Premium among Wrapped views', 'Zero sign-up flow friction'],
        launchStatus: 'Pre-launch Preparation (New User Acquisition Mode)',
        tradeoffs: {
          optionSelected: 'Phased Rollout by Region',
          advantages: ['Can monitor signup conversion rates', 'Reduces signup server bottlenecks', 'Optimizes upgrade offers in real-time'],
          disadvantages: ['Dilutes global social media trend impact', 'Early regions reveal new cards, spoiling surprise', 'Harder to coordinate influencer timing'],
          alternative: 'Pre-launch marketing teaser followed by rapid global rollout once checkout flows are verified.'
        }
      },
      positioning: {
        valueProposition: 'Join the world\'s music community and start tracing your own audio path today.',
        differentiators: [
          'First month free upgrade promotions embedded in referral links',
          'Web-based guest Wrapped view allowing non-users to see global/regional summaries'
        ],
        competitorComparison: [
          { competitor: 'Apple Music Replay', featureComparison: 'Restricted only to active paying members.', ourAdvantage: 'Allows anyone to explore community trends and offers free tiers to sign up immediately.' }
        ],
        productNarrative: 'Spotify Wrapped shows you what you missed out on. It is the ultimate invitation to join the audio conversation.'
      },
      personas: [
        {
          name: 'The Curiosity Seeker',
          role: 'Lapsed or Non-Spotify User',
          goals: ['Understand what friends are posting about', 'Listen to top trending tracks of the year', 'Join the cultural event'],
          painPoints: ['Forced to download app to view any music content', 'Hesitance to enter credit card info for trials'],
          buyingTriggers: ['Seeing continuous social media feeds mentioning Wrapped', 'Desire to listen to the "Songs of the Year" playlist'],
          objections: ['Already paying for another streaming service (Apple/Amazon)'],
          successDefinition: 'Creating a free Spotify account to listen to the Wrapped Top 100 playlist and considering the Premium trial.'
        }
      ],
      messaging: {
        landingPage: '# Don\'t Miss Your Sound\nEveryone else is sharing their Wrapped. Start listening today to get your personal 2027 stats, and get 3 months of Premium free.',
        emailCampaign: 'Subject: Curious about your year in music? 🎵\nHi {name},\nSee what the world listened to in 2026, check out the top global hits, and claim your special offer: 3 months of Spotify Premium free to start building your own music profile.',
        linkedinPost: '🚀 Today, Spotify launched Wrapped 2026. This year, we are broadening the campaign to focus on reactivation, introducing a web-guest experience that enables non-users to explore local cultural trends. This strategy turns virality into direct growth pipeline. Read about our growth engineering strategy: [Link]',
        twitterThread: 'Wondering what all the #SpotifyWrapped buzz is about? 🧵👇\n\n1/ Even if you didn\'t have Spotify this year, you can explore the Top Songs of 2026 in your country right now.\n2/ See the artists that trended near you.\n3/ Ready to track your own audio aura? Sign up today and get 3 months of Premium on us.',
        pushNotification: 'What did the world listen to? 🌍 Tap to explore the Top Hits of 2026 and get a special upgrade offer.',
        salesPitch: 'Growth campaign targeting conversion rates of free accounts through embedded referral widgets.',
        customerFAQs: 'Q: Can I see my Wrapped if I joined Spotify recently?\nA: You need at least 5 hours of listening time before November 15th to generate a personalized Wrapped. However, you can view global trends!',
        supportMacros: 'Macro 1: Promo code error.\n"Thank you for contacting Spotify. If you are having issues claiming your 3-months-free upgrade via a Wrapped referral link, please ensure you have not previously subscribed to Premium on this account."'
      },
      checklist: [
        { id: 'eng-1', task: 'Implement web-guest view portal for non-authenticated traffic', department: 'Engineering', status: 'completed', description: 'Enable users without Spotify login to view public trending assets.' },
        { id: 'eng-2', task: 'Optimize sign-up and payment gateway load testing for high volume conversions', department: 'Engineering', status: 'pending', description: 'Verify payment services can handle 200 requests/sec.' },
        { id: 'mkt-1', task: 'Coordinate referral campaign rewards and influencer codes', department: 'Marketing', status: 'pending', description: 'Set up payouts for users sharing successful signup referrals.' },
        { id: 'leg-1', task: 'Ensure marketing trial terms and conditions comply with FTC automatic renewal guidelines', department: 'Legal', status: 'completed', description: 'Verify transparent disclosures on trial conversions.' },
        { id: 'prod-1', task: 'Implement A/B test on onboarding payment walls for new users', department: 'Product', status: 'pending', description: 'Compare 1-month-free vs 3-months-free conversion lift.' }
      ],
      kpis: [
        { id: 'kpi-1', name: 'Premium Signups', value: '4,800,000', trend: [1, 2.2, 3.1, 4.0, 4.8], type: 'northstar', description: 'New premium subscriptions activated directly from Wrapped landing pages.' },
        { id: 'kpi-2', name: 'New App Downloads', value: '8,900,000', trend: [2, 4, 6, 7.5, 8.9], type: 'primary', description: 'Unique app downloads via organic referral links.' },
        { id: 'kpi-3', name: 'Adoption Rate', value: '18%', trend: [5, 10, 12, 15, 18], type: 'supporting', description: 'Percentage of new web-guest visitors who complete registration.' }
      ],
      risks: [
        { name: 'Payment Gateway Timeout under heavy traffic', category: 'Infrastructure', impact: 'High', likelihood: 'Medium', mitigation: 'Utilize multiple fallbacks and cache checkout UI components.' },
        { name: 'Negative feedback regarding automatic renewal transparency', category: 'Compliance', impact: 'Medium', likelihood: 'Medium', mitigation: 'Send clear, actionable email notifications 7 days before trial conversion.' }
      ],
      decisionMemory: [
        { id: 'd-1', decisionNumber: 1, title: 'Introduction of Web-Guest View', changedFrom: 'App-only walled garden', changedTo: 'Public Web Portal', reason: 'To reduce friction for non-users and capture organic social search traffic.', impacts: ['Increases server traffic from external sources', 'Requires web rendering assets compatibility', 'Increases signup conversion rates'] }
      ]
    }
  },
  'slack-canvas': {
    prd: {
      id: 'slack-canvas',
      name: 'Slack Canvas',
      tagline: 'A new way to write and collaborate inside Slack.',
      focus: 'Enterprise Productivity Launch',
      description: 'An interactive, rich-text document surface embedded directly within Slack channels, designed to centralize links, tasks, briefs, and notes without leaving the workspace.',
      content: `## Product Requirement Document: Slack Canvas
      
### 1. Product Overview
Slack Canvas is a co-editing surface that exists inside Slack workspaces. It allows teams to curate, organize, and share information directly in-context, replacing the need to jump out to external word processors (Google Docs, Notion) for quick notes and resource checklists.

### 2. Goals & Objectives
* **Productivity**: Reduce context switching by keeping resources next to conversations.
* **Workspace Stickiness**: Increase user engagement and daily active usage of Slack.
* **Collaboration**: Support real-time typing, comment threads, and app embedding.

### 3. Core Features
* **In-Thread Canvases**: Canvases attached to specific channels or direct messages.
* **Rich Embeds**: Cards for files, threads, videos, and external SaaS apps (Jira, Figma, GitHub).
* **Task Lists**: Inline checkbox items that can be assigned to team members.
* **Role Permissions**: Read, comment, edit controls managed using Slack channel membership.

### 4. Enterprise Compliance & Security
* **Data Retention**: Canvases must honor workspace-level compliance and retention rules.
* **HIPAA/SOC2 compliance**: Support data encryption at rest and in transit.
* **Administrative Audit Logs**: Log all document edits and permission changes for security auditing.`
    },
    questions: [
      {
        id: 'targetAudience',
        question: 'Who is the primary customer tier for Slack Canvas?',
        options: [
          { label: 'SMB (Self-Serve Teams)', value: 'smb', contextFeedback: 'Optimizing for simple onboarding, fast template adoption, and self-serve engagement.' },
          { label: 'Enterprise Grid (Large Corporations)', value: 'enterprise', contextFeedback: 'Focusing on security permissions, administrative audits, compliance, and custom workspace integrations.' }
        ]
      },
      {
        id: 'successGoal',
        question: 'What is the primary product goal for the launch?',
        options: [
          { label: 'Activation & Feature Adoption', value: 'activation', contextFeedback: 'Ensuring active Slack teams create and return to canvases weekly.' },
          { label: 'Expansion & Account Upsell', value: 'revenue', contextFeedback: 'Using Canvas as a premium tier feature to drive subscription upgrades.' }
        ]
      },
      {
        id: 'launchType',
        question: 'What launch rollout type will you use?',
        options: [
          { label: 'Phased Soft Launch (10% Workspaces)', value: 'soft', contextFeedback: 'Rolling out gradually to monitor collaborative synchronization servers.' },
          { label: 'Global General Availability (100%)', value: 'global', contextFeedback: 'Full public release to all active workspaces simultaneously.' }
        ]
      },
      {
        id: 'successMetric',
        question: 'Which metric determines launch success?',
        options: [
          { label: 'Weekly Active Canvases (WAC)', value: 'wac', contextFeedback: 'The percentage of workspaces with at least one active Canvas edit/view per week.' },
          { label: 'Contract Value Expansion (ARR)', value: 'arr', contextFeedback: 'Incremental annual recurring revenue gained from premium upgrades.' }
        ]
      }
    ],
    disagreements: {
      'enterprise-global': {
        pmChoice: 'Target Audience: Enterprise Grid & Launch Type: Global General Availability (100%)',
        reason: 'Large enterprise customers operate in highly regulated environments. A global 100% release without pre-release compliance reviews, admin toggle controls, and regional residency validations will trigger workspace-level blocks from IT administrators.',
        recommendedOption: 'Launch Type: Phased Soft Launch (10% Workspaces)',
        confidenceScore: 92,
        supportingEvidence: [
          'During the Slack Huddles launch, 43% of enterprise customers disabled the feature because admin configuration toggles were not provided 2 weeks in advance.',
          'Enterprise security teams require a minimum of 14 days to audit document encryption pathways before clearing employee adoption.'
        ]
      }
    },
    baseStrategy: {
      mission: {
        productGoal: 'Improve daily collaboration by embedding interactive canvases in channels, reducing app switching.',
        launchObjective: 'Drive self-serve activation across 1.2M small-to-medium business workspaces, targeting 30% feature adoption within 30 days.',
        successCriteria: ['30% active workspaces create 1+ canvases', '15% weekly returning canvas editors', 'Self-serve CS ticket rate below 2%'],
        launchStatus: 'Pre-launch Preparation',
        tradeoffs: {
          optionSelected: 'Phased Soft Launch (10% Workspaces)',
          advantages: ['Protects real-time editor servers from overload', 'Allows polishing templates based on early SMB feedback', 'Minimizes support ticket spikes'],
          disadvantages: ['Slower feedback collection', 'Competitors can react to public marketing features early', 'Marketing team has to manage multi-wave announcements'],
          alternative: 'Offer opt-in "Beta" program for workspace admins to speed up adoption voluntarily.'
        }
      },
      positioning: {
        valueProposition: 'The collaborative surface that lives where your conversations do.',
        differentiators: [
          'Zero app-hopping: access lists and notes right in your sidebar',
          'Rich embeds that automatically render interactive SaaS cards',
          'Tightly bound to Slack security and channel permissions'
        ],
        competitorComparison: [
          { competitor: 'Notion', featureComparison: 'Robust external document vault with complex database tables.', ourAdvantage: 'Direct context integration inside chat; no logins, tabs, or separate license purchases required.' },
          { competitor: 'Google Docs', featureComparison: 'Excellent full-scale word processing for long form documents.', ourAdvantage: 'Dynamic embeds, task assignments, and messaging shortcuts built inside chat workspace.' }
        ],
        productNarrative: 'Stop searching for that link in your chat history. Slack Canvas gives every channel a permanent, shared memory card.'
      },
      personas: [
        {
          name: 'The Agile Project Manager',
          role: 'Team Lead / SMB Admin',
          goals: ['Keep meeting action items organized and assigned', 'Avoid managing doc permissions for new hires', 'Centralize project bookmarks'],
          painPoints: ['Team members ignoring external Notion links', 'Constantly copying text from Slack threads to Google Docs'],
          buyingTriggers: ['Seeing a "Canvas" icon in the sidebar next to channel name', 'Starting a new project channel'],
          objections: ['Is it too basic to replace our current wiki?'],
          successDefinition: 'Setting up a weekly meeting template in under 5 minutes and seeing team members edit it live.'
        }
      ],
      messaging: {
        landingPage: '# Meet Slack Canvas\nA new space to curate, organize, and share information. Create checklists, embed documents, and collaborate in real-time, right inside Slack.',
        emailCampaign: 'Subject: Introducing Canvas: A fresh way to organize your team\'s work 📝\nHi {name},\nSay goodbye to scattered links. Slack Canvas adds a permanent, collaborative document tab to every channel. Put meeting notes, quick links, and team task lists in one accessible place.',
        linkedinPost: '🚀 We\'re launching Slack Canvas: a major evolution in keeping work in context. Instead of hopping between chats and word processors, teams can now co-edit documents directly in Slack. Learn how it accelerates sprint alignment: [Link]',
        twitterThread: 'Keep your team aligned without leaving the chat. Slack Canvas is here! 🧵👇\n\n1/ Every Slack channel now has a Canvas tab. It\'s a shared note surface for your team.\n2/ Add interactive checklists, embed files, and drag in messages. Anyone in the channel can edit.\n3/ Need structured data? Embed live dashboards from Jira, Figma, or GitHub.\n4/ Update your Slack client today to get started!',
        pushNotification: 'Meet Slack Canvas 📝 Draft notes, assign tasks, and centralize resources right inside your channels.',
        salesPitch: 'Focus on productivity lift, reduction in context switching, and accelerated onboarding of new employees.',
        customerFAQs: 'Q: How do I create a Canvas?\nA: Click the document icon in the upper-right corner of any channel or direct message thread.\n\nQ: Who can view my Canvas?\nA: Permissions align with the channel. If it\'s a public channel, anyone in the workspace can view it. If private, only members.',
        supportMacros: 'Macro 1: How to disable Canvases.\n"Currently, Canvases are enabled by default for all workspaces. Workspace owners on paid plans can restrict canvas creation settings under Administration > Workspace Settings in the desktop portal."'
      },
      checklist: [
        { id: 'eng-1', task: 'Scale up WebSocket servers to handle concurrent editor sessions', department: 'Engineering', status: 'completed', description: 'Validate server infrastructure for real-time document synching.' },
        { id: 'eng-2', task: 'Verify formatting and conversion pipelines for importing Markdown', department: 'Engineering', status: 'pending', description: 'Test copy-pasting structured content from Notion and Google Docs.' },
        { id: 'mkt-1', task: 'Deploy self-serve onboarding templates (Sprint Plan, Meeting Notes)', department: 'Marketing', status: 'completed', description: 'Create pre-made templates for quick team adoption.' },
        { id: 'cs-1', task: 'Write support documentation for custom integrations (Jira, Figma)', department: 'Customer Success', status: 'completed', description: 'Document embedding instructions for popular tools.' },
        { id: 'leg-1', task: 'Validate GDPR data portability and export mechanisms for Canvases', department: 'Legal', status: 'completed', description: 'Ensure canvas data is included in workspace exports.' },
        { id: 'ops-1', task: 'Set up feedback collection forums in customer Slack community channels', department: 'Operations', status: 'pending', description: 'Enable direct feedback loops from power users.' }
      ],
      kpis: [
        { id: 'kpi-1', name: 'Weekly Active Canvases', value: '38%', trend: [10, 22, 29, 34, 38], type: 'northstar', description: 'Percentage of active workspaces that edit or view a canvas weekly.' },
        { id: 'kpi-2', name: 'Canvas Adoption Rate', value: '450,000', trend: [50000, 150000, 280000, 390000, 450000], type: 'primary', description: 'Total workspaces that have created at least one Canvas document.' },
        { id: 'kpi-3', name: 'Retention Impact', value: '+1.8d/wk', trend: [0.2, 0.6, 1.1, 1.5, 1.8], type: 'supporting', description: 'Increase in weekly active days for workspaces utilizing Canvases.' },
        { id: 'kpi-4', name: 'Sync Conflict Rate', value: '0.04%', trend: [0.15, 0.08, 0.06, 0.05, 0.04], type: 'guardrail', description: 'Percentage of keystrokes resulting in a synchronization conflict or revision merge error.' }
      ],
      risks: [
        { name: 'Concurrent Edit Synchronization Latency', category: 'Infrastructure', impact: 'Medium', likelihood: 'Medium', mitigation: 'Implement OT (Operational Transformation) servers with geographical caching.' },
        { name: 'Workspace Admin Opt-Out Backlash', category: 'Support', impact: 'Medium', likelihood: 'Medium', mitigation: 'Provide administrative toggles to disable creation in settings.' }
      ],
      decisionMemory: [
        { id: 'd-1', decisionNumber: 1, title: 'Scope of Initial Templates', changedFrom: 'Custom template creator API', changedTo: '10 Pre-set system templates', reason: 'Speeds up launch by 3 months while catering to 80% of common SMB use cases (agendas, project hubs).', impacts: ['Saves design overhead', 'Decreases support complexity', 'Speeds up user adoption time'] }
      ]
    },
    alternateStrategy: {
      mission: {
        productGoal: 'Establish Slack Canvas as a secure, audited enterprise documentation environment that complies with administrative guardrails.',
        launchObjective: 'Secure enterprise clearance across 85% of Slack Enterprise Grid companies (representing 4,000 corporate clients) within 60 days.',
        successCriteria: ['Less than 5% admin disablement rate', 'SOC2/HIPAA certification readiness at launch', 'Enterprise customer success training complete'],
        launchStatus: 'Pre-launch Preparation (Enterprise Security Focus)',
        tradeoffs: {
          optionSelected: 'Phased Soft Launch (10% Workspaces)',
          advantages: ['Allows enterprise IT departments to perform security reviews', 'Verifies administrative audit log delivery pipelines', 'Enables custom customer success onboarding'],
          disadvantages: ['Requires managing separate release tracks', 'Delays public market PR splash', 'Higher sales team overhead'],
          alternative: 'Launch with admin controls defaulted to "Disabled" and let IT teams whitelist the feature.'
        }
      },
      positioning: {
        valueProposition: 'Secure, compliant workspace curation that meets administrative requirements.',
        differentiators: [
          'Full administrative governance: disable copy/paste or external sharing',
          'Data retention policies that mirror channel archive actions automatically',
          'HIPAA, SOC2, and FedRAMP compliance out of the box'
        ],
        competitorComparison: [
          { competitor: 'Notion', featureComparison: 'Requires external workspaces that complicate user provisioning and security policies.', ourAdvantage: 'Inherent alignment with Slack enterprise grid authentication, SSO, and compliance keys.' }
        ],
        productNarrative: 'Enterprise collaboration requires enterprise trust. Slack Canvas provides a secure surface that respects your data protection guidelines.'
      },
      personas: [
        {
          name: 'The IT Security Administrator',
          role: 'Director of Compliance / Enterprise IT',
          goals: ['Prevent data leakage from chat to external word editors', 'Ensure all collaboration complies with regulatory audit rules', 'Manage access controls easily'],
          painPoints: ['Employees copying corporate IP to unsanctioned Google accounts', 'Lack of search capabilities in third-party text files'],
          buyingTriggers: ['Receiving early access security brief and admin console toggles', 'Security auditing requirements'],
          objections: ['Does Canvas encrypt data with Customer Managed Keys (EKM)?'],
          successDefinition: 'Approving the rollout of Slack Canvas because it complies with corporate retention policies and does not require new user accounts.'
        }
      ],
      messaging: {
        landingPage: '# Secure Curation for Enterprise Grid\nSlack Canvas centralizes team resources while respecting compliance guidelines. Manage data policies, trace edits, and protect company intellectual property.',
        emailCampaign: 'Subject: Preparing your Slack workspace for Canvas: Admin Guide 🔐\nHi {name},\nWe are introducing Slack Canvas, a new co-editing capability. As a workspace administrator, this guide outlines the security settings, key management options (EKM), and administrative policies available to you before rollout.',
        linkedinPost: '🔒 Today, we announce enterprise compliance extensions for Slack Canvas. Large organizations can now collaborate inside their workspace knowing that every document respects SOC2, HIPAA, and custom data retention guardrails. Read our security Whitepaper: [Link]',
        twitterThread: 'Announcing Enterprise Grid security features for Slack Canvas! 🧵👇\n\n1/ Slack Canvas is built on enterprise-grade security, complying with SOC2, GDPR, and FedRAMP.\n2/ Workspace admins can configure policies to restrict exporting, sharing outside the company, or copying text.\n3/ Canvas seamlessly integrates with Enterprise Key Management (EKM) to ensure client-owned data encryption.\n4/ Read the compliance details on our security portal.',
        pushNotification: 'Admin Action: Preview security configuration settings and access controls for Slack Canvas.',
        salesPitch: 'Highlight compliance validation, administrative control toggles, data isolation, and Enterprise Key Management (EKM).',
        customerFAQs: 'Q: Does Slack Canvas support Data Loss Prevention (DLP)?\nA: Yes. Content in Canvases is indexed and scanned by registered DLP integrations in the same manner as messages.\n\nQ: Can we restrict who can create Canvases?\nA: Yes, admins can limit canvas creation to specific user roles or channels via the Admin dashboard.',
        supportMacros: 'Macro 1: Enterprise Key Management query.\n"Thank you for contacting Slack. Canvases are fully encrypted using Slack Enterprise Key Management (EKM). Your existing encryption keys automatically protect all canvases in your workspace."'
      },
      checklist: [
        { id: 'eng-1', task: 'Integrate Canvas audit logs with the Slack Discovery API', department: 'Engineering', status: 'completed', description: 'Enable compliance tools to ingest Canvas edit and deletion events.' },
        { id: 'eng-2', task: 'Deploy Enterprise Key Management (EKM) support for Canvas databases', department: 'Engineering', status: 'pending', description: 'Validate client key encryption cycles for Canvas documents.' },
        { id: 'cs-1', task: 'Prepare enterprise customer success kits and conduct executive briefings', department: 'Customer Success', status: 'completed', description: 'Train key accounts on admin controls and benefits.' },
        { id: 'leg-1', task: 'Conduct formal SOC2 Type II and HIPAA compliance audit validations', department: 'Legal', status: 'completed', description: 'Secure compliance auditor clearance certificates.' },
        { id: 'leg-2', task: 'Update customer terms of service to reflect canvas storage schemas', department: 'Legal', status: 'completed', description: 'Draft storage policies and clear through review.' },
        { id: 'ops-1', task: 'Deploy global administrative toggle switches in the Enterprise Console', department: 'Operations', status: 'pending', description: 'Ensure options to disable Canvas are functional.' }
      ],
      kpis: [
        { id: 'kpi-1', name: 'Retention Compliance', value: '100%', trend: [100, 100, 100, 100, 100], type: 'northstar', description: 'Percentage of active Canvases successfully scanned and aligned with corporate retention policies.' },
        { id: 'kpi-2', name: 'Enterprise Adoption', value: '82%', trend: [20, 45, 62, 75, 82], type: 'primary', description: 'Percentage of Enterprise Grid customers who have enabled Canvas.' },
        { id: 'kpi-3', name: 'Admin Disablement Rate', value: '2.4%', trend: [8.5, 5.2, 4.1, 3.0, 2.4], type: 'guardrail', description: 'Percentage of corporate workspace administrators who have turned off Canvas creation.' }
      ],
      risks: [
        { name: 'Compliance Review Blockages from Top Clients', category: 'Compliance', impact: 'High', likelihood: 'Medium', mitigation: 'Provide 30 days notice, security whitepapers, and administrative toggles prior to automatic enablement.' },
        { name: 'EKM Key Revocation Handlers Failure', category: 'Infrastructure', impact: 'High', likelihood: 'Low', mitigation: 'Implement rapid cache clearing processes when encryption keys are revoked.' }
      ],
      decisionMemory: [
        { id: 'd-1', decisionNumber: 1, title: 'SSO and Access Control Integration', changedFrom: 'Independent permissions engine', changedTo: 'Inherit Slack Channel Membership', reason: 'Eliminates security loop-holes and ensures enterprise administrators can control access using existing SSO configurations.', impacts: ['Improves compliance audit clarity', 'Simplifies user experience', 'Reduces engineering complexity'] }
      ]
    }
  },
  'chatgpt-search': {
    prd: {
      id: 'chatgpt-search',
      name: 'ChatGPT Search',
      tagline: 'Search the web with conversational answers.',
      focus: 'Consumer AI Launch',
      description: 'An AI-powered search interface that aggregates live web data to answer questions directly, complete with clear inline citations and media embeds.',
      content: `## Product Requirement Document: ChatGPT Search (2026)
      
### 1. Product Overview
ChatGPT Search combines conversational AI with real-time web crawlers. It allows users to ask questions in plain language and receive consolidated, updated answers with cited references, bypassing the traditional list-of-blue-links page layout.

### 2. Goals & Objectives
* **User Search Experience**: Provide fast, direct answers to factual queries.
* **Citation Trust**: Maintain healthy publisher relations by citing sources clearly and driving referral clicks.
* **Engagement**: Boost daily active queries per user.

### 3. Core Features
* **Real-time Web Integration**: Live indexing of weather, news, stocks, sports, and maps.
* **Dynamic Citations**: In-text hoverable links citing publishers.
* **Side-Panel Sources**: Sidebar displaying all references used to write the answer.
* **Follow-up Dialog**: Maintain context to drill down into search results.

### 4. Safety & Content Policies
* **Halucination Filters**: Cross-check statements across multiple web sources.
* **Elections & Safety Safeguards**: Restrict real-time opinions on sensitive subjects, routing queries to trusted government authorities.
* **Publisher Opt-Out**: Honor robots.txt and custom crawler blocks, omitting opt-out sites from generation.`
    },
    questions: [
      {
        id: 'targetAudience',
        question: 'Who is the primary audience for ChatGPT Search?',
        options: [
          { label: 'Existing Active Users', value: 'existing', contextFeedback: 'Focusing on retaining power users and replacing traditional search routines.' },
          { label: 'New/Public Users', value: 'new', contextFeedback: 'Launching a public-facing domain to capture traditional search market share.' }
        ]
      },
      {
        id: 'successGoal',
        question: 'What is the primary goal of the launch?',
        options: [
          { label: 'Engagement & Trust', value: 'trust', contextFeedback: 'Optimizing for accurate citations, factual alignment, and user retention.' },
          { label: 'Market Share Acquisition', value: 'growth', contextFeedback: 'Driving massive user adoption and search query volume.' }
        ]
      },
      {
        id: 'launchType',
        question: 'What launch rollout strategy will you use?',
        options: [
          { label: 'Invite-Only Beta', value: 'invite', contextFeedback: 'Exposing to a small group of journalists and power users to gauge safety and accuracy.' },
          { label: 'Global General Release', value: 'global', contextFeedback: 'Opening search to all users worldwide on launch day.' }
        ]
      },
      {
        id: 'successMetric',
        question: 'What is the North Star metric?',
        options: [
          { label: 'Click-Through Rate to Citations (CTR)', value: 'ctr', contextFeedback: 'Measuring the percentage of search answers resulting in a click to publisher websites.' },
          { label: 'Daily Search Queries', value: 'queries', contextFeedback: 'Total volume of searches handled per day.' }
        ]
      }
    ],
    disagreements: {
      'growth-invite': {
        pmChoice: 'Target Audience: New/Public Users & Launch Type: Invite-Only Beta',
        reason: 'To acquire market share from traditional search engines, you need immediate, public search accessibility. An invite-only beta restricts viral spread and pushes public users back to competitors.',
        recommendedOption: 'Launch Type: Global General Release',
        confidenceScore: 87,
        supportingEvidence: [
          'Historical analysis of consumer search alternatives shows invite gates result in a 70% decrease in user acquisition momentum within 3 weeks.',
          'Users are highly habituated to Google/Bing; any sign-up friction or waitlists during high-interest cycles will lead to abandonment.'
        ]
      }
    },
    baseStrategy: {
      mission: {
        productGoal: 'Deliver factual, conversational answers to search queries with high citation trust.',
        launchObjective: 'Roll out ChatGPT Search to 10M existing power users, establishing a 40% CTR to citations while maintaining 95% accuracy scores.',
        successCriteria: ['40%+ click-through rate to cited articles', '99.9% uptime under high crawler loads', 'Factual accuracy rating of 95%+ in reviews'],
        launchStatus: 'Pre-launch Preparation',
        tradeoffs: {
          optionSelected: 'Invite-Only Beta',
          advantages: ['Protects brand safety on controversial/political queries', 'Allows scaling web crawlers gradually', 'Generates exclusive product hype'],
          disadvantages: ['Limits query volume for machine learning optimization', 'Slower consumer market share acquisition', 'Frustrates waitlisted users'],
          alternative: 'Launch publicly but restrict search categories to non-political topics.'
        }
      },
      positioning: {
        valueProposition: 'Answers, not blue links. Clean, conversational explanations backed by real-time web citations.',
        differentiators: [
          'No advertising spam or SEO-optimized filler results',
          'Interactive follow-up chat that refines searches dynamically',
          'Transparent, click-to-open citation cards'
        ],
        competitorComparison: [
          { competitor: 'Google Search', featureComparison: 'An ad-heavy list of web links requiring manual extraction.', ourAdvantage: 'Direct, clear summaries with immediate citations and follow-up capability.' },
          { competitor: 'Perplexity AI', featureComparison: 'Factual search summaries.', ourAdvantage: 'Better semantic search comprehension, direct integrations, and faster response times.' }
        ],
        productNarrative: 'The web contains the answers, but traditional search engines make you do the reading. We synthesize the web for you, giving you back your time.'
      },
      personas: [
        {
          name: 'The Information Worker',
          role: 'Researcher / Writer / Professional',
          goals: ['Quickly find factual answers and verify data sources', 'Summarize industry trends', 'Draft copy based on live market info'],
          painPoints: ['SEO spam pages cluttering Google results', 'ChatGPT hallucinating names and dates'],
          buyingTriggers: ['Frustration with search ad volume', 'Need to citation-check an AI output'],
          objections: ['Is the web information fresh? Is it biased?'],
          successDefinition: 'Retrieving a factual answer, checking the citation sidebar, and clicking through to the source article in under 1 minute.'
        }
      ],
      messaging: {
        landingPage: '# Search, Conversationalized.\nAsk ChatGPT anything and get quick, up-to-date answers with clear inline references. Skip the links, get the facts.',
        emailCampaign: 'Subject: Search is now live in ChatGPT 🌐\nHi {name},\nWe are excited to introduce Search. You can now get real-time info—news, stock quotes, weather, and sports—paired with direct citation links to the original sources.',
        linkedinPost: '🚀 We\'re launching ChatGPT Search. We believe search should be a conversation, not a catalog of ads. By combining conversational logic with real-time web synthesis and clear publisher citations, we\'re redesigning how we learn online. Read our licensing commitments: [Link]',
        twitterThread: 'Search just changed. ChatGPT Search is here! 🌐👇\n\n1/ Ask questions naturally and get real-time answers. No more scrolling through ad links.\n2/ Every answer has inline citations. Tap them to open the publisher\'s article.\n3/ Try it for local news, shopping, weather, and sports.\n4/ Rolling out to all Plus and Team users today!',
        pushNotification: 'Search is now live in ChatGPT! 🌐 Tap to ask real-time questions and see the facts.',
        salesPitch: 'Focus on time saved, elimination of SEO noise, and high research productivity improvements.',
        customerFAQs: 'Q: How fresh is the search data?\nA: ChatGPT Search fetches live data from the web. The citations reflect the latest publication dates.\n\nQ: How can I view the sources?\nA: Click the "Sources" icon below any response to open the references sidebar.',
        supportMacros: 'Macro 1: Report hallucination.\n"Thank you for reporting. If you encounter incorrect facts in ChatGPT Search, please click the thumbs-down feedback icon on the response so our team can adjust the indexing weights."'
      },
      checklist: [
        { id: 'eng-1', task: 'Pre-warm real-time web crawler indices and caches', department: 'Engineering', status: 'completed', description: 'Prepare scraper pipelines for top query categories.' },
        { id: 'eng-2', task: 'Implement safety filters for political and high-stakes queries', department: 'Engineering', status: 'pending', description: 'Redirect election queries to verified authorities.' },
        { id: 'mkt-1', task: 'Deploy search tutorial tooltips inside the chat interface', department: 'Marketing', status: 'completed', description: 'Onboard users to try clicking on citations.' },
        { id: 'cs-1', task: 'Set up content feedback triage dashboard for hallucination reports', department: 'Customer Success', status: 'pending', description: 'Monitor accuracy metrics and report bugs.' },
        { id: 'leg-1', task: 'Finalize licensing agreements with top media publishers', department: 'Legal', status: 'completed', description: 'Draft mutual content agreements with newspaper syndicates.' }
      ],
      kpis: [
        { id: 'kpi-1', name: 'Citation CTR', value: '42.5%', trend: [10, 25, 33, 38, 42.5], type: 'northstar', description: 'Percentage of search queries where a user clicks at least one citation link.' },
        { id: 'kpi-2', name: 'Queries per Active User', value: '8.4/day', trend: [2.1, 4.5, 6.2, 7.5, 8.4], type: 'primary', description: 'Average daily search query volume per active search participant.' },
        { id: 'kpi-3', name: 'Accuracy Rate', value: '96.2%', trend: [90, 92, 94, 95.5, 96.2], type: 'supporting', description: 'Percentage of factual answers verified correct by internal audit pools.' }
      ],
      risks: [
        { name: 'Publisher Copyright Lawsuits over scrapings', category: 'Compliance', impact: 'High', likelihood: 'Medium', mitigation: 'Honor robots.txt files immediately and pay licensing fees to top traffic domains.' },
        { name: 'Model Hallucinations on Factual Queries', category: 'Support', impact: 'High', likelihood: 'Medium', mitigation: 'Cross-reference statements against at least three independent web sources before generating.' }
      ],
      decisionMemory: [
        { id: 'd-1', decisionNumber: 1, title: 'Direct Answer vs Link Lists', changedFrom: 'Search engine link grid', changedTo: 'Conversational answer + sidebar sources', reason: 'Focuses on the AI employee value proposition: doing the reading for the user instead of providing a homework list.', impacts: ['Maximizes user time saved', 'Requires licensing arrangements to secure publisher goodwill'] }
      ]
    },
    alternateStrategy: {
      mission: {
        productGoal: 'Drive rapid growth and market share capture by distributing search publicly.',
        launchObjective: 'Launch ChatGPT Search publicly to capture 10% of traditional daily search query volume in targeted regions within 30 days.',
        successCriteria: ['100M+ daily queries', 'User query acquisition growth rate of 15% WoW', 'Stable server latency below 350ms'],
        launchStatus: 'Pre-launch Preparation (Public Growth Focus)',
        tradeoffs: {
          optionSelected: 'Global General Release',
          advantages: ['Maximizes public word-of-mouth growth', 'Collects vast dataset to train model alignment', 'Strong competitive play against traditional search engines'],
          disadvantages: ['Exposes safety vulnerabilities to public immediately', 'Enormous server scale-up costs', 'High support queue spikes'],
          alternative: 'Offer quick-join whitelists to manage peak registration hours.'
        }
      },
      positioning: {
        valueProposition: 'The public search engine that thinks. A faster, ad-free alternative to traditional search pages.',
        differentiators: [
          'Publicly accessible without sign-up constraints',
          'Instant answers with browser extension integrations'
        ],
        competitorComparison: [
          { competitor: 'Google Search', featureComparison: 'The standard choice, loaded with sponsored ads and SEO junk.', ourAdvantage: 'Ad-free, AI-curated conversational digests.' }
        ],
        productNarrative: 'Why search when you can get the answer? ChatGPT Search is the modern upgrade for public search queries.'
      },
      personas: [
        {
          name: 'The Average Web Surfer',
          role: 'Daily Internet User',
          goals: ['Get quick answers on weather, recipes, sports, and trivia', 'Avoid clicking through slow ad-heavy web pages'],
          painPoints: ['Slow mobile loading times on traditional search pages', 'Annoying cookie banners and popups'],
          buyingTriggers: ['Hearing about ChatGPT Search replacing Google in news', 'Trying it once for a quick recipe and saving time'],
          objections: ['Is it free? Do I need an account?'],
          successDefinition: 'Typing a search query and getting a direct recipe card in 2 seconds without entering a login.'
        }
      ],
      messaging: {
        landingPage: '# Search, Re-imagined.\nThe speed of search meets the intelligence of ChatGPT. Search the web, get direct answers, and explore sources instantly. Free for everyone.',
        emailCampaign: 'Subject: Introducing ChatGPT Search: Free and open to all 🌐\nHi {name},\nWe believe finding information should be fast and simple. Starting today, ChatGPT Search is free and available to everyone. Search the web, get direct summaries, and track citations easily.',
        linkedinPost: '🚀 ChatGPT Search is now open to the public. By offering an ad-free, conversational interface with citation paths, we are making information access faster and fairer. Join the search revolution: [Link]',
        twitterThread: 'Search is now open to everyone. Try #ChatGPTsearch today! 🌐👇\n\n1/ No login required to start. Go to our page and type your question.\n2/ Fast weather, stock prices, recipes, and news with direct source cards.\n3/ No ad clutter. Just the answers you need in clean formatting.\n4/ Share your search results with friends instantly.',
        pushNotification: 'Search the web for free with ChatGPT. Tap to try the new conversational search.',
        salesPitch: 'Consumer product growth campaign targeting rapid query volume expansion.',
        customerFAQs: 'Q: Do I need to pay to use ChatGPT Search?\nA: No. Search is free to all public visitors, though Plus users enjoy higher rate limits and advanced model options.',
        supportMacros: 'Macro 1: Rate limit query.\n"Thank you for contacting ChatGPT. Free search has rate limits during peak hours. You can upgrade to Plus to unlock unlimited high-speed queries."'
      },
      checklist: [
        { id: 'eng-1', task: 'Deploy high-performance load-balancers for public traffic routes', department: 'Engineering', status: 'completed', description: 'Validate route switching under simulated traffic spike of 1M queries/min.' },
        { id: 'eng-2', task: 'Set up CDN query cache grids for weather and stock queries', department: 'Engineering', status: 'pending', description: 'Ensure static answers do not hit core scrapers repeatedly.' },
        { id: 'mkt-1', task: 'Launch SEO acquisition campaign targeting traditional browser extensions', department: 'Marketing', status: 'pending', description: 'Distribute a Chrome extension to set ChatGPT as the default search engine.' },
        { id: 'leg-1', task: 'Establish DMCA safe-harbor compliance registries for search crawling', department: 'Legal', status: 'completed', description: 'Register legal agent listings to handle copyright notifications.' }
      ],
      kpis: [
        { id: 'kpi-1', name: 'Daily Search Queries', value: '112,000,000', trend: [10, 35, 68, 92, 112], type: 'northstar', description: 'Total conversational queries executed by public search users per day.' },
        { id: 'kpi-2', name: 'New Downloads', value: '14,200,000', trend: [1, 3.8, 7.2, 11.0, 14.2], type: 'primary', description: 'Daily search browser extension installations.' },
        { id: 'kpi-3', name: 'Bounce Rate', value: '12%', trend: [25, 18, 15, 13, 12], type: 'guardrail', description: 'Percentage of landing page visitors who bounce without typing a query.' }
      ],
      risks: [
        { name: 'Server Outages under public viral surges', category: 'Infrastructure', impact: 'High', likelihood: 'High', mitigation: 'Provision emergency query caching and limit max search depth during peak usage hours.' },
        { name: 'Public misinformation spreading on trending news', category: 'Compliance', impact: 'High', likelihood: 'Medium', mitigation: 'Cross-check current event queries with AP/Reuters verified feeds.' }
      ],
      decisionMemory: [
        { id: 'd-1', decisionNumber: 1, title: 'Open Public Access Mode', changedFrom: 'Sign-in Required', changedTo: 'No-Account Public Access', reason: 'To eliminate adoption bottlenecks and compete directly with incumbent search engines.', impacts: ['Increases crawler volume demands', 'Increases security firewall exposure', 'Accelerates adoption rates'] }
      ]
    }
  }
};
