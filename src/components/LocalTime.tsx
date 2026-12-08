import { useEffect, useState } from "react";

/** Live clock for a given time zone, e.g. "17:04 IST". */
export function LocalTime({
  timeZone = "Asia/Kolkata",
  label = "IST",
}: {
  timeZone?: string;
  label?: string;
}) {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [timeZone]);
  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {time ?? "--:--"}
      {label ? ` ${label}` : ""}
    </span>
  );
}
