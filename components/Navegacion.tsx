import { signOut, type UsuarioSesion } from "@/lib/auth";
import { nombreRol } from "@/lib/presentacion";
import { EnlaceNavegacion } from "@/components/EnlaceNavegacion";
import { Marca } from "@/components/Marca";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

async function cerrarSesion() {
  "use server";
  await signOut({ redirectTo: "/ingresar" });
}

export function Navegacion({ usuario }: { usuario: UsuarioSesion }) {
  return (
    <header className="dark border-b-4 border-primary bg-card text-card-foreground">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:block focus:p-4 focus:outline-2 focus:outline-foreground"
      >
        Saltar al contenido
      </a>
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 pt-5 pb-3 sm:px-6">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-4">
          <Marca href="/vehiculos" />
          <div className="flex min-w-0 max-w-full flex-wrap items-center gap-3">
            <p className="min-w-0 break-words [overflow-wrap:anywhere]">
              {usuario.nombre}
            </p>
            <Badge variant="secondary">{nombreRol[usuario.rol]}</Badge>
            <form action={cerrarSesion}>
              <Button
                type="submit"
                variant="outline"
              >
                Cerrar sesión
              </Button>
            </form>
          </div>
        </div>
        <nav aria-label="Navegación principal" className="-ml-2.5 flex flex-wrap gap-1">
          <EnlaceNavegacion href="/vehiculos">
            {usuario.rol === "CLIENTE" ? "Mis vehículos" : "Vehículos del taller"}
          </EnlaceNavegacion>
          <EnlaceNavegacion href="/turnos">
            {usuario.rol === "CLIENTE" ? "Mis turnos" : "Turnos del taller"}
          </EnlaceNavegacion>
          <EnlaceNavegacion href="/ordenes-trabajo">
            {usuario.rol === "CLIENTE" ? "Mis reparaciones" : "Órdenes de trabajo"}
          </EnlaceNavegacion>
          <EnlaceNavegacion href="/presupuestos">
            {usuario.rol === "CLIENTE" ? "Mis presupuestos" : "Presupuestos"}
          </EnlaceNavegacion>
          <EnlaceNavegacion href="/sistema">Guía visual</EnlaceNavegacion>
        </nav>
      </div>
    </header>
  );
}
