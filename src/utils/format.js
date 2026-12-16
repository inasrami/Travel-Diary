export function formatDate(value) {
  if (!value) {
    return '-';
  }
  const date = new Date(value);
  return date.toLocaleDateString();
}

export function stars(rating) {
  const r = Number(rating) || 0;
  return '★'.repeat(r) + '☆'.repeat(5 - r);
}
