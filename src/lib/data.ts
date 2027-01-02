export const POST_CATEGORIES = [
  "AI",
  "Programming",
  "Startups",
  "Events",
  "Careers",
] as const;

export type PostCategory = (typeof POST_CATEGORIES)[number];

export const POSTS_PAGE_SIZE = 12;

export type Post = {
  id: string;
  title_en: string;
  title_kh: string | null;
  summary_en: string | null;
  summary_kh: string | null;
  body_en?: string | null;
  body_kh?: string | null;
  category: string;
  source_name: string | null;
  source_url: string | null;
  cover_image_url: string | null;
  published_at: string | null;
};

export type Hackathon = {
  id: string;
  name: string;
  organiser: string | null;
  description_en: string | null;
  description_kh: string | null;
  eligibility: string | null;
  location: string | null;
  is_online: boolean;
  is_free: boolean;
  registration_deadline: string | null;
  event_start: string | null;
  event_end: string | null;
  prize: string | null;
  cover_image_url: string | null;
  website_url: string | null;
  source_url: string | null;
  status: string;
  published_at: string | null;
};

const image = (name: string) => name;

export const SAMPLE_POSTS: Post[] = [
  {
    id: "sample-1",
    title_en:
      "Welcome to Khmer Tech Hub — Cambodia’s tech news and hackathon directory",
    title_kh: null,
    summary_en:
      "Simple tech news with a link to the original, and Cambodian hackathons in one place. Every item is reviewed by a person.",
    summary_kh: null,
    category: "Events",
    source_name: "Khmer Tech Hub",
    source_url: null,
    cover_image_url: null,
    published_at: "2026-12-27T08:00:00Z",
  },
  {
    id: "sample-2",
    title_en: "How computers learn to read old Khmer documents",
    title_kh: "កុំព្យូទ័ររៀនអានឯកសារខ្មែរចាស់ដោយរបៀបណា",
    summary_en:
      "Optical character recognition turns photos of printed pages into text a computer can search. Here is how it works, in simple words.",
    summary_kh:
      "បច្ចេកវិទ្យាអានអក្សរជួយបំប្លែងរូបថតឯកសារទៅជាអត្ថបទដែលកុំព្យូទ័រអាចស្វែងរកបាន។",
    category: "AI",
    source_name: "NVIDIA newsroom",
    source_url: "https://blogs.nvidia.com/",
    cover_image_url: image(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAsE2TvvXjdYQJPc6nIxQ_DFC4x84L46afKmv5nyYPDcC3XDnm50sNfFBxxAkc00qakIjrOkjoQrFZaODqFwO_WA9AxWvKdKIBswmZL7JNhPMncORsqB4mIwp4RWLACzAp04z6vkrj1wgdB8mBtCPVsnxrNcTGDpdzvqBkRXD6j2xFB8ylDJANhYTE0jBwW_xr7uew1eEqXadNy-4VmLWg7DL5-fdr967DvwpTcMV91apmlFEIbx4nM3lEUExeGBQ",
    ),
    published_at: "2026-12-27T06:00:00Z",
  },
  {
    id: "sample-3",
    title_en: "Robot & Drone Workshop — free for university students",
    title_kh: null,
    summary_en:
      "A hands-on workshop in Phnom Penh for students curious about robotics and drones. Check the original event page for timing and registration.",
    summary_kh: null,
    category: "Events",
    source_name: "CAMSHAWA Automation",
    source_url: null,
    cover_image_url: image(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDYYesqAKN7ZacQhnLhByhJ956Ndrigj_EtHdSIcfEqqi5z5xAhQTzpzHuaGgo11JgTyRF3ee_IKyDihkIdeMF0C8hd8psn-wSkAKEWxXNy-XDjE_wFE9p1hePfQUFhoNJFyx7didEVqZ4D7MFhu022l7dmqHijXO8RW0zErrk6qd4sux4WeSr5LsW5EAr8n6W0nVudeDD-4kI7GjkDbYhjAb9z0pz44BL6rcxXGBtLfgk8b3nwnvBeE2i-DFjIJg",
    ),
    published_at: "2026-12-27T03:00:00Z",
  },
  {
    id: "sample-4",
    title_en: "Learning to code: a simple path from HTML to your first paid project",
    title_kh: null,
    summary_en:
      "Start with HTML and CSS, build three small practice pages, then move on to React and deploy a real project. Here is a practical path for beginners.",
    summary_kh: null,
    category: "Programming",
    source_name: "TechCrunch",
    source_url: null,
    cover_image_url: null,
    published_at: "2026-12-26T14:00:00Z",
  },
  {
    id: "sample-5",
    title_en: "What judges look for in a two-minute startup pitch",
    title_kh: null,
    summary_en:
      "A clear problem, a working demo, and a team that understands its customers matter more than a long list of features.",
    summary_kh: null,
    category: "Startups",
    source_name: "The Verge",
    source_url: null,
    cover_image_url: null,
    published_at: "2026-12-26T10:00:00Z",
  },
  {
    id: "sample-6",
    title_en: "How to prepare for your first tech internship interview",
    title_kh: null,
    summary_en:
      "Practice explaining one project you built, prepare a few questions about the team, and keep a simple portfolio link ready.",
    summary_kh: null,
    category: "Careers",
    source_name: "Khmer Tech Hub",
    source_url: null,
    cover_image_url: null,
    published_at: "2026-12-25T09:00:00Z",
  },
];

export const SAMPLE_HACKATHONS: Hackathon[] = [
  {
    id: "hack-1",
    name: "Smart Cambodia Hack 2026",
    organiser: "Ministry of Post and Telecommunications",
    description_en:
      "Build AI-powered civic tools and smart urban infrastructure solutions for Cambodia's growing cities. Open to university teams and independent student developers.",
    description_kh:
      "បង្កើតដំណោះស្រាយបច្ចេកវិទ្យាសម្រាប់ទីក្រុងឆ្លាតវៃនៅកម្ពុជា។",
    eligibility: "University students and independent student developers",
    location: "Phnom Penh",
    is_online: false,
    is_free: true,
    registration_deadline: "2027-01-10T17:00:00+07:00",
    event_start: "2027-01-16",
    event_end: "2027-01-18",
    prize: "$5,000",
    cover_image_url: image(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAcUjT5vOXoeBek2OUe6l3GryJY9wYhXWe1Q-AjqcU3xiMBuXjUX9bY0r0NXMN2nkS0WlW5UanxVI87e50j3gt2Nj8kHZALeFI2VRTPb74nt_rkir4LgUKXVGbeCNhe95XbPexEiSJy6abldeCqRi9PSb3aUqqZx6R5S_O0D4ES2VQ3HI88xSp4Cg8ryQ07b83i0DYWXyTTaw0qDt0bi4rMnSshrkl2tf213F1Ko1zcH9deoSMxVxiW2rG5OouhxQ",
    ),
    website_url: null,
    source_url: null,
    status: "published",
    published_at: "2026-12-20T08:00:00Z",
  },
  {
    id: "hack-2",
    name: "AngelHack Phnom Penh",
    organiser: "AngelHack Cambodia",
    description_en:
      "A 48-hour hackathon series returning to Phnom Penh. Ship a working prototype in AI, web, or open innovation with mentorship from local founders.",
    description_kh: null,
    eligibility: null,
    location: "Phnom Penh",
    is_online: false,
    is_free: false,
    registration_deadline: "2026-12-31T17:00:00+07:00",
    event_start: "2027-02-07",
    event_end: "2027-02-08",
    prize: "$3,500",
    cover_image_url: image(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAxFG6yDqqQUIELBDh0LFIgJKhdA82bSQH22WcrUQ2JUj7Pq9-3sXZX-VR1EKwBcJigXWx5PEwFnmtgHkHTvTUaL-pRuwoYyMaU-AnGGBIypJ1VX5UbeK0ntFfHACK_Fzm5D8t1fF_QGDBb91BJTqlPr8ZxkqM3rYpSGdJW31RS8nrK5E1dNYmyQcfYHrlUcfTsB0N3vua5s_B5_mWLFZB0GdwZYR22q2tMyzQfiCMt7sy_JKGJXNxHAi2kYMw8Zw",
    ),
    website_url: null,
    source_url: null,
    status: "published",
    published_at: "2026-12-19T08:00:00Z",
  },
  {
    id: "hack-3",
    name: "FinTech Sprint Cambodia",
    organiser: "ABA Bank × CADT",
    description_en:
      "Design next-generation mobile payments, micro-savings, and merchant tools tailored for Cambodia's digital economy.",
    description_kh: null,
    eligibility: null,
    location: "Phnom Penh",
    is_online: false,
    is_free: true,
    registration_deadline: "2027-02-06T17:00:00+07:00",
    event_start: "2027-02-20",
    event_end: "2027-02-21",
    prize: "$2,000",
    cover_image_url: image(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBVuoOxrpWB1MzFSMWQ5bEVOaFSvrGXRCR7iRR1wUKpOWnEYwvLfObhcjDCn7A-axRhbL5YtspThoH2MAPf6rmbwXZSJF__Z_goCaBwcrOS2Fi9X4tSFYoy0PTao5rIa7NC8RxXDykRIEO7LpR3GDHKv96I_qxpnQEjUwAtYm0fXWK6Rp00a9MMytaYt8xh2lslTVdrb5gdVW6Wf7rJV-nBZWp_gnpxtqyjOMjida3mKIDiG_QSTvB4uuQDhLZTVQ",
    ),
    website_url: null,
    source_url: null,
    status: "published",
    published_at: "2026-12-18T08:00:00Z",
  },
  {
    id: "hack-4",
    name: "GreenTech Challenge 2027",
    organiser: "Swiss Contact Cambodia",
    description_en:
      "Tackle agricultural water efficiency, solar microgrids, and waste tracking using low-cost IoT sensors and climate data.",
    description_kh: null,
    eligibility: null,
    location: "Siem Reap",
    is_online: false,
    is_free: true,
    registration_deadline: "2027-01-08T17:00:00+07:00",
    event_start: "2027-03-06",
    event_end: "2027-03-07",
    prize: "$1,500",
    cover_image_url: image(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB4SzynFPkHh1zTXYq0uUalya0qz52GypG3E4mCXBPFhOxIheapklysPJDZy423QQrOzGwArWICpAn-ocDnU3gQA6fT_9DYSNO_D3Hkp6hNxibZHGninRcxaNLDUR4yY4-y6SKvkoyP8B6Wm9rN5TO-QHuWtTL1RJjaTonU7CQ2XqwjwC1XNJ_02aHWKKQQh1BUQldRjDltWNGtSATnWK3L09Li7XW1CyHktviAfP5rTNt-_eG5VAeWCy3qHaGWFA",
    ),
    website_url: null,
    source_url: null,
    status: "published",
    published_at: "2026-12-17T08:00:00Z",
  },
  {
    id: "hack-5",
    name: "KhmerRPG Game Jam",
    organiser: "Sabai Code",
    description_en:
      "A weekend online game jam celebrating Cambodian folklore and storytelling. Build a playable 2D or 3D vertical slice in 48 hours.",
    description_kh: null,
    eligibility: null,
    location: "Online",
    is_online: true,
    is_free: true,
    registration_deadline: "2027-03-07T17:00:00+07:00",
    event_start: "2027-03-14",
    event_end: "2027-03-15",
    prize: "$800",
    cover_image_url: image(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCE-x6pClRtvqCik06h3QG86URElEMNK9Z_HwkLh_nr4NDKYbynCMS6fmlUdpC_GkEkmNVjZnq8K0THtSSsda6OefFSGLfC-QOZubchjy4ko2EzEdXdz3dbbIInRR5TXHpF0rHGZtmGHY4rZkDXcyRngXh9Wv30YnvckbjlalhedX9OHZPBsvdJ6vqw61NPE_GXB4x-Ls3wMETAIw48KSiuTmS9i4sZuh6i-oCqNXLw47ELvSyHPJxwJdleFjLdYw",
    ),
    website_url: null,
    source_url: null,
    status: "published",
    published_at: "2026-12-16T08:00:00Z",
  },
  {
    id: "hack-6",
    name: "CAMSHAWA Innovation Cup 2026",
    organiser: "CAMSHAWA Automation",
    description_en:
      "An annual robotics and industrial automation challenge for engineering students across Cambodia.",
    description_kh: null,
    eligibility: null,
    location: "Phnom Penh",
    is_online: false,
    is_free: true,
    registration_deadline: "2026-11-15T17:00:00+07:00",
    event_start: "2026-11-21",
    event_end: "2026-11-22",
    prize: "$2,500",
    cover_image_url: image(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAAkD0TTkIfh4pmChYlz3flmeSKngtkj1S6MerLPg3Oec85WowPbG_rUhcux7W8fNt06tZXrfzPnab50iKYDeLZCAjMQLfcYclCgxjSkK7q7PwoJjOD0mHl9zuonvx7402knztRVY6k3rRAMGsDGx9kkTplHfPbmFU7ImJVucUQ3nPxhw4SvRqBrgbfHmLEIRWUorlgg8z6B4a7-vL1wjiRR7tDco1JzNgLqfxvpgF-VM8dLc-rvB2uOjegEvFZkA",
    ),
    website_url: null,
    source_url: null,
    status: "published",
    published_at: "2026-12-15T08:00:00Z",
  },
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function parseDate(value: string): Date {
  return value.includes("T")
    ? new Date(value)
    : new Date(`${value}T00:00:00`);
}

const PHNOM_PENH_DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Phnom_Penh",
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function formatDate(value: string | null): string {
  if (!value) return "";
  const date = parseDate(value);
  if (Number.isNaN(date.getTime())) return "";
  return PHNOM_PENH_DATE_FORMAT.format(date);
}

export function formatDateRange(
  start: string | null,
  end: string | null,
): string {
  if (!start && !end) return "";
  if (!start) return formatDate(end);
  if (!end) return formatDate(start);

  const from = parseDate(start);
  const to = parseDate(end);
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) {
    return formatDate(start);
  }

  if (
    from.getFullYear() === to.getFullYear() &&
    from.getMonth() === to.getMonth()
  ) {
    return `${MONTHS[from.getMonth()]} ${from.getDate()}–${to.getDate()}, ${from.getFullYear()}`;
  }

  return `${formatDate(start)} – ${formatDate(end)}`;
}

export function isHackathonOpen(
  hackathon: Hackathon,
  now: number | null = null,
): boolean {
  if (!hackathon.registration_deadline) return true;
  const deadline = new Date(hackathon.registration_deadline);
  if (Number.isNaN(deadline.getTime())) return false;
  // During prerender the clock is unavailable; recompute after mount.
  return now === null || deadline.getTime() >= now;
}
