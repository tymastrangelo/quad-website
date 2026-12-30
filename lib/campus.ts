/* Two faces of one site. "onby" is the app for any campus, in onby cobalt.
   "elon" is onby for Elon, in Elon’s color, the way the app swaps its tint
   per school. Every section reads its copy from here; nothing campus
   specific lives in a component. Voice: Tyler, first person, plain. */

export type CampusKey = "onby" | "elon";

export type Campus = {
  key: CampusKey;
  path: string;
  toggle: string;
  navSuffix?: string;
  title: string;
  description: string;
  screenshot: string;
  screenshotAlt: string;
  where: string;
  lead: string;
  does: { title: string; body: string }[];
  also: string[];
  /* How onby fits a school's setup. Only the any-campus page has it. */
  fit?: { heading: string; intro: string; modes: { title: string; body: string }[]; note: string };
  orgs: { heading: string; body: string; pilot: string };
  steps: string[];
  faq: { q: string; a: string }[];
  cta: { body: string; fine: string };
  footer: { blurb: string; note: string; credit?: string; affiliation: string };
};

const onby: Campus = {
  key: "onby",
  path: "/",
  toggle: "onby",
  title: "onby | Everything happening on campus",
  description:
    "onby puts the events and orgs at your school in one app. It works with the events system your campus already uses, or runs on its own if there isn’t one.",
  screenshot: "/screens/onby-home.png",
  screenshotAlt:
    "The onby Home tab: a live event happening now, what’s up next for you, and today’s events at your school",
  where: "For any campus.",
  lead: "One app for the events and orgs at your school. onby works with the system your campus already uses, or runs on its own if there isn’t one.",
  does: [
    {
      title: "A feed of your orgs",
      body: "Follow the orgs you care about and their events come to you, soonest first. Everything else on onby is there to browse.",
    },
    {
      title: "Reminders you set yourself",
      body: "Save an event and you get a nudge before it starts. Turn on the morning digest if you want one note a day with what’s on.",
    },
    {
      title: "A map of where things are",
      body: "Every event is on a campus map, and one tap opens it in Maps for directions, because finding the room is half the battle.",
    },
  ],
  also: [
    "Send any event to your calendar.",
    "Invite people who follow the same orgs, or send anyone a link.",
    "Choose which notifications you get, with quiet hours enforced on the server.",
    "School email only. No public profiles.",
    "Every org has a page with its upcoming events and links, plus meeting times when the org adds them.",
  ],
  fit: {
    heading: "How it fits your school",
    intro: "Every campus starts in a different place. Some already have an events system that’s missing a good mobile app. Some don’t have one at all. onby is built to work either way.",
    modes: [
      {
        title: "Alongside what you have",
        body: "If your school already uses an events platform, onby reads the events shared with everyone or with students and staff, and adds what’s missing: a real app, reminders, a map. Orgs keep posting where they do today, nothing is written back, and every event links to the original.",
      },
      {
        title: "On its own",
        body: "If there’s nothing in place yet, onby can be your campus’s events home, running on its own backend. Orgs would get their own pages in the app, and I’d build event posting with your campus before it opens.",
      },
    ],
    note: "Either way, onby carries your school’s name and colors, and only your school email gets in.",
  },
  orgs: {
    heading: "If you run an org",
    body: "There’s nothing new to learn. If your school already has an events system, keep posting there. Students who follow you see your events in onby, and anyone who saves one gets a reminder before it starts. If onby is your campus’s system, register your org in the app and you’re set. Either way, if you’d rather not be in it, tell me and you’re out the same day.",
    pilot: "onby comes to one campus at a time, and I work with each school to set it up the way that fits. Want it at yours? Find your school below and leave your email.",
  },
  steps: ["Sign in with your school email.", "Follow a few orgs.", "Show up."],
  faq: [
    {
      q: "Which campuses is onby on?",
      a: "It comes to one campus at a time. Search for your school above, and if it isn’t there yet, leave your school email and I’ll reach out.",
    },
    {
      q: "My school already has an events system. Does onby replace it?",
      a: "No, it works alongside it. Your school’s system is still where orgs register, post events and take sign-ups. onby reads events shared with everyone or with students and staff, never writes anything back, and links to the original every time.",
    },
    {
      q: "What if my school doesn’t have one?",
      a: "Then onby can be it. It runs on its own backend, so your campus gets org pages, notifications and admin tools without bringing in anything else.",
    },
    {
      q: "I work at a school. How do we get started?",
      a: "Find your school above and leave your email, or write to me at joinonby@gmail.com. We’ll look at what you use today and decide together whether onby plugs into it or runs on its own.",
    },
    {
      q: "How does my org get on it?",
      a: "If onby reads from your school’s events system, there’s nothing to set up: events you share with everyone or with students and staff show up on their own, and I won’t ask you to post twice. If onby is your campus’s system, register your org in the app.",
    },
    {
      q: "Who can use it?",
      a: "Students, faculty and staff at a campus onby runs on, with their school email. Signup is checked on the server, so each campus stays its own community.",
    },
    { q: "Does it cost anything?", a: "No. No ads, no paid tier." },
    {
      q: "Will it spam me?",
      a: "Every notification type has its own switch, quiet hours are enforced on the server, reminders only fire for events you saved, and the morning digest is off until you turn it on.",
    },
    {
      q: "What do you collect?",
      a: "Your name, school email and class year, what you save, follow, search and tap in the app, and any feedback you give, including whether you made it to an event. No official rosters or check-ins. You can turn usage logging off, block people and delete your account in the app.",
    },
    {
      q: "Where do I get it?",
      a: "The App Store. iPhone only for now.",
    },
  ],
  cta: {
    body: "Free. iPhone only for now.",
    fine: "One campus at a time",
  },
  footer: {
    blurb: "Built by a student, for students. Everything happening on campus. Come on by.",
    note: "onby works with the events system your campus already uses, or runs on its own if there isn’t one.",
    affiliation: "Not affiliated with any university.",
  },
};

const elon: Campus = {
  key: "elon",
  path: "/elon",
  toggle: "for Elon",
  navSuffix: "for Elon",
  title: "onby for Elon | Everything happening on campus",
  description:
    "onby pulls your orgs’ PhoenixCONNECT events into one feed and reminds you before the ones you save.",
  screenshot: "/screens/elon-home.png",
  screenshotAlt:
    "The onby Home tab for Elon in Elon’s colors: sample events, with one live now, one up next, and more later today",
  where: "Elon University.",
  lead: "onby pulls your orgs’ PhoenixCONNECT events into one feed and reminds you before the ones you save.",
  does: [
    {
      title: "A feed of your orgs",
      body: "Follow the orgs you care about and their PhoenixCONNECT events come to you, soonest first. Everything else on onby is there to browse.",
    },
    {
      title: "Reminders you set yourself",
      body: "Save an event and you get a nudge before it starts. Turn on the morning digest if you want one note a day with what’s on at Elon.",
    },
    {
      title: "A map of where things are",
      body: "Every event is on a campus map, and one tap opens it in Maps for directions, because finding the right room in Moseley is half the battle.",
    },
  ],
  also: [
    "Send any event to your calendar.",
    "Invite people who follow the same orgs, or send anyone a link.",
    "Choose which notifications you get, with quiet hours enforced on the server.",
    "@elon.edu only. No public profiles.",
    "Read only. Events come from PhoenixCONNECT and link back to it.",
  ],
  orgs: {
    heading: "If you run an org",
    body: "You don’t have to do anything. Keep posting events on PhoenixCONNECT like you already do. Students who follow you see them in onby, and anyone who saves one gets a reminder before it starts. Every event links back to your PhoenixCONNECT page. If you’d rather not be in it, tell me and your org is out the same day.",
    pilot: "onby starts at Elon with a set of approved organizations. Everything else is on PhoenixCONNECT, and the list can grow from there.",
  },
  steps: ["Sign in with your @elon.edu email.", "Follow a few orgs.", "Show up."],
  faq: [
    {
      q: "Who can use it?",
      a: "Anyone with an @elon.edu email. Signup is checked on the server, so it stays Elon only.",
    },
    { q: "Does it cost anything?", a: "No. No ads, no paid tier." },
    {
      q: "Does it replace PhoenixCONNECT?",
      a: "No. PhoenixCONNECT is still where orgs register, post events and take sign-ups. onby reads events shared with everyone or with students and staff, never writes anything back, and links to PhoenixCONNECT every time.",
    },
    {
      q: "How does my org get on it?",
      a: "There’s nothing to set up. If your org is part of the pilot and posts events for everyone, or for students and staff, on PhoenixCONNECT, they show up. Members-only events stay out. I don’t take event submissions and I won’t ask you to post twice.",
    },
    {
      q: "Why do I only see some orgs?",
      a: "onby starts with a set of approved organizations so I can measure how it goes. Everything else is on PhoenixCONNECT, and the list can grow from there.",
    },
    {
      q: "Will it spam me?",
      a: "Every notification type has its own switch, quiet hours are enforced on the server, reminders only fire for events you saved, and the morning digest is off until you turn it on.",
    },
    {
      q: "What do you collect?",
      a: "Your name, school email and class year, what you save, follow, search and tap in the app, and any feedback you give, including whether you made it to an event. No official rosters or check-ins. You can turn usage logging off, block people and delete your account in the app.",
    },
    {
      q: "Where do I get it?",
      a: "The App Store. iPhone only for now.",
    },
  ],
  cta: {
    body: "Free. iPhone only for now.",
    fine: "Elon University",
  },
  footer: {
    blurb: "Built at Elon, by a student, for students. Everything happening on campus. Come on by.",
    note: "onby is read only. Events come from PhoenixCONNECT and link back to it.",
    credit: "Supported by an Elon Innovates grant.",
    affiliation: "Not affiliated with Elon University.",
  },
};

export const CAMPUSES: Record<CampusKey, Campus> = { onby, elon };

/* On the shared-link page: who can open what, for someone who can't sign in. */
export const OPEN_NOTE =
  "Elon’s events need an @elon.edu email. Public events around town open in the app without an account.";

export function campusFromPath(pathname: string): CampusKey {
  return pathname.startsWith("/elon") ? "elon" : "onby";
}
