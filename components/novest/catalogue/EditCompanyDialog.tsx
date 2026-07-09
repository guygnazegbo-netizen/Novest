"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { Company } from "@/types";
import { MOIS_LABELS } from "@/types";
import { useNovestStore } from "@/lib/store";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const schema = z.object({
  cours: z.coerce.number().min(0, "Le cours doit être positif"),
  dividendeNet: z.coerce.number().min(0, "Le dividende doit être positif"),
  exerciceDividende: z.string().min(1, "Champ requis"),
  tendance6mPct: z.coerce.number(),
  croissanceResultat: z.enum(["oui", "non", "?"]),
  moisDetachement: z.coerce.number().min(0).max(12),
});

type FormInput = z.input<typeof schema>;
type FormValues = z.output<typeof schema>;

export function EditCompanyDialog({
  company,
  open,
  onOpenChange,
}: {
  company: Company | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const updateCompany = useNovestStore((s) => s.updateCompany);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (company) {
      reset({
        cours: company.cours,
        dividendeNet: company.dividendeNet,
        exerciceDividende: company.exerciceDividende,
        tendance6mPct: company.tendance6mPct,
        croissanceResultat: company.croissanceResultat,
        moisDetachement: company.moisDetachement,
      });
    }
  }, [company, reset]);

  if (!company) return null;

  function onSubmit(values: FormValues) {
    if (!company) return;
    updateCompany(company.ticker, values);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            Modifier {company.nom} ({company.ticker})
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="cours">Cours (FCFA)</Label>
              <Input id="cours" type="number" step="1" {...register("cours")} />
              {errors.cours && (
                <p className="text-xs text-negative">{errors.cours.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="dividendeNet">Dividende net/action</Label>
              <Input id="dividendeNet" type="number" step="0.01" {...register("dividendeNet")} />
              {errors.dividendeNet && (
                <p className="text-xs text-negative">{errors.dividendeNet.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="exerciceDividende">Exercice</Label>
              <Input id="exerciceDividende" {...register("exerciceDividende")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tendance6mPct">Tendance 6 mois (%)</Label>
              <Input id="tendance6mPct" type="number" step="0.1" {...register("tendance6mPct")} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Croissance du résultat</Label>
              <Select
                value={watch("croissanceResultat")}
                onValueChange={(v) => setValue("croissanceResultat", v as FormValues["croissanceResultat"])}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="oui">Oui</SelectItem>
                  <SelectItem value="non">Non</SelectItem>
                  <SelectItem value="?">Inconnue</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Mois de détachement</Label>
              <Select
                value={String(watch("moisDetachement") ?? 0)}
                onValueChange={(v) => setValue("moisDetachement", Number(v))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Inconnu</SelectItem>
                  {MOIS_LABELS.map((label, i) => (
                    <SelectItem key={label} value={String(i + 1)}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Annuler
            </Button>
            <Button type="submit" variant="default">
              Enregistrer
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
