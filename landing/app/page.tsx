import { Automation } from "@/components/Automation";
import { ChannelStrip } from "@/components/ChannelStrip";
import { CtaBand, Footer } from "@/components/Closing";
import { Copilot } from "@/components/Copilot";
import { DeploySection } from "@/components/DeploySection";
import { Header } from "@/components/Header";
import { HelpCenter } from "@/components/HelpCenter";
import { Hero } from "@/components/Hero";
import { Omnichannel } from "@/components/Omnichannel";
import { Productivity } from "@/components/Productivity";

/**
 * Chatura landing page — eight sections:
 * 1 Hero · 2 Channels strip · 3 Copilot · 4 Productivity band ·
 * 5 Omnichannel · 6 Macros/Automations/Multilingual · 7 Deploy anywhere ·
 * 8 Help Center — followed by the closing CTA and footer.
 * Screenshots in landing/public/shots are real captures of the Chatura app.
 */
export default function LandingPage() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <ChannelStrip />
        <Copilot />
        <Productivity />
        <Omnichannel />
        <Automation />
        <DeploySection />
        <HelpCenter />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
