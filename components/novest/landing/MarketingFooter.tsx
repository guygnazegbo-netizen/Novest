import Link from "next/link";
import { Globe, Mail, MessageCircle } from "lucide-react";
import { Logo } from "@/components/novest/Logo";

const PRODUIT_LINKS = [
  { href: "/app/signaux", label: "Signaux" },
  { href: "/app/portefeuille", label: "Portefeuille" },
  { href: "/app/simulateur", label: "Simulateur" },
  { href: "/app/dividendes", label: "Calendrier des dividendes" },
];

const RESSOURCES_LINKS = [
  { href: "/app/apprendre", label: "Apprendre" },
  { href: "/app/apprendre", label: "Glossaire" },
  { href: "/app/sgi", label: "Choisir sa SGI" },
];

const LEGAL_LINKS = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/confidentialite", label: "Confidentialité" },
  { href: "/contact", label: "Contact" },
];

export function MarketingFooter() {
  return (
    <footer className="bg-brand-900 text-white/80">
      <div className="container py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <Logo variant="light" />
          <p className="mt-3 text-sm text-white/60 max-w-xs">
            Le copilote de l&apos;investisseur BRVM.
          </p>
          <p className="mt-4 text-xs text-white/40 max-w-xs">
            Ceci n&apos;est pas un conseil en investissement.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Produit</h3>
          <ul className="space-y-2">
            {PRODUIT_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-sm hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Ressources</h3>
          <ul className="space-y-2">
            {RESSOURCES_LINKS.map((l, i) => (
              <li key={i}>
                <Link href={l.href} className="text-sm hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Légal</h3>
          <ul className="space-y-2">
            {LEGAL_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-sm hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/50 text-center sm:text-left">
            © {new Date().getFullYear()} Novest. Novest est un outil d&apos;aide à la décision,
            pas une SGI. Pour investir, ouvrez un compte auprès d&apos;une société de gestion et
            d&apos;intermédiation agréée AMF-UMOA.
          </p>
          <div className="flex gap-3 shrink-0">
            <Globe className="h-4 w-4 text-white/40 hover:text-white/70 transition-colors" />
            <MessageCircle className="h-4 w-4 text-white/40 hover:text-white/70 transition-colors" />
            <Mail className="h-4 w-4 text-white/40 hover:text-white/70 transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
}
