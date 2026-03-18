export interface Campaign {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'draft' | 'error';
  date: string;
  sent: number;
  accepted: number;
  replied: number;
  report: boolean;
}

export interface Post {
  id: string;
  text: string;
  status: 'active' | 'scheduled' | 'draft';
  views: number;
  likes: number;
}

export interface Group {
  id: string;
  name: string;
  emoji: string;
  posts: number;
}

export type EngagementTag = 'hot' | 'positiveYet' | 'positiveWrong' | 'cold' | 'neutral' | 'untagged';

export interface EngagementMessage {
  id: string;
  type: 'message' | 'comment' | 'followup';
  from: { name: string; title: string; company: string; avatar: string; linkedin: string; email: string; website: string };
  snippet: string;
  time: string;
  unread: boolean;
  tag: EngagementTag;
  aiSentiment: string;
  followUpDate: string | null;
  followUp: boolean;
  campaign: string;
  postSnippet: string | null;
  thread: { direction: 'in' | 'out'; text: string; time: string }[];
}

export const campaigns: Campaign[] = [
  { id: '1', name: 'Wave (2)', status: 'active',  date: '46,323', sent: 46323, accepted: 38, replied: 21, report: true },
  { id: '2', name: 'Wave (1)', status: 'paused',  date: '86,014', sent: 86014, accepted: 21, replied: 14, report: true },
  { id: '3', name: 'Durrell',  status: 'active',  date: '40,323', sent: 40323, accepted: 19, replied: 11, report: true },
  { id: '4', name: 'Autumn',   status: 'draft',   date: '—',      sent: 0,     accepted: 0,  replied: 0,  report: false },
];

export const posts: Post[] = [
  { id: '1', text: "Until you get this right, your business can't reach maximum ROI.", status: 'active',    views: 12000, likes: 125 },
  { id: '2', text: "Most SEO agencies can't take on more clients without hiring.",     status: 'scheduled', views: 8400,  likes: 89  },
  { id: '3', text: 'The one thing every LinkedIn founder gets wrong in year one.',      status: 'draft',     views: 0,     likes: 0   },
  { id: '4', text: 'Why your outreach strategy is leaving money on the table.',         status: 'active',    views: 5200,  likes: 67  },
  { id: '5', text: 'Stop treating LinkedIn like a resume. Start treating it like a stage.', status: 'scheduled', views: 3100, likes: 42 },
  { id: '6', text: 'Three metrics that actually matter for B2B lead generation.',       status: 'draft',     views: 0,     likes: 0   },
];

export const groups: Group[] = [
  { id: '1', name: 'SEO',               emoji: '🔍', posts: 134  },
  { id: '2', name: 'Digital Marketing',  emoji: '📱', posts: 924  },
  { id: '3', name: 'Lead Gen',           emoji: '🎯', posts: 12   },
  { id: '4', name: "CEO's",             emoji: '👔', posts: 193  },
];

export const stats = {
  followers:    875,
  impressions:  19001,
  reactions:    234,
  profileViews: 25,
  comments:     16,
  creditsEarned: 682,
};

export const sparklineData = [
  [10, 14, 12, 18, 15, 20, 19],
  [800, 950, 1100, 1050, 1200, 1300, 1250],
  [20, 18, 25, 22, 28, 30, 27],
  [3, 5, 4, 6, 5, 7, 6],
];

export const communityPosts = [
  { id: '1', title: 'How I grew my agency from 0 to 50 clients', description: 'A step-by-step breakdown of the strategies that actually worked for scaling our SEO agency...', views: 2340, likes: 89, liked: true },
  { id: '2', title: 'The LinkedIn algorithm change nobody is talking about', description: 'LinkedIn quietly rolled out a change that affects how your posts are distributed. Here is what you need to know...', views: 5621, likes: 234, liked: false },
  { id: '3', title: 'Cold outreach templates that get 40% reply rates', description: 'After testing 500+ variations, these are the templates that consistently outperform everything else...', views: 8904, likes: 456, liked: true },
  { id: '4', title: 'Why most B2B companies fail at content marketing', description: 'The fundamental mistake that 90% of B2B companies make when creating content for lead generation...', views: 1230, likes: 67, liked: false },
];

export const referrals = [
  { id: '1', name: 'James Wilson',    dateJoined: '2024-01-15', status: 'active',  earnings: 350 },
  { id: '2', name: 'Sarah Chen',      dateJoined: '2024-02-03', status: 'active',  earnings: 350 },
  { id: '3', name: 'Mike Johnson',    dateJoined: '2024-02-28', status: 'paused',  earnings: 175 },
  { id: '4', name: 'Emily Rodriguez', dateJoined: '2024-03-10', status: 'active',  earnings: 350 },
];

export const onboardingSteps = [
  { step: 1, question: 'Is this what you sell?', prefill: 'SEO & Digital Marketing Services' },
  { step: 2, question: 'Is this who you want to sell to?', prefill: 'Marketing Directors at mid-size companies' },
  { step: 3, question: "Who don't you want to speak to?" },
  { step: 4, question: 'Are these the problems you can fix?', prefill: 'Low organic traffic, poor keyword rankings, weak backlink profiles' },
  { step: 5, question: 'Are there any profile styles you like?' },
  { step: 6, question: 'Enter your LinkedIn details' },
  { step: 7, question: 'Complete your onboarding' },
];

export const engagementMessages: EngagementMessage[] = [
  {
    id: '1',
    type: 'message',
    from: { name: 'Sarah Mitchell', title: 'Head of Marketing', company: 'Acme Corp', avatar: 'SM', linkedin: '/in/sarahmitchell', email: 'sarah@acme.com', website: 'acmecorp.com' },
    snippet: "Thanks for connecting! I've been looking at ways to improve our content output...",
    time: '2h ago',
    unread: true,
    tag: 'hot',
    aiSentiment: 'positiveInterest',
    followUpDate: null,
    followUp: false,
    campaign: 'Wave (2)',
    postSnippet: null,
    thread: [
      { direction: 'out', text: "Hi Sarah, great to connect. I noticed Acme has been scaling the marketing team — curious if content bandwidth is something you're thinking about.", time: '3 days ago' },
      { direction: 'in', text: "Thanks for connecting! I've been looking at ways to improve our content output without hiring more people. What do you do exactly?", time: '2h ago' },
    ],
  },
  {
    id: '2',
    type: 'comment',
    from: { name: 'James Okafor', title: 'Founder', company: 'Growthly', avatar: 'JO', linkedin: '/in/jamesokafor', email: '', website: 'growthly.io' },
    snippet: "Really resonated with this. We've been struggling with exactly this problem for 6 months.",
    time: 'Yesterday',
    unread: true,
    tag: 'positiveYet',
    aiSentiment: 'problemRecognition',
    followUpDate: null,
    followUp: true,
    campaign: 'Wave (1)',
    postSnippet: "Most SEO agencies can't take on more clients without hiring. Here's how to change that.",
    thread: [
      { direction: 'in', text: "Really resonated with this. We've been struggling with exactly this problem for 6 months.", time: 'Yesterday' },
    ],
  },
  {
    id: '3',
    type: 'followup',
    from: { name: 'David Chen', title: 'CEO', company: 'NexaFlow', avatar: 'DC', linkedin: '/in/davidchen', email: 'david@nexaflow.com', website: 'nexaflow.com' },
    snippet: 'Not the right time for us at the moment, but keep in touch.',
    time: 'Mon',
    unread: false,
    tag: 'cold',
    aiSentiment: 'notRelevant',
    followUpDate: '2025-04-14',
    followUp: true,
    campaign: 'Autumn',
    postSnippet: null,
    thread: [
      { direction: 'out', text: 'Hi David, hope the week is going well. Thought this might be useful given what you mentioned last time.', time: '2 weeks ago' },
      { direction: 'in', text: 'Not the right time for us at the moment, but keep in touch.', time: 'Mon' },
    ],
  },
  {
    id: '4',
    type: 'message',
    from: { name: 'Priya Sharma', title: 'Marketing Director', company: 'BrightPath', avatar: 'PS', linkedin: '/in/priyasharma', email: 'priya@brightpath.com', website: 'brightpath.com' },
    snippet: 'Interesting approach. How does this compare to what HubSpot offers?',
    time: 'Mon',
    unread: false,
    tag: 'neutral',
    aiSentiment: 'objection',
    followUpDate: null,
    followUp: false,
    campaign: 'Wave (2)',
    postSnippet: null,
    thread: [
      { direction: 'out', text: "Hi Priya, saw you've been posting a lot about demand gen lately — great stuff. We help teams like yours automate the content side of that equation.", time: '5 days ago' },
      { direction: 'in', text: 'Interesting approach. How does this compare to what HubSpot offers?', time: 'Mon' },
    ],
  },
  {
    id: '5',
    type: 'message',
    from: { name: 'Tom Rigby', title: 'Sales Director', company: 'Vault Capital', avatar: 'TR', linkedin: '/in/tomrigby', email: '', website: 'vaultcapital.co.uk' },
    snippet: "Sure, happy to take a look at what you've got.",
    time: 'Fri',
    unread: false,
    tag: 'positiveYet',
    aiSentiment: 'positiveInterest',
    followUpDate: null,
    followUp: false,
    campaign: 'Wave (1)',
    postSnippet: null,
    thread: [
      { direction: 'out', text: "Hi Tom, been following Vault's growth — impressive. We've been helping similar firms with their outbound content.", time: '1 week ago' },
      { direction: 'in', text: "Sure, happy to take a look at what you've got.", time: 'Fri' },
    ],
  },
];

export const engagementStats = {
  totalMessages: 47,
  unread: 8,
  followUpsDueToday: 3,
  stage: 2 as const,
  trainingProgress: { complete: 18, total: 20 },
  acceptRate: 76,
};

export const suggestedMessages = [
  {
    id: '1',
    title: 'Professional Introduction',
    body: "Hi {firstName}, I noticed we're both in the {industry} space. I'd love to connect and share insights on {topic}. Looking forward to connecting!",
  },
  {
    id: '2',
    title: 'Value-First Approach',
    body: "Hi {firstName}, I recently published a guide on {topic} that I think could be valuable for your team at {company}. Happy to share it if you're interested!",
  },
  {
    id: '3',
    title: 'Mutual Connection',
    body: "Hi {firstName}, I see we share a connection with {mutualConnection}. I'd love to expand my network in {industry} — would be great to connect!",
  },
];
