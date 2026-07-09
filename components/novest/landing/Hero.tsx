import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SignalBadge } from "@/components/novest/SignalBadge";
import { Sparkline } from "@/components/novest/Sparkline";
import { formatFCFA, formatPourcentage } from "@/lib/format";

const MOCK_HISTORY = [
  { date: "2026-01-01", cours: 27200 },
  { date: "2026-02-01", cours: 27950 },
  { date: "2026-03-01", cours: 27600 },
  { date: "2026-04-01", cours: 28800 },
  { date: "2026-05-01", cours: 29100 },
  { date: "2026-06-01", cours: 29500 },
  { date: "2026-07-01", cours: 29995 },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand to-brand-700">
      <div className="container py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Investissez à la BRVM avec méthode, pas au hasard
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-lg">
            Novest transforme les données des 48 sociétés cotées de la Bourse Régionale des
            Valeurs Mobilières en signaux de décision clairs — pour suivre votre portefeuille,
            simuler un achat et progresser, sans jargon inutile.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" variant="action">
              <Link href="/app/signaux">Ouvrir mon dashboard gratuitement</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 text-white hover:bg-white/10"
            >
              <Link href="#comment-ca-marche">Voir comment ça marche</Link>
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-xl bg-surface-card shadow-2xl p-5 max-w-sm mx-auto">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-ink-muted">SNTS · Télécoms · Sénégal</p>
                <p className="font-bold text-ink">Sonatel</p>
              </div>
              <SignalBadge signal="VERT" />
            </div>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <p className="font-mono font-numeric text-3xl font-bold text-ink tabular-nums">
                  {formatFCFA(29995)}
                </p>
                <p className="font-numeric text-sm text-positive tabular-nums">
                  {formatPourcentage(10.3)} sur 6 mois
                </p>
              </div>
              <Sparkline data={MOCK_HISTORY} width={120} height={44} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-surface-border pt-4">
              <div>
                <p className="text-xs text-ink-muted">Rendement</p>
                <p className="font-mono font-numeric text-sm font-semibold text-positive">
                  5,8 %
                </p>
              </div>
              <div>
                <p className="text-xs text-ink-muted">Dividende 2025</p>
                <p className="font-mono font-numeric text-sm font-semibold text-ink">
                  {formatFCFA(1740)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
