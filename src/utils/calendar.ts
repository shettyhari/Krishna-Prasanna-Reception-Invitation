import { weddingConfig } from '../config/weddingData';

/**
 * Generate Google Calendar Web URL
 */
export const getGoogleCalendarUrl = (): string => {
  // 30 August 2026, 18:00 IST -> 20260830T123000Z (UTC)
  // End around 23:00 IST -> 20260830T173000Z (UTC)
  const startTimeUtc = '20260830T123000Z';
  const endTimeUtc = '20260830T173000Z';

  const title = encodeURIComponent(`Reception — ${weddingConfig.groomName} & ${weddingConfig.brideName}`);
  const details = encodeURIComponent(
    `Wedding Reception celebration for ${weddingConfig.groomName} and ${weddingConfig.brideName}.\n\nTime: ${weddingConfig.timeFormatted}\nVenue: ${weddingConfig.venueName}\nAddress: ${weddingConfig.venueAddressLines.join(' ')}`
  );
  const location = encodeURIComponent(`${weddingConfig.venueName}, ${weddingConfig.venueAddressLines.join(' ')}`);

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startTimeUtc}/${endTimeUtc}&details=${details}&location=${location}&ctz=Asia/Kolkata`;
};

/**
 * Generate and download an .ics file for Apple Calendar, Outlook, and others
 */
export const downloadIcsFile = () => {
  const startTimeUtc = '20260830T123000Z';
  const endTimeUtc = '20260830T173000Z';

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Hari Krishna & Gnana Prasanna Lakshmi Reception//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `SUMMARY:Reception — ${weddingConfig.groomName} & ${weddingConfig.brideName}`,
    `DESCRIPTION:An evening of celebration for the wedding reception of ${weddingConfig.groomName} and ${weddingConfig.brideName}. From 6:00 PM onwards.`,
    `LOCATION:${weddingConfig.venueName}\\, ${weddingConfig.venueAddressLines.join(' ')}`,
    `DTSTART:${startTimeUtc}`,
    `DTEND:${endTimeUtc}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', 'Hari-Krishna-Prasanna-Lakshmi-Reception.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Share Invitation Helper
 */
export const shareInvitation = async (onCopied: () => void) => {
  const shareData = {
    title: `Wedding Reception — ${weddingConfig.groomName} & ${weddingConfig.brideName}`,
    text: `You are cordially invited to celebrate the Wedding Reception of ${weddingConfig.groomName} & ${weddingConfig.brideName} on Sunday, 30th August 2026 at Mayoora Farms Stay.`,
    url: window.location.href
  };

  if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
    try {
      await navigator.share(shareData);
      return;
    } catch {
      // User cancelled or failed -> fallback to copy
    }
  }

  // Fallback to clipboard
  try {
    await navigator.clipboard.writeText(window.location.href);
    onCopied();
  } catch {
    // If clipboard fails, select an invisible input
    const dummy = document.createElement('input');
    dummy.value = window.location.href;
    document.body.appendChild(dummy);
    dummy.select();
    document.execCommand('copy');
    document.body.removeChild(dummy);
    onCopied();
  }
};
