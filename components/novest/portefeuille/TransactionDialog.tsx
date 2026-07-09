"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNovestStore } from "@/lib/store";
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
import { Plus } from "lucide-react";

const schema = z.object({
  ticker: z.string().min(1, "Choisissez une société"),
  type: z.enum(["achat", "vente"]),
  date: z.string().min(1, "Date requise"),
  qty: z.coerce.number().positive("La quantité doit être positive"),
  price: z.coerce.number().positive("Le prix doit être positif"),
  frais: z.coerce.number().min(0, "Les frais doivent être positifs ou nuls"),
});

type FormInput = z.input<typeof schema>;
type FormValues = z.output<typeof schema>;

export function TransactionDialog() {
  const [open, setOpen] = useState(false);
  const getCatalogue = useNovestStore((s) => s.getCatalogue);
  const catalogue = getCatalogue();
  const addTransaction = useNovestStore((s) => s.addTransaction);
  const fraisCourtageDefaut = useNovestStore((s) => s.params.fraisCourtageDefaut);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, dirtyFields },
  } = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      ticker: "",
      type: "achat",
      date: todayISO(),
      qty: undefined,
      price: undefined,
      frais: 0,
    },
  });

  const qty = watch("qty");
  const price = watch("price");

  useEffect(() => {
    if (dirtyFields.frais) return;
    const q = Number(qty);
    const p = Number(price);
    if (q > 0 && p > 0) {
      setValue("frais", Math.round((q * p * fraisCourtageDefaut) / 100));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qty, price, fraisCourtageDefaut]);

  function onSubmit(values: FormValues) {
    addTransaction(values);
    reset({
      ticker: "",
      type: "achat",
      date: todayISO(),
      qty: undefined,
      price: undefined,
      frais: 0,
    });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="action">
          <Plus className="h-4 w-4" />
          Transaction
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Ajouter une transaction</DialogTitle>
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

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Sens</Label>
              <Select value={watch("type")} onValueChange={(v) => setValue("type", v as "achat" | "vente")}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="achat">Achat</SelectItem>
                  <SelectItem value="vente">Vente</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" {...register("date")} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="qty">Quantité</Label>
              <Input id="qty" type="number" step="1" {...register("qty")} />
              {errors.qty && <p className="text-xs text-negative">{errors.qty.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="price">Prix / action (FCFA)</Label>
              <Input id="price" type="number" step="1" {...register("price")} />
              {errors.price && <p className="text-xs text-negative">{errors.price.message}</p>}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="frais">Frais SGI (FCFA)</Label>
            <Input id="frais" type="number" step="1" {...register("frais")} />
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
