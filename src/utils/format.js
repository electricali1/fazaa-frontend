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

export { formatTime, formatPrice };
