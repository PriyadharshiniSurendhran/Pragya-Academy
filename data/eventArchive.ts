import type { Event } from './content';
import type { GalleryItem } from './gallery';

// Archived activities. Empty dates are not fabricated; the interface hides them.
export const archivedEvents: Event[] = [
  {
    "id": "pragya-archive-gst-edge",
    "title": "GST Edge: From Concepts to Compliance",
    "startDate": "2026-10-18",
    "endDate": "2026-10-18",
    "venue": "Pragya Academy",
    "description": "A GST-focused learning session and certificate presentation.",
    "image": "/media/events/gst-edge-session.jpg",
    "imageAlt": "Participants attending the GST Edge training session",
    "gallery": [
      "/media/events/gst-edge-certificate.jpg"
    ]
  },
  {
    "id": "pragya-archive-campus-corporate",
    "title": "Campus to Corporate",
    "startDate": "2026-09-30",
    "endDate": "2026-09-30",
    "venue": "Sri Kaliswari College, Sivakasi",
    "description": "A career-oriented workshop with the Training and Placement Cell.",
    "image": "/media/events/campus-to-corporate-session.jpg",
    "imageAlt": "Campus to Corporate workshop at Sri Kaliswari College",
    "gallery": [
      "/media/events/campus-to-corporate-audience.jpg"
    ]
  },
  {
    "id": "pragya-archive-aaa",
    "title": "Institutional session at AAA College of Engineering and Technology",
    "startDate": "",
    "endDate": "",
    "venue": "AAA College of Engineering and Technology",
    "description": "An educational session with college learners.",
    "image": "/media/events/aaa-college-session.jpg",
    "imageAlt": "A speaker addressing an audience at AAA College of Engineering and Technology"
  },
  {
    "id": "pragya-archive-computer-lab",
    "title": "Tally Training at Kshatriya School, Virudhunagar",
    "startDate": "",
    "endDate": "",
    "venue": "Kshatriya School, Virudhunagar",
    "description": "An instructor-led Tally training session at Kshatriya School, Virudhunagar.",
    "image": "/media/events/computer-lab-session.jpg",
    "imageAlt": "Students attending Tally training at Kshatriya School, Virudhunagar"
  }
];

export const eventPhotos: GalleryItem[] = [
  {
    "id": "pragya-event-gst-edge-certificate",
    "title": "GST Edge — certificate presentation",
    "category": "Events",
    "image": "/media/events/gst-edge-certificate.jpg",
    "alt": "GST Edge — certificate presentation",
    "caption": "Certificate presentation at the GST Edge session on 18 October 2026."
  },
  {
    "id": "pragya-event-gst-edge-session",
    "title": "GST Edge — training session",
    "category": "Events",
    "image": "/media/events/gst-edge-session.jpg",
    "alt": "GST Edge — training session",
    "caption": "GST Edge: From Concepts to Compliance, held at Pragya Academy on 18 October 2026."
  },
  {
    "id": "pragya-event-aaa-college-session",
    "title": "AAA College of Engineering and Technology — session",
    "category": "College workshops",
    "image": "/media/events/aaa-college-session.jpg",
    "alt": "AAA College of Engineering and Technology — session",
    "caption": "A speaker addressing learners at AAA College of Engineering and Technology."
  },
  {
    "id": "pragya-event-computer-lab-session",
    "title": "Tally Training at Kshatriya School, Virudhunagar",
    "category": "School workshops",
    "image": "/media/events/computer-lab-session.jpg",
    "alt": "Students attending Tally training at Kshatriya School, Virudhunagar",
    "caption": "An instructor-led Tally training session at Kshatriya School, Virudhunagar."
  },
  {
    "id": "pragya-event-campus-to-corporate-audience",
    "title": "Campus to Corporate — participants",
    "category": "College workshops",
    "image": "/media/events/campus-to-corporate-audience.jpg",
    "alt": "Campus to Corporate — participants",
    "caption": "Participants attending an institutional seminar."
  },
  {
    "id": "pragya-event-campus-to-corporate-session",
    "title": "Campus to Corporate — workshop",
    "category": "College workshops",
    "image": "/media/events/campus-to-corporate-session.jpg",
    "alt": "Campus to Corporate — workshop",
    "caption": "Workshop at Sri Kaliswari College, Sivakasi, in association with the Training and Placement Cell as shown on the event slide."
  }
];
