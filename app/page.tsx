import { NoiseTexture } from "./components/NoiseTexture";
import { Hero } from "./components/Hero";
import { Problem } from "./components/Problem";
import { HowItWorks } from "./components/HowItWorks";
import { WhoItsFor } from "./components/WhoItsFor";
import { TenantBenefit } from "./components/TenantBenefit";
import { LiveDemo } from "./components/LiveDemo";
import { WhyDory } from "./components/WhyDory";
import { FAQ } from "./components/FAQ";
import { Waitlist } from "./components/Waitlist";
import { Footer } from "./components/Footer";

function GradientLine() {
  return <div className="gradient-line mx-auto max-w-5xl" />;
}

export default function Home() {
  return (
    <>
      <NoiseTexture />
      <Hero />
      <GradientLine />
      <Problem />
      <HowItWorks />
      <GradientLine />
      <WhoItsFor />
      <TenantBenefit />
      <GradientLine />
      <LiveDemo />
      <WhyDory />
      <GradientLine />
      <FAQ />
      <Waitlist />
      <Footer />
    </>
  );
}
