import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Section, SectionHeader } from './Section';

const SHOP_URL = 'https://cosafinadetail.com';
const SHOP_IMG =
  'https://cosafinadetail.com/cdn/shop/files/portada-gama-tiquis-miquis.jpg?v=1798056148&width=960';

interface TiendaCosaFinaProps {
  /** utm_campaign con el que se marcan los enlaces (p. ej. "home-equipate", "curso-ppf") */
  campaign: string;
  eyebrow?: string;
  title?: string;
  accent?: string;
  lead?: string;
}

function shopHref(campaign: string, path = '/') {
  return `${SHOP_URL}${path}?utm_source=academiadetail&utm_medium=referral&utm_campaign=${campaign}`;
}

/**
 * Sección de la tienda propia (cosafinadetail.com). Un bloque por página como máximo,
 * siempre antes del CtaBand para no competir con el contacto del curso.
 */
export function TiendaCosaFina({
  campaign,
  eyebrow = 'Nuestra tienda · Cosa Fina Detail',
  title = 'Entrena con los productos',
  accent = 'del taller',
  lead = 'La química profesional que usamos en Detail Park y en las formaciones, con nuestra marca propia TIQUIS MIQUIS. Envío en 24–72 h a la península.',
}: TiendaCosaFinaProps) {
  return (
    <Section tone="card" size="sm" aria-labelledby="tienda-cosafina-title">
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            accent={accent}
            lead={lead}
            align="left"
            id="tienda-cosafina-title"
            className="mb-6 md:mb-8"
          />
          <ul className="mb-7 space-y-2 text-[15px] text-muted-foreground">
            <li>· Probados cada día en un taller real, no en un almacén</li>
            <li>· Los mismos productos con los que practican nuestros alumnos</li>
            <li>· Te atiende un detailer por WhatsApp, sin compromiso</li>
          </ul>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="h-12 px-7 text-base font-semibold">
              <a href={shopHref(campaign)} target="_blank" rel="noopener noreferrer">
                Visitar la tienda
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <a
              href={shopHref(campaign, '/collections/tiquis-miquis')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-brand underline underline-offset-4"
            >
              Ver la gama TIQUIS MIQUIS
            </a>
          </div>
        </div>
        <img
          src={SHOP_IMG}
          alt="Gama TIQUIS MIQUIS de productos de detailing de Cosa Fina Detail"
          width={960}
          height={540}
          loading="lazy"
          decoding="async"
          className="w-full rounded-2xl border border-border object-cover"
        />
      </div>
    </Section>
  );
}
