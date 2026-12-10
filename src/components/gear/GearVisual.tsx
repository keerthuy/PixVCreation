"use client";

import React from "react";
import Image from "next/image";
import { GearItem } from "@/data/content";
import { SonyA7IV } from "./SonyA7IV";
import { Sigma85mm } from "./Sigma85mm";
import { Sigma28105mm } from "./Sigma28105mm";
import { DjiRs4 } from "./DjiRs4";
import { DjiMini5Pro } from "./DjiMini5Pro";

interface GearVisualProps {
  item: GearItem;
  animated?: "motion" | "none";
  className?: string;
}

export function GearVisual({
  item,
  animated = "motion",
  className = "w-full h-full",
}: GearVisualProps) {
  if (item.image) {
    return (
      <Image
        src={item.image}
        alt={item.name}
        width={640}
        height={440}
        className={`object-contain ${className}`}
      />
    );
  }

  switch (item.id) {
    case "sony-a7-iv":
      return <SonyA7IV animated={animated} className={className} />;
    case "sigma-85mm":
      return <Sigma85mm animated={animated} className={className} />;
    case "sigma-28-105mm":
      return <Sigma28105mm animated={animated} className={className} />;
    case "dji-rs-4":
      return <DjiRs4 animated={animated} className={className} />;
    case "dji-mini-5-pro":
      return <DjiMini5Pro animated={animated} className={className} />;
  }
}
