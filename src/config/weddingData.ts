import { WeddingData } from '../types';

/**
 * ============================================================================
 * WEDDING INVITATION CONFIGURATION
 * Edit this central configuration to update any text, URLs, timings, or assets.
 * ============================================================================
 */
export const weddingConfig: WeddingData = {
  // Couple Names
  groomName: 'Hari Krishna',
  brideName: 'Gnana Prasanna Lakshmi',
  coupleInitials: 'H & G',

  // Event Details
  event: 'RECEPTION',
  subEventTitle: 'AN EVENING OF CELEBRATION',

  // Dates & Timings (USE EXACTLY: Sunday, 30th August 2026 / From 6:00 PM onwards)
  dateFormatted: 'Sunday, 30 August 2026',
  dateOrdinal: 'Sunday, 30th August 2026',
  dateDay: 'SUNDAY',
  dateFull: '30 AUGUST 2026',
  timeFormatted: 'From 6:00 PM onwards',

  // Venue Details
  venueName: 'Mayoora Farms Stay',
  venueAddressLines: [
    'Thimmapuram Village,',
    'Chikatamidi,',
    'Bommalaram Mandal,',
    'Kesara – 508116,',
    'Telangana.'
  ],
  venueCityState: 'Kesara, Telangana',
  venuePincode: '508116',

  // Google Maps Destination (Easy to customize or update)
  googleMapsUrl: 'https://maps.google.com/?q=Mayoora+Farms+Stay+Thimmapuram+Village+Chikatamidi+Bommalaram+Kesara+508116+Telangana',
  coordinates: {
    lat: 17.5256,
    lng: 78.7188
  },

  // Event ISO timestamp for countdown & calendar (30th Aug 2026 at 18:00 IST)
  eventDateIso: '2026-08-30T18:00:00+05:30',
  timezone: 'Asia/Kolkata',

  // Invitation Message Lines
  invitationMessage: [
    'Together with our families,',
    'we invite you to join us as we celebrate',
    'the beautiful beginning of our journey together.'
  ],

  // Couple Story Content
  coupleStoryText:
    'What began as two individual journeys is now a beautiful story of togetherness. We are grateful to celebrate this special occasion surrounded by the people who mean the most to us.',

  // RSVP Configuration
  rsvpConfig: {
    enabled: true,
    googleFormUrl: '', // Optional external link, modal is built-in
    contactEmail: ''
  },

  // Audio / Music Configuration
  audioConfig: {
    enabled: true,
    audioSrc: '/assets/music.mp3' // If mp3 not present, our Web Audio royal Indian ambient synthesizer takes over automatically!
  },

  // Live Streaming Configuration
  liveStreamConfig: {
    enabled: true,
    streamUrl: 'https://www.youtube.com/live/VUhayH_ko6w?si=uSeV2d-ihpWzwwtu',
    youtubeVideoId: 'VUhayH_ko6w',
    broadcastTime: 'Sunday, 30 August 2026 • From 6:00 PM IST'
  },

  // Assets (Clearly structured placeholders with high-end luxury editorial art)
  assets: {
    heroImage: '/assets/hero.jpg',
    cinematicMomentImage: '/assets/couple-01.jpg',
    coupleEditorialImage: '/assets/couple-02.jpg',
    venueAtmosphereImage: '/assets/venue.jpg',
    qrImagePlaceholder: '/assets/location-qr.png'
  }
};
