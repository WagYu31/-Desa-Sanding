import React from "react";
import { ThreeDepthHero } from "@/components/three-depth-hero";
import {
  ApbdesVaultSection,
  CivicVelocityRibbon,
  HarmonisManifestoSection,
  LayananInteractiveDock,
  StickyDepthShowcase,
  WartaEditorialSection,
} from "@/components/home-interactive";

export default function HomePage() {
  return (
    <>
      <ThreeDepthHero />
      <CivicVelocityRibbon />
      <HarmonisManifestoSection />
      <StickyDepthShowcase />
      <ApbdesVaultSection />
      <LayananInteractiveDock />
      <WartaEditorialSection />
    </>
  );
}
