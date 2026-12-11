// Turns an ISO date string into "x gün önce" (whole days since that date)
export function timeAgo(dateString: string): string {
  const time = new Date(dateString).getTime();

  // An unparseable date string gives NaN
  if (Number.isNaN(time)) {
    return 'Bilinmiyor';
  }

  // 1000 ms * 60 s * 60 min * 24 h = milliseconds in one day
  const days = Math.floor((Date.now() - time) / (1000 * 60 * 60 * 24));

  // 0 or less: earlier today, or a date slightly in the future
  if (days <= 0) {
    return 'bugün';
  }
  return `${days} gün önce`;
}
