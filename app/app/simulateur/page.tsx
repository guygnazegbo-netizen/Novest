import { Suspense } from "react";
import { SimulateurClient } from "@/components/novest/simulateur/SimulateurClient";

export default function SimulateurPage() {
  return (
    <Suspense fallback={null}>
      <SimulateurClient />
    </Suspense>
  );
}
