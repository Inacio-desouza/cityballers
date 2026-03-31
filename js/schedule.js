/* ============================================
   CITY BALLERS — ICS Calendar File Generation
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-ics]').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.ics;
      generateICS(type);
    });
  });
});

/**
 * Generate and download a valid .ics file for a session type.
 * Uses the next upcoming Monday (for weekday) or Saturday (for weekend)
 * at a default time, with a note to confirm with the coach.
 *
 * @param {'private'|'group'} type - Session type
 */
function generateICS(type) {
  const isPrivate = type === 'private';
  const title = isPrivate ? 'City Ballers — Private 1-on-1 Session' : 'City Ballers — Small Group Session';
  const durationMinutes = isPrivate ? 60 : 90;
  const description = isPrivate
    ? 'Private 1-on-1 training session with your City Ballers coach.\\nPlease confirm the exact time and location with the coach before attending.'
    : 'Small group training session (3-6 players) with your City Ballers coach.\\nPlease confirm the exact time and location with the coach before attending.';

  /* Schedule for the next relevant day at a default time */
  const start = getNextSessionDate(isPrivate ? 1 : 6); /* Monday or Saturday */
  const startHour = isPrivate ? 16 : 9; /* 4 PM or 9 AM */
  start.setHours(startHour, 0, 0, 0);

  const end = new Date(start.getTime() + durationMinutes * 60 * 1000);

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//City Ballers//Training Session//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `DTSTART:${formatICSDate(start)}`,
    `DTEND:${formatICSDate(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    'LOCATION:TBD — Confirm with coach',
    `UID:${generateUID()}`,
    `DTSTAMP:${formatICSDate(new Date())}`,
    'STATUS:TENTATIVE',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  downloadFile(`city-ballers-${type}-session.ics`, icsContent, 'text/calendar');
}

/**
 * Get the next occurrence of a given weekday (0=Sun, 1=Mon, ..., 6=Sat).
 * @param {number} targetDay
 * @returns {Date}
 */
function getNextSessionDate(targetDay) {
  const now = new Date();
  const currentDay = now.getDay();
  let daysAhead = targetDay - currentDay;
  if (daysAhead <= 0) daysAhead += 7;
  const next = new Date(now);
  next.setDate(now.getDate() + daysAhead);
  return next;
}

/**
 * Format a Date to ICS datetime string (UTC).
 * @param {Date} date
 * @returns {string} e.g. "20260401T160000Z"
 */
function formatICSDate(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

/**
 * Generate a unique ID for the ICS event.
 * @returns {string}
 */
function generateUID() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}@cityballers`;
}

/**
 * Trigger a file download in the browser.
 * @param {string} filename
 * @param {string} content
 * @param {string} mimeType
 */
function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
