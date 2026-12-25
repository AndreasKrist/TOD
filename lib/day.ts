/** The date printed on a calendar leaf. Always Jakarta time, wherever the page is built. */
export type Day = {
  number: string;
  month: string;
  bulan: string;
  year: string;
  weekday: string;
  hari: string;
  sunday: boolean;
};

export function dayOf(value: string | null): Day {
  const date = value ? new Date(value) : new Date();
  const part = (locale: string, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { timeZone: "Asia/Jakarta", ...options }).format(date);
  const weekday = part("en-US", { weekday: "long" });
  return {
    number: part("en-US", { day: "numeric" }),
    month: part("en-US", { month: "long" }),
    bulan: part("id-ID", { month: "long" }),
    year: part("en-US", { year: "numeric" }),
    weekday,
    hari: part("id-ID", { weekday: "long" }),
    sunday: weekday === "Sunday",
  };
}
