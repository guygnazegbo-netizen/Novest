import { MarketingNavbar } from "@/components/novest/landing/MarketingNavbar";
import { MarketingFooter } from "@/components/novest/landing/MarketingFooter";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <MarketingNavbar />
      <main className="flex-1">{children}</main>
      <MarketingFooter />
    </div>
  );
}
