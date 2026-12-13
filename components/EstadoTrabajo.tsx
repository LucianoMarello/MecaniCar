import type {
  EstadoOrdenTrabajo,
  EstadoPresupuesto,
  EstadoTurno,
} from "@prisma/client";
import {
  CalendarCheckIcon,
  CircleCheckIcon,
  CircleXIcon,
  ClipboardListIcon,
  ClockIcon,
  WrenchIcon,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Estado = EstadoOrdenTrabajo | EstadoPresupuesto | EstadoTurno;

// El tono dice en qué momento está el trabajo, sea un turno, una orden o un
// presupuesto: "aviso" espera a alguien, "info" está en marcha, "exito"
// salió bien y "error" se cortó.
const presentacion = {
  PENDIENTE: { texto: "Pendiente", variante: "aviso", Icono: ClockIcon },
  CONFIRMADO: { texto: "Confirmado", variante: "info", Icono: CalendarCheckIcon },
  CANCELADO: { texto: "Cancelado", variante: "error", Icono: CircleXIcon },
  ABIERTA: { texto: "Abierta", variante: "aviso", Icono: ClipboardListIcon },
  EN_REPARACION: { texto: "En reparación", variante: "info", Icono: WrenchIcon },
  FINALIZADA: { texto: "Finalizada", variante: "exito", Icono: CircleCheckIcon },
  APROBADO: { texto: "Aprobado", variante: "exito", Icono: CircleCheckIcon },
  RECHAZADO: { texto: "Rechazado", variante: "error", Icono: CircleXIcon },
} as const satisfies Record<
  Estado,
  {
    texto: string;
    variante: "aviso" | "info" | "exito" | "error";
    Icono: LucideIcon;
  }
>;

export function EstadoTrabajo({ estado }: { estado: Estado }) {
  const { texto, variante, Icono } = presentacion[estado];
  return (
    <Badge variant={variante} className="h-6 px-2.5 text-[0.8rem]">
      <Icono aria-hidden="true" />
      {texto}
    </Badge>
  );
}
