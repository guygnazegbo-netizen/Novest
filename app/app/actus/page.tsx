import { Suspense } from "react";
import { ActusClient } from "@/components/novest/actus/ActusClient";

export default function ActusPage() {
  return (
    <Suspense fallback={null}>
      <ActusClient />
    </Suspense>
  );
}
