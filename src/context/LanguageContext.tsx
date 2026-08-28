import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'te';

export interface Translations {
  // Opening Curtain
  curtainTitle: string;
  curtainSub: string;
  openInvitationBtn: string;
  skipBtn: string;
  curtainVerse: string;

  // Hero Section
  beginningForever: string;
  groomName: string;
  brideName: string;
  subEventTitle: string;
  dateOrdinal: string;
  timeFormatted: string;
  venueName: string;
  dateLabel: string;
  timingLabel: string;
  locationLabel: string;
  portraitCaption: string;

  // Invitation Message
  withJoy: string;
  invitationVerse1: string;
  invitationVerse2: string;
  invitationVerse3: string;
  cordiallyInvite: string;

  // Reception Details
  receptionTitle: string;
  receptionSubtitle: string;
  dinnerCommences: string;
  calendarBtn: string;
  eventDateFull: string;

  // Venue Section
  venueTitle: string;
  venueAddressLines: string[];
  findWay: string;
  viewLocation: string;
  findWayBtn: string;
  viewLocationBtn: string;
  mapsHelp: string;

  // Location QR
  journeyTitle: string;
  scanPrompt: string;
  scanTitle: string;
  scanHelper: string;
  qrTitle: string;
  qrSubtitle: string;
  scanNavigate: string;
  openMapsBtn: string;
  getDirections: string;

  // Reception Live Streaming
  liveStreamTag: string;
  liveStreamTitle: string;
  liveStreamSub: string;
  liveScheduledStatus: string;
  liveTimingText: string;
  watchOnYouTube: string;
  copyLiveLink: string;
  streamReminder: string;
  streamQuality: string;
  streamBlessings: string;
  streamPlayerPlaceholder: string;
  navLiveStream: string;

  // Couple Story & Cinematic Moments
  twoHearts: string;
  storyTitle: string;
  storyQuote: string;
  storyText: string;
  moment1: string;
  moment2: string;
  moment3: string;

  // Countdown
  untilCelebrate: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  countdownCompleted: string;

  // RSVP Section
  kindlyRespond: string;
  rsvpHeading: string;
  rsvpVerse: string;
  confirmRsvp: string;
  confirmPresence: string;
  addToCalendar: string;
  shareInvitation: string;
  rsvpHeader: string;
  rsvpTagline: string;
  rsvpBtn: string;
  confirmPresenceBtn: string;
  calendarPresenceBtn: string;
  warmRegards: string;

  // RSVP Modal
  modalTitle: string;
  modalSub: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  attendanceLabel: string;
  attendingWithJoy: string;
  cannotAttend: string;
  guestsCountLabel: string;
  wishesLabel: string;
  wishesPlaceholder: string;
  submitRsvpBtn: string;
  thankYouHeader: string;
  thankYouMsg: string;

  // Navigation Menu
  celebrationGuide: string;
  navInvitation: string;
  navReception: string;
  navVenue: string;
  navQr: string;
  navStory: string;
  navCountdown: string;
  navRsvp: string;
  navCalendar: string;

  // Closing Section
  presenceGift: string;
  closingQuote: string;
  withLove: string;
  closingBlessing: string;
  closingNote: string;
  anticipationText: string;

  // Floating notifications
  musicPlaying: string;
  musicPaused: string;
  linkCopied: string;
  calendarDownloaded: string;
  langSwitched: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    curtainTitle: 'Reception Invitation',
    curtainSub: 'An Auspicious Union',
    openInvitationBtn: 'Open Invitation',
    skipBtn: 'Enter',
    curtainVerse: 'Cordially inviting you and your family to celebrate our special day',

    beginningForever: 'The Beginning of Forever',
    groomName: 'Hari Krishna',
    brideName: 'Gnana Prasanna Lakshmi',
    subEventTitle: 'An Evening of Celebration',
    dateOrdinal: 'Sunday, 30th August 2026',
    timeFormatted: 'From 6:00 PM onwards',
    venueName: 'Mayoora Farms Stay',
    dateLabel: 'Date',
    timingLabel: 'Timing',
    locationLabel: 'Location',
    portraitCaption: 'A Lifetime of Love, Honor & Joy',

    withJoy: 'With Joy in Our Hearts',
    invitationVerse1: 'Together with our families,',
    invitationVerse2: 'we invite you to join us as we celebrate',
    invitationVerse3: 'the beautiful beginning of our journey together.',
    cordiallyInvite: 'Cordially Inviting You',

    receptionTitle: 'Wedding Reception',
    receptionSubtitle: 'An auspicious evening of joy, blessings, music and banquet dinner',
    dinnerCommences: 'Reception & Dinner from 6:00 PM onwards',
    calendarBtn: 'Add to Calendar',
    eventDateFull: 'Sunday, 30 August 2026',

    venueTitle: 'The Venue',
    venueAddressLines: [
      'Thimmapuram Village,',
      'Chikatamidi,',
      'Bommalaram Mandal,',
      'Kesara – 508116,',
      'Telangana.'
    ],
    findWay: 'Find Your Way',
    viewLocation: 'Google Maps',
    findWayBtn: 'Find Your Way',
    viewLocationBtn: 'View Location',
    mapsHelp: 'Opens in Google Maps for real-time turn-by-turn navigation',

    journeyTitle: 'Your Journey to Us',
    scanPrompt: 'Scan the QR code below for instant turn-by-turn directions.',
    scanTitle: 'Google Maps Route',
    scanHelper: 'Point your camera to open Mayoora Farms Stay in Google Maps',
    qrTitle: 'Scan For Directions',
    qrSubtitle: 'Instant Google Maps Navigation',
    scanNavigate: 'Scan to Navigate',
    openMapsBtn: 'Open in Maps App',
    getDirections: 'Get Turn-by-Turn GPS Directions',

    liveStreamTag: 'Virtual Celebration',
    liveStreamTitle: 'Reception Live Stream',
    liveStreamSub: 'Join us virtually and celebrate our special evening from anywhere in the world.',
    liveScheduledStatus: 'Live Broadcast Stream',
    liveTimingText: 'Sunday, 30 August 2026 • 6:00 PM IST (GMT +5:30)',
    watchOnYouTube: 'Watch on YouTube',
    copyLiveLink: 'Copy Stream Link',
    streamReminder: 'Add Stream to Calendar',
    streamQuality: 'High Definition 1080p Multi-Cam Broadcast',
    streamBlessings: 'Live Virtual Wishes & Digital Blessings',
    streamPlayerPlaceholder: 'The reception live broadcast will stream directly here on Sunday, 30th August 2026 at 6:00 PM IST.',
    navLiveStream: 'Live Stream',

    twoHearts: 'Two Hearts. One Beautiful Journey.',
    storyTitle: 'Two Hearts. One Beautiful Journey.',
    storyQuote:
      'What began as two individual journeys is now a beautiful story of togetherness. We are grateful to celebrate this special occasion surrounded by the people who mean the most to us.',
    storyText:
      'What began as two individual journeys is now a beautiful story of togetherness. We are grateful to celebrate this special occasion surrounded by the people who mean the most to us.',
    moment1: 'A Moment.',
    moment2: 'A Memory.',
    moment3: 'A Lifetime.',

    untilCelebrate: 'Until We Celebrate',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    countdownCompleted: 'The Auspicious Moment Has Arrived',

    kindlyRespond: 'Kindly Respond',
    rsvpHeading: 'We Would Love To Have You With Us',
    rsvpVerse: 'Your presence will make this celebration even more meaningful.',
    confirmRsvp: 'Confirm RSVP',
    confirmPresence: 'Confirm Your Presence',
    addToCalendar: 'Add to Calendar',
    shareInvitation: 'Share Invitation',
    rsvpHeader: 'Join Our Celebration',
    rsvpTagline: 'Your presence will make this celebration even more meaningful.',
    rsvpBtn: 'Confirm RSVP',
    confirmPresenceBtn: 'Confirm Your Presence',
    calendarPresenceBtn: 'Add to Google Calendar',
    warmRegards: 'With Warm Regards & Best Compliments',

    modalTitle: 'Confirm Your Presence',
    modalSub: 'Please let us know if you will be able to join us on 30th August 2026.',
    fullNameLabel: 'Your Full Name *',
    fullNamePlaceholder: 'e.g. Anand & Family',
    attendanceLabel: 'Will You Attend?',
    attendingWithJoy: '✓ Joyfully Attending',
    cannotAttend: 'Regretfully Unable',
    guestsCountLabel: 'Number of Attendees',
    wishesLabel: 'Blessings & Wishes (Optional)',
    wishesPlaceholder: 'Send your warm wishes to the couple...',
    submitRsvpBtn: 'Submit RSVP',
    thankYouHeader: 'Thank You',
    thankYouMsg:
      'Your presence confirmation has been received with love. We look forward to celebrating with you!',

    celebrationGuide: 'Celebration Guide',
    navInvitation: 'Invitation',
    navReception: 'Reception',
    navVenue: 'Venue & Maps',
    navQr: 'Location QR',
    navStory: 'Our Journey',
    navCountdown: 'Countdown',
    navRsvp: 'RSVP Presence',
    navCalendar: 'Add To Calendar',

    presenceGift: 'Your Presence Is Our Greatest Gift',
    closingQuote: 'We look forward to celebrating this beautiful evening with you.',
    withLove: 'With Love & Gratitude',
    closingBlessing: 'May Your Blessings Be With Us',
    closingNote: 'With warm regards, blessing & love from our families',
    anticipationText: 'We eagerly await your presence to grace our celebration.',

    musicPlaying: 'Playing Royal Shehnai & Sitar Ambiance',
    musicPaused: 'Ambient Music Paused',
    linkCopied: 'Invitation Link Copied',
    calendarDownloaded: 'Calendar Event Downloaded',
    langSwitched: 'Language switched to English'
  },
  te: {
    curtainTitle: 'వివాహ విందు ఆహ్వానం',
    curtainSub: 'శుభ సంరంభం',
    openInvitationBtn: 'ఆహ్వానాన్ని తెరవండి',
    skipBtn: 'ప్రవేశించండి',
    curtainVerse: 'మా శుభకార్యానికి మిమ్మల్ని మరియు మీ కుటుంబాన్ని సాదరంగా ఆహ్వానిస్తున్నాము',

    beginningForever: 'నూతన జీవిత ప్రారంభ వేళ',
    groomName: 'హరి కృష్ణ',
    brideName: 'జ్ఞాన ప్రసన్న లక్ష్మి',
    subEventTitle: 'వివాహ విందు శుభ సంరంభం',
    dateOrdinal: 'ఆదివారం, 30 ఆగస్టు 2026',
    timeFormatted: 'సాయంత్రం 6:00 గంటల నుండి',
    venueName: 'మయూర ఫార్మ్స్ స్టే',
    dateLabel: 'తేదీ',
    timingLabel: 'సమయం',
    locationLabel: 'ప్రదేశం',
    portraitCaption: 'ప్రేమ, ఆనందం మరియు ఆశీస్సులతో నూతన బంధం',

    withJoy: 'హృదయపూర్వక ఆనందంతో',
    invitationVerse1: 'మా కుటుంబ సభ్యులతో కలసి,',
    invitationVerse2: 'మా నూతన జీవిత ప్రారంభ శుభవేళ,',
    invitationVerse3: 'మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము.',
    cordiallyInvite: 'ఆదరపూర్వక ఆహ్వానం',

    receptionTitle: 'వివాహ విందు',
    receptionSubtitle: 'ఆనందకరమైన సాయంత్రం, విందు భోజనం మరియు ఆశీర్వచనాల శుభవేళ',
    dinnerCommences: 'విందు మరియు వేడుక సాయంత్రం 6:00 గంటల నుండి',
    calendarBtn: 'క్యాలెండర్‌లో జోడించండి',
    eventDateFull: 'ఆదివారం, 30 ఆగస్టు 2026',

    venueTitle: 'వేదిక వివరాలు',
    venueAddressLines: [
      'తిమ్మాపురం గ్రామం,',
      'చీకటిమామిడి,',
      'బొమ్మలరామారం మండలం,',
      'కీసర – 508116,',
      'తెలంగాణ.'
    ],
    findWay: 'మార్గం చూడండి',
    viewLocation: 'గూగుల్ మ్యాప్స్',
    findWayBtn: 'మార్గం చూడండి',
    viewLocationBtn: 'లొకేషన్ మ్యాప్',
    mapsHelp: 'గూగుల్ మ్యాప్స్‌లో లైవ్ డైరెక్షన్స్ కొరకు ఇక్కడ క్లిక్ చేయండి',

    journeyTitle: 'వేదిక మార్గ సూచిక',
    scanPrompt: 'లొకేషన్ మరియు రూట్ కొరకు క్రింది క్యూఆర్ కోడ్‌ను స్కాన్ చేయండి.',
    scanTitle: 'గూగుల్ మ్యాప్స్ మార్గం',
    scanHelper: 'మయూర ఫార్మ్స్ స్టే చేరుకోవడానికి మీ కెమెరాతో స్కాన్ చేయండి',
    qrTitle: 'లొకేషన్ క్యూఆర్ కోడ్',
    qrSubtitle: 'గూగుల్ మ్యాప్స్ డైరెక్షన్స్',
    scanNavigate: 'స్కాన్ చేసి చేరుకోండి',
    openMapsBtn: 'మ్యాప్స్ యాప్‌లో తెరవండి',
    getDirections: 'రూట్ మరియు లైవ్ జీపీఎస్ మార్గం',

    liveStreamTag: 'ప్రత్యక్ష ప్రసారం (వర్చువల్ వేడుక)',
    liveStreamTitle: 'వివాహ విందు లైవ్ స్ట్రీమింగ్',
    liveStreamSub: 'మీరు ప్రపంచంలో ఎక్కడున్నా, మా వివాహ విందు వేడుకను ప్రత్యక్షంగా వీక్షించండి.',
    liveScheduledStatus: 'ప్రత్యక్ష ప్రసార వేదిక',
    liveTimingText: 'ఆదివారం, 30 ఆగస్టు 2026 • సాయంత్రం 6:00 గంటలకు (IST)',
    watchOnYouTube: 'యూట్యూబ్‌లో వీక్షించండి',
    copyLiveLink: 'స్ట్రీమ్ లింక్ కాపీ చేయండి',
    streamReminder: 'క్యాలెండర్‌లో రిమైండర్ ఉంచండి',
    streamQuality: 'హై డెఫినిషన్ 1080p మల్టీ-కెమెరా కవరేజ్',
    streamBlessings: 'ప్రత్యక్ష సందేశాలు మరియు శుభాకాంక్షలు',
    streamPlayerPlaceholder: '30 ఆగస్టు 2026 సాయంత్రం 6:00 గంటల నుండి వివాహ విందు వేడుక ఇక్కడ ప్రత్యక్ష ప్రసారం అవుతుంది.',
    navLiveStream: 'లైవ్ స్ట్రీమింగ్',

    twoHearts: 'రెండు హృదయాలు. ఒక మధుర ప్రయాణం.',
    storyTitle: 'రెండు హృదయాలు. ఒక మధుర ప్రయాణం.',
    storyQuote:
      'రెండు హృదయాల కలయికతో ప్రారంభమైన ఈ నూతన ప్రయాణం... మా ఈ ఆనందకరమైన వేడుకలో మీ ఆశీస్సులు, శుభాకాంక్షలు మాకు ఎంతో అమూల్యం.',
    storyText:
      'రెండు హృదయాల కలయికతో ప్రారంభమైన ఈ నూతన ప్రయాణం... మా ఈ ఆనందకరమైన వేడుకలో మీ ఆశీస్సులు, శుభాకాంక్షలు మాకు ఎంతో అమూల్యం.',
    moment1: 'ఒక మధుర క్షణం.',
    moment2: 'ఒక మరుపురాని జ్ఞాపకం.',
    moment3: 'జీవితాంతం తోడుగా.',

    untilCelebrate: 'వేడుకకు మిగిలిన సమయం',
    days: 'రోజులు',
    hours: 'గంటలు',
    minutes: 'నిమిషాలు',
    seconds: 'సెకన్లు',
    countdownCompleted: 'శుభ ఘడియలు ప్రారంభమయ్యాయి',

    kindlyRespond: 'హాజరు వివరాలు',
    rsvpHeading: 'మా వేడుకలో మీరు పాల్గొనాలని కోరుకుంటున్నాము',
    rsvpVerse: 'మీ సమక్షం మా ఆనందాన్ని మరింత ఇనుమడింపజేస్తుంది.',
    confirmRsvp: 'హాజరును తెలియజేయండి',
    confirmPresence: 'మీ రాకను ధృవీకరించండి',
    addToCalendar: 'క్యాలెండర్‌లో ఉంచండి',
    shareInvitation: 'ఆహ్వానాన్ని పంచుకోండి',
    rsvpHeader: 'మా వేడుకలో పాల్గొనండి',
    rsvpTagline: 'మీ సమక్షం మా ఆనందాన్ని మరింత ఇనుమడింపజేస్తుంది.',
    rsvpBtn: 'మీ రాకను తెలియజేయండి',
    confirmPresenceBtn: 'ఉపస్థితిని ధృవీకరించండి',
    calendarPresenceBtn: 'గూగుల్ క్యాలెండర్‌లో ఉంచండి',
    warmRegards: 'భవదీయులు మరియు బంధుమిత్రులు',

    modalTitle: 'మీ రాకను ధృవీకరించండి',
    modalSub: '30 ఆగస్టు 2026 న మా వివాహ విందుకు మీ రాకను మాకు తెలియజేయండి.',
    fullNameLabel: 'మీ పూర్తి పేరు *',
    fullNamePlaceholder: 'ఉదా: ఎస్. వెంకటరావు మరియు కుటుంబం',
    attendanceLabel: 'మీరు హాజరవుతున్నారా?',
    attendingWithJoy: '✓ సంతోషంగా హాజరవుతాము',
    cannotAttend: 'రాలేకపోతున్నాము',
    guestsCountLabel: 'హాజరయ్యే అతిథుల సంఖ్య',
    wishesLabel: 'దంపతులకు శుభాకాంక్షలు (ఐచ్ఛికం)',
    wishesPlaceholder: 'మీ శుభాకాంక్షలు మరియు ఆశీస్సులు ఇక్కడ రాయండి...',
    submitRsvpBtn: 'సమర్పించండి',
    thankYouHeader: 'ధన్యవాదాలు',
    thankYouMsg:
      'మీ రాక నిర్ధారణ మాకు అందింది. మిమ్మల్ని వేడుకలో చూడటానికి ఎదురుచూస్తున్నాము!',

    celebrationGuide: 'వేడుక సూచిక',
    navInvitation: 'ఆహ్వానం',
    navReception: 'వివాహ విందు',
    navVenue: 'వేదిక & మ్యాప్స్',
    navQr: 'లొకేషన్ క్యూఆర్',
    navStory: 'మా ప్రయాణం',
    navCountdown: 'సమయ సూచిక',
    navRsvp: 'హాజరు నిర్ధారణ (RSVP)',
    navCalendar: 'క్యాలెండర్‌లో జోడించండి',

    presenceGift: 'మీ సమక్షమే మాకు శ్రేష్టమైన కానుక',
    closingQuote: 'ఈ సుందర సాయంత్రం మీతో కలసి జరుపుకోవడానికి ఎదురుచూస్తున్నాము.',
    withLove: 'ప్రేమాభిమానాలతో',
    closingBlessing: 'మీ ఆశీస్సులు ఎల్లప్పుడూ ఉండాలని కోరుకుంటున్నాము',
    closingNote: 'కుటుంబ సభ్యులు మరియు శ్రేయోభిలాషుల సాదర ఆహ్వానం',
    anticipationText: 'మా వివాహ విందు వేడుకను మీ సమక్షంతో ఆశీర్వదించండి.',

    musicPlaying: 'సంగీతం ప్లే అవుతోంది',
    musicPaused: 'సంగీతం నిలిపివేయబడింది',
    linkCopied: 'ఆహ్వాన లింక్ కాపీ చేయబడింది',
    calendarDownloaded: 'క్యాలెండర్ ఈవెంట్ సేవ్ అయింది',
    langSwitched: 'భాష తెలుగుకి మార్చబడింది'
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('wedding_invitation_lang');
      if (saved === 'te' || saved === 'en') return saved;
    } catch {
      // ignore
    }
    return 'en';
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    try {
      localStorage.setItem('wedding_invitation_lang', lang);
    } catch {
      // ignore
    }
  };

  const toggleLanguage = () => {
    const nextLang = language === 'en' ? 'te' : 'en';
    handleSetLanguage(nextLang);
  };

  const value: LanguageContextType = {
    language,
    setLanguage: handleSetLanguage,
    toggleLanguage,
    t: translations[language]
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
