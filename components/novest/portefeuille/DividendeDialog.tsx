"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CoinsIcon } from "lucide-react";
import { useNovestStore } from "@/lib/store";
import { computePositions } from "@/lib/calculations";
import { todayISO } from "@/lib/format";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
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
  ticker: z.string().min(1, "Choisissez une société"),
  date: z.string().min(1, "Date requise"),
  montantParAction: z.coerce.number().positive("Le montant doit être positif"),
  qty: z.coerce.number().positive("La quantité doit être positive"),
});

type FormInput = z.input<typeof schema>;
type FormValues = z.output<typeof schema>;

export function DividendeDialog() {
  const [open, setOpen] = useState(false);
  const getCatalogue = useNovestStore((s) => s.getCatalogue);
  const catalogue = getCatalogue();
  const addDividende = useNovestStore((s) => s.addDividende);
  const transactions = useNovestStore((s) => s.transactions);
  const dividendesRecus = useNovestStore((s) => s.dividendesRecus);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { ticker: "", date: todayISO(), montantParAction: undefined, qty: undefined },
  });

  const selectedTicker = watch("ticker");

  useEffect(() => {
    if (!selectedTicker) return;
    const company = catalogue.find((c) => c.ticker === selectedTicker);
    if (company) setValue("montantParAction", company.dividendeNet);
    const positions = computePositions(transactions, dividendesRecus, catalogue);
    const pos = positions.find((p) => p.ticker === selectedTicker);
    if (pos) setValue("qty", pos.qty);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTicker]);

  function onSubmit(values: FormValues) {
    addDividende(values);
    reset({ ticker: "", date: todayISO(), montantParAction: undefined, qty: undefined });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <CoinsIcon className="h-4 w-4" />
          Dividende reçu
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Ajouter un dividende reçu</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label>Société</Label>
            <Select value={watch("ticker")} onValueChange={(v) => setValue("ticker", v)}>
              <SelectTrigger>
                <SelectValue placeholder="Choisir une société" />
              </SelectTrigger>
              <SelectContent>
                {catalogue.map((c) => (
                  <SelectItem key={c.ticker} value={c.ticker}>
                    {c.nom} ({c.ticker})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.ticker && <p className="text-xs text-negative">{errors.ticker.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="date">Date</Label>
            <Input id="date" type="date" {...register("date")} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="montantParAction">Montant net / action</Label>
              <Input id="montantParAction" type="number" step="0.01" {...register("montantParAction")} />
              {errors.montantParAction && (
                <p className="text-xs text-negative">{errors.montantParAction.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="qty">Quantité</Label>
              <Input id="qty" type="number" step="1" {...register("qty")} />
              {errors.qty && <p className="text-xs text-negative">{errors.qty.message}</p>}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Annuler
            </Button>
            <Button type="submit">Ajouter</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
