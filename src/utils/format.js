function formatTime(minutes) {
  if (!minutes) return "";

  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours && mins) return `${hours}h ${mins}m`;
  if (hours) return `${hours}h`;
  return `${mins}m`;
}

function formatPrice(price, paymentType) {
  if (paymentType === "per_hour") {
    return `${price} BD / hour`;
  }
  return `${price} BD`;
}

function timeAgo(date) {
  const seconds = Math.floor((Date.now() - new Date(date)) / 1000);

  if (seconds < 60) return "just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function whatsappLink(number) {
  const digits = String(number).replace(/\D/g, "");
  return `https://wa.me/973${digits.slice(-8)}`;
}

export { formatTime, formatPrice, timeAgo, whatsappLink };
