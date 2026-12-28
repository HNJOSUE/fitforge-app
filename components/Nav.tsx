"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Zap, CalendarDays, Dumbbell, TrendingUp, User } from "lucide-react";
const items = [["/", "Hoy", Zap], ["/plan", "Plan", CalendarDays], ["/ejercicios", "Ejercicios", Dumbbell], ["/progreso", "Progreso", TrendingUp], ["/perfil", "Perfil", User]] as const;
export default function Nav() {
  const path = usePathname();
  return (<nav className="fixed inset-x-0 bottom-0 bg-graphite pb-[env(safe-area-inset-bottom)]"><div className="mx-auto flex max-w-xl">
    {items.map(([href, label, Icon]) => { const on = path === href; return (
      <Link key={href} href={href} aria-current={on ? "page" : undefined} className={`relative flex flex-1 flex-col items-center gap-1 py-3 text-xs ${on ? "text-lime" : "text-mist"}`}>
        {on && <motion.span layoutId="bar" className="absolute top-0 h-1 w-8 bg-lime shadow-[0_0_16px_#c6ff1a]" />}
        <Icon size={20} />{label}</Link>); })}
  </div></nav>);
}
