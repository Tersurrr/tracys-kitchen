export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

/** Whole-dollar prices show without cents ($40), others keep them ($2.50). */
export function formatPrice(amount: number): string {
  const value = Number(amount);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/** Tidies names typed in the admin: trims, drops a trailing period, capitalizes the first letter. */
export function displayName(name: string | null | undefined): string {
  const cleaned = (name ?? '').trim().replace(/\.+$/, '');
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(dateStr));
}

export const STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  ready: 'Ready',
  delivered: 'Delivered',
};

export const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  confirmed: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  preparing: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
  ready: 'bg-green-500/15 text-green-400 border-green-500/30',
  delivered: 'bg-gray-500/15 text-gray-400 border-gray-500/30',
};
