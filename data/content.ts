// Publish only verified information and media you have permission to use.
export type Media = { image?: string; video?: string; videoPoster?: string; imageAlt?: string };
export type Event = Media & { status?: string; id: string; title: string; startDate: string; endDate: string; time?: string; venue: string; mode?: string; audience?: string; speaker?: string; description: string; registrationUrl?: string; highlights?: string; gallery?: string[] };
export type Story = Media & { id: string; name: string; programme: string; headline?: string; quote?: string; achievement?: string };
export const events: Event[] = [];
export const stories: Story[] = [
  {
    "id": "ram",
    "name": "Ram",
    "programme": "Data Analytics",
    "headline": "The hands-on practice is really helping.",
    "quote": "I'm doing a short-term software course right now. The trainers break down tricky topics into simple steps and give us quick assignments every day to test what we learned.",
    "image": "/media/testimonials/ram.jpg",
    "imageAlt": "Ram — student photograph"
  },
  {
    "id": "yazhini",
    "name": "Yazhini",
    "programme": "Linux & Networking",
    "headline": "Flexible timings and clear explanation.",
    "quote": "Balancing my college studies with computer classes was tough, but Pragya Academy’s batch timings are really convenient. The trainers explain everything clearly, and I'm already feeling much more confident.",
    "image": "/media/testimonials/yazhini.jpg",
    "imageAlt": "Yazhini — student photograph"
  },
  {
    "id": "hariharan",
    "name": "Hariharan",
    "programme": "Tally Prime",
    "headline": "GST billing made so simple!",
    "quote": "I was always confused about how GST and tax entries work in Tally. The trainer at Pragya Academy explains every concept using real bill samples. Now I can generate e-way bills and manage vouchers without any confusion.",
    "image": "/media/testimonials/hariharan.jpg",
    "imageAlt": "Hariharan — student photograph"
  },
  {
    "id": "udhaya-prakash",
    "name": "Udhaya Prakash",
    "programme": "Photoshop",
    "headline": "Perfect place to learn basic to advanced skills.",
    "quote": "Currently enrolled in Photoshop course. The environment is super relaxed, and you can clear your doubts as many times as you need without feeling awkward.",
    "image": "/media/testimonials/udhaya-prakash.jpg",
    "imageAlt": "Udhaya Prakash — student photograph"
  },
  {
    "id": "vijay-lakshmi",
    "name": "Vijay Lakshmi",
    "programme": "Data Analytics",
    "headline": "Great place to build solid digital skills.",
    "quote": "The computer training at Pragya Academy is top-notch. The instructors explain complex concepts in simple terms, making it easy even for beginners. It gave me the skills I needed to upgrade my career.",
    "image": "/media/testimonials/vijay-lakshmi.jpg",
    "imageAlt": "Vijay Lakshmi — student photograph"
  }
];
