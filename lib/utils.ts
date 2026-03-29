export function shorten(address: string, head = 4, tail = 4) {
  if (address.length <= head + tail + 1) return address;
  return `${address.slice(0, head)}…${address.slice(-tail)}`;
}

export function formatNumber(value: number, options: Intl.NumberFormatOptions = {}) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 4,
    minimumFractionDigits: 2,
    ...options,
  }).format(value);
}

export function timestampLabel(input?: Date | number) {
  const date =
    typeof input === "number" ? new Date(input) : input ?? new Date();
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
