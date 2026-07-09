import { Hero } from "@/components/novest/landing/Hero";
import { TrustBar } from "@/components/novest/landing/TrustBar";
import { Features } from "@/components/novest/landing/Features";
import { HowItWorks } from "@/components/novest/landing/HowItWorks";
import { LearnPreview } from "@/components/novest/landing/LearnPreview";
import { SignalShowcase } from "@/components/novest/landing/SignalShowcase";
import { FinalCta } from "@/components/novest/landing/FinalCta";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Features />
      <HowItWorks />
      <LearnPreview />
      <SignalShowcase />
      <FinalCta />
    </>
  );
}
