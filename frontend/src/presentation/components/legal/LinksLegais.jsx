import { Link } from "react-router";
import { cn } from "@/presentation/utils/cn";

/** Links "Política de privacidade · Termos de uso" dos rodapés. className: outro tamanho/espaço. */
export function LinksLegais({ className }) {
  return (
    <p className={cn("links-legais", className)}>
      <Link to="/privacidade" className="links-legais-link">
        Política de privacidade
      </Link>
      ·
      <Link to="/termos" className="links-legais-link">
        Termos de uso
      </Link>
    </p>
  );
}
