import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { MembershipStrip } from "@/components/sections/MembershipStrip";
import { ValueProps } from "@/components/sections/ValueProps";
import { Authority } from "@/components/sections/Authority";
import { FeaturedProcedures } from "@/components/sections/FeaturedProcedures";
import { OfficeShowcase } from "@/components/sections/OfficeShowcase";
// import { Press } from "@/components/sections/Press"; // hidden until first brand push
import { SocialProof } from "@/components/sections/SocialProof";
import { LeadFormSection } from "@/components/sections/LeadFormSection";
import { Faq } from "@/components/sections/Faq";
import { Locations } from "@/components/sections/Locations";
import { FinalCta } from "@/components/sections/FinalCta";

/**
 * Single-purpose conversion landing page. Sections are conversion-ordered:
 * trust above the fold → proof → featured procedures → social proof → the
 * lead form (primary conversion) → objection handling → locations → final CTA.
 *
 * VARIANT TEMPLATE: to build a per-procedure LP (e.g. /rhinoplasty), copy this
 * composition into app/(variants)/[slug]/page.tsx and pass procedure props to
 * <Hero> and <ResultsGallery> (see procedures-config.ts). The conversion +
 * tracking layer stays identical and procedure-free in any payload.
 */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MembershipStrip />
        <ValueProps />
        <Authority />
        <FeaturedProcedures />
        <OfficeShowcase />
        {/* <Press /> — hidden until first brand push */}
        <SocialProof />
        <LeadFormSection />
        <Faq />
        <Locations />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
