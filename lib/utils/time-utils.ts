/**
 * Formats a timestamp into a readable date and time string.
 * Example: Dec 24, 2025 • 2:30 PM
 */
export const formatDateTime = (dateString: string | Date): string => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).format(date).replace(',', ' •');
};

/**
 * Formats a start and end date into a clean duration string.
 * Example: Dec 24 — Dec 27, 2025
 */
export const formatDateRange = (start: string, end: string): string => {
  if (!start || !end) return "Dates unavailable";
  
  const startDate = new Date(start);
  const endDate = new Date(end);
  
  const monthOptions: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  const yearOptions: Intl.DateTimeFormatOptions = { year: 'numeric' };

  const startFormatted = new Intl.DateTimeFormat('en-US', monthOptions).format(startDate);
  const endFormatted = new Intl.DateTimeFormat('en-US', monthOptions).format(endDate);
  const yearFormatted = new Intl.DateTimeFormat('en-US', yearOptions).format(endDate);

  // If the months are the same, we could shorten it further, 
  // but this is the most reliable "Professional" format.
  return `${startFormatted} — ${endFormatted}, ${yearFormatted}`;
};