export interface WeddingData {
  groomName: string;
  brideName: string;
  coupleInitials: string;
  event: string;
  subEventTitle: string;
  dateFormatted: string;
  dateDay: string;
  dateFull: string;
  dateOrdinal: string;
  timeFormatted: string;
  venueName: string;
  venueAddressLines: string[];
  venueCityState: string;
  venuePincode: string;
  googleMapsUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  eventDateIso: string; // ISO string in Asia/Kolkata for countdown & calendar
  timezone: string;
  invitationMessage: string[];
  coupleStoryText: string;
  rsvpConfig: {
    enabled: boolean;
    googleFormUrl?: string;
    contactEmail?: string;
  };
  audioConfig: {
    enabled: boolean;
    audioSrc?: string; // Optional external audio file
  };
  liveStreamConfig?: {
    enabled: boolean;
    streamUrl: string;
    youtubeVideoId?: string;
    broadcastTime: string;
  };
  assets: {
    heroImage: string;
    cinematicMomentImage: string;
    coupleEditorialImage: string;
    venueAtmosphereImage: string;
    qrImagePlaceholder?: string;
  };
}

export interface RsvpSubmission {
  guestName: string;
  attending: 'yes' | 'regret';
  guestCount: number;
  message?: string;
  submittedAt: string;
}
