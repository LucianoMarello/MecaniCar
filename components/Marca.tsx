import { WrenchIcon } from "lucide-react";
import Link from "next/link";

export function Marca({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="flex w-fit items-center gap-2.5 text-2xl font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
    >
      <span
        aria-hidden="true"
        className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground"
      >
        <WrenchIcon className="size-5" />
      </span>
      MecaniCar
    </Link>
  );
}
