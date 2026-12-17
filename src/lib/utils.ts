export function padTime(value: number): string {
  return String(value).padStart(2, "0");
}

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
