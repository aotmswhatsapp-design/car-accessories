export type ServiceLink = {
  index: string;
  label: string;
  category: string;
  href: string;
};

/**
 * The eight service categories, in the same order as the Services wall on the
 * home page. Shared by the navbar (desktop dropdown and mobile sub-list) so the
 * two never drift apart.
 */
export const serviceLinks: ServiceLink[] = [
  { index: "01", label: "Paint Protection Film", category: "Protection", href: "/services/paint-protection-film" },
  { index: "02", label: "Ceramic Coating", category: "Detailing", href: "/services/ceramic-coating" },
  { index: "03", label: "Alloy Wheels & Tyres", category: "Wheel & Tyre", href: "/services/alloy-wheels-tyres" },
  { index: "04", label: "4x4 Modification", category: "Off-Road", href: "/services/4x4-modification" },
  { index: "05", label: "Interior Upgrades", category: "Comfort", href: "/services/interior-upgrades" },
  { index: "06", label: "Car Accessories", category: "Accessories", href: "/services/car-accessories" },
  { index: "07", label: "Thar Mods", category: "Custom Builds", href: "/services/thar-mods" },
  { index: "08", label: "Sound Proofing", category: "Acoustics", href: "/services/sound-proofing" },
];
