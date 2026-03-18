export interface TourStep {
  id: string
  route: string
  target: string | null
  title: string
  body: string
  tip?: string
  icon: string
  tooltipPosition: 'below-right' | 'below-left' | 'above-right' | 'above-left' | 'center'
  accentColor?: string
}

export const tourSteps: TourStep[] = [
  {
    id: 'welcome',
    route: '/dashboard',
    target: null,
    title: 'Welcome to mAistro \u{1F44B}',
    body: "This is a quick 5-minute tour of everything you need to know. We'll walk through each feature one by one. Your settings are already saved from setup.",
    icon: 'Sparkles',
    tooltipPosition: 'center',
  },
  {
    id: 'dashboard',
    route: '/dashboard',
    target: '[data-tour="dashboard-overview"]',
    title: 'Your dashboard',
    body: 'Everything at a glance \u2014 your upcoming posts, latest engagement stats, and follower growth. This updates in real time as your LinkedIn activity grows.',
    tip: 'Check this daily to spot which posts are getting traction.',
    icon: 'LayoutDashboard',
    tooltipPosition: 'below-right',
  },
  {
    id: 'post-creator',
    route: '/post-creator',
    target: '[data-tour="post-upcoming"]',
    title: 'Post Creator',
    body: 'Your first 3 posts are ready and waiting for your approval. Review each one, make any edits, then approve \u2014 mAistro will handle the scheduling automatically.',
    tip: 'Tuesday and Thursday typically see the highest LinkedIn engagement. Your posts are already scheduled for those days.',
    icon: 'PenSquare',
    tooltipPosition: 'below-right',
  },
  {
    id: 'network-builder',
    route: '/network-builder',
    target: '[data-tour="nb-campaigns"]',
    title: 'Network Builder',
    body: 'This is where you run LinkedIn connection campaigns. Target by location, role, and industry. mAistro sends connection requests and follow-up messages automatically.',
    tip: 'Start with a small campaign of 20\u201330 connections to test your messaging before scaling up.',
    icon: 'Network',
    tooltipPosition: 'below-right',
  },
  {
    id: 'blacklist',
    route: '/network-builder',
    target: '[data-tour="nb-blacklist"]',
    title: 'Blacklist \u2014 important',
    body: "Before running any campaign, add people you never want contacted \u2014 existing clients, partners, or competitors. mAistro will never message anyone on this list.",
    tip: "This is the most important setup step before your first campaign. Don't skip it.",
    icon: 'ShieldAlert',
    tooltipPosition: 'below-left',
    accentColor: '#DC2626',
  },
  {
    id: 'mailshot',
    route: '/mailshot',
    target: '[data-tour="mailshot-campaigns"]',
    title: 'Mailshot',
    body: 'Send targeted message sequences to your existing connections. Filter by role, location, or industry \u2014 then mAistro writes and sends personalised messages on your behalf.',
    tip: "Mailshot works best after you've built up 200+ connections through Network Builder.",
    icon: 'Mail',
    tooltipPosition: 'below-right',
  },
  {
    id: 'engagement',
    route: '/engagement',
    target: '[data-tour="engagement-inbox"]',
    title: 'Engagement inbox',
    body: 'Every LinkedIn reply, comment, and message lands here. mAistro analyses each one and suggests the best response. In Stage 1, you reply manually to train the AI \u2014 it gets smarter with every interaction.',
    tip: 'Aim to action your inbox daily. Quick replies dramatically improve connection rates.',
    icon: 'MessageSquare',
    tooltipPosition: 'below-right',
  },
  {
    id: 'pod',
    route: '/pod',
    target: '[data-tour="pod-recommended"]',
    title: 'Pod & Community',
    body: 'Comment on posts from your pod to boost visibility for everyone. The more you engage, the more LinkedIn surfaces your content to new audiences.',
    tip: '5 minutes of pod engagement per day can double your impression count.',
    icon: 'Users',
    tooltipPosition: 'below-right',
  },
  {
    id: 'earn',
    route: '/earn',
    target: '[data-tour="earn-referral"]',
    title: 'Invite colleagues',
    body: 'Share your referral link to invite teammates or clients. You earn credits for every person who joins \u2014 which you can use toward your subscription.',
    tip: 'Teams who onboard together see 3\u00d7 better results in the first month.',
    icon: 'DollarSign',
    tooltipPosition: 'below-right',
  },
  {
    id: 'complete',
    route: '',
    target: null,
    title: 'You\u2019re all set \u{1F389}',
    body: "That's the full tour. Your posts are scheduled, your first campaign is ready to launch, and your inbox is live.",
    icon: 'PartyPopper',
    tooltipPosition: 'center',
  },
]
