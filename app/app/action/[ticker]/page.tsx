import { notFound } from "next/navigation";
import { CATALOGUE_BRVM } from "@/lib/data/catalogue";
import { ActionFicheClient } from "@/components/novest/action/ActionFicheClient";

export function generateStaticParams() {
  return CATALOGUE_BRVM.map((c) => ({ ticker: c.ticker }));
}

export default async function ActionFichePage({
  params,
}: {
  params: Promise<{ ticker: string }>;
}) {
  const { ticker } = await params;
  const exists = CATALOGUE_BRVM.some((c) => c.ticker === ticker.toUpperCase());
  if (!exists) notFound();

  return <ActionFicheClient ticker={ticker.toUpperCase()} />;
}
