"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Star, MapPin, Building2, X } from "lucide-react";
import type { SGIEntry } from "@/lib/data/sgi";
import { PAYS_UEMOA } from "@/types";
import { Dialog, DialogPortal, DialogOverlay, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

/** Teinte décorative déterministe par nom de SGI — purement esthétique, ne reflète aucune donnée financière réelle. */
function hashHue(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % 360;
}

export function SGIDetailModal({
  sgi,
  isCurrent,
  onClose,
  onSetAsMine,
}: {
  sgi: SGIEntry | null;
  isCurrent: boolean;
  onClose: () => void;
  onSetAsMine: () => void;
}) {
  if (!sgi) return null;

  const hue = hashHue(sgi.nom);
  const gradient = `linear-gradient(135deg, hsl(${hue} 45% 22%), hsl(${hue} 55% 34%))`;

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogPortal>
        <DialogOverlay />
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center pointer-events-none">
          <DialogPrimitive.Content
            aria-label={`Détails ${sgi.nom}`}
            className="pointer-events-auto relative w-full max-w-md overflow-hidden bg-[#111827] text-white
              data-[state=open]:duration-200 data-[state=open]:animate-in data-[state=open]:fade-in-0
              md:data-[state=open]:slide-in-from-bottom-4
              data-[state=closed]:animate-out data-[state=closed]:fade-out-0
              rounded-t-3xl md:rounded-2xl max-h-[85vh] overflow-y-auto"
          >
            <DialogClose className="absolute right-4 top-4 z-10 rounded-sm opacity-70 text-white transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-white/50">
              <X className="h-4 w-4" />
              <span className="sr-only">Fermer</span>
            </DialogClose>

            <div className="p-5" style={{ background: gradient }}>
              <div className="flex items-center gap-2 text-xs text-white/60 mb-2">
                <Building2 className="h-3.5 w-3.5" />
                <span>SGI</span>
                <span>·</span>
                <MapPin className="h-3.5 w-3.5" />
                <span>{PAYS_UEMOA[sgi.pays] ?? sgi.pays}</span>
              </div>
              <h2 className="flex items-center gap-2 text-xl font-bold text-white">
                {isCurrent && <Star className="h-4 w-4 fill-action text-action shrink-0" />}
                {sgi.nom}
              </h2>
              <p className="text-sm text-white/70 mt-1">{sgi.ville}</p>
            </div>

            <div className="p-5 space-y-4">
              <div className="rounded-xl bg-white/5 px-4 py-3">
                <p className="text-xs font-semibold tracking-wider text-white/40 mb-1">
                  RATTACHEMENT
                </p>
                <p className="text-sm font-medium text-white">{sgi.rattachement}</p>
              </div>

              <p className="text-xs text-white/50 leading-relaxed">
                Liste indicative et non exhaustive — Novest ne dispose pas des grilles tarifaires
                (frais de courtage, droits de garde, dépôt minimum) par SGI. Contactez directement{" "}
                {sgi.nom} ou consultez{" "}
                <a
                  href="https://www.amf-umoa.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-white/70 hover:text-white"
                >
                  amf-umoa.org
                </a>{" "}
                pour les conditions officielles.
              </p>

              <div className="flex gap-3 pt-1">
                <Button
                  variant="action"
                  className="flex-1"
                  onClick={onSetAsMine}
                  disabled={isCurrent}
                >
                  {isCurrent ? "C'est ma SGI actuelle" : "Définir comme ma SGI"}
                </Button>
                <Button
                  variant="ghost"
                  className="text-white hover:bg-white/10 hover:text-white"
                  onClick={onClose}
                >
                  Fermer
                </Button>
              </div>
            </div>
          </DialogPrimitive.Content>
        </div>
      </DialogPortal>
    </Dialog>
  );
}
