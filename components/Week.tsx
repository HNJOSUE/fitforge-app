"use client";
import { useEffect, useState } from "react";
export default function Week() {
  const [now, setNow] = useState<Date>();
  useEffect(() => setNow(new Date()), []);
  const today = now ? (now.getDay() + 6) % 7 : -1;
  return (<ol className="mt-8 grid grid-cols-7 gap-2" aria-label="Semana actual">
    {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => (
      <li key={i} aria-current={i === today ? "date" : undefined} className={`flex h-28 -skew-x-6 items-end justify-center pb-2 font-semibold ${i === today ? "bg-lime text-black shadow-[0_0_32px_#c6ff1a66]" : "bg-graphite text-mist"}`}>{d}</li>))}
  </ol>);
}
