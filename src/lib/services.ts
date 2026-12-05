import epoxyImg from "@/assets/service-epoxy.jpg";
import metallicImg from "@/assets/service-metallic-epoxy.jpg";
import polishedImg from "@/assets/service-polished-concrete.jpg";
import warehouseImg from "@/assets/service-warehouse.jpg";
import lobbyImg from "@/assets/hero-lobby.jpg";
import lvpImg from "@/assets/service-lvp.jpg";
import healthImg from "@/assets/gallery-healthcare.jpg";
import rubberImg from "@/assets/service-rubber-sheet.jpg";
import coveImg from "@/assets/service-cove-base.jpg";
import vinylImg from "@/assets/service-vinyl-tile.jpg";
import carpetImg from "@/assets/service-carpet-tile.jpg";
import eduImg from "@/assets/gallery-education.jpg";
import porcelainImg from "@/assets/service-porcelain-tile.jpg";
import quarryImg from "@/assets/service-quarry-tile.jpg";
import retailImg from "@/assets/gallery-retail.jpg";
import hospImg from "@/assets/gallery-hospitality.jpg";
import crewImg from "@/assets/about-crew.jpg";
import levelImg from "@/assets/service-self-leveling.jpg";

export type CategoryKey = "concrete-epoxy" | "resilient-vinyl" | "tile-carpet" | "sectors-repairs";

/** Navigation grouping only (menu and services page). All visible page copy lives in content.ts. */
export type Category = {
  key: CategoryKey;
  letter: string;
  name: string;
  image: string;
};

export type Service = {
  slug: string;
  name: string;
  category: CategoryKey;
  image: string;
};

export const categories: Category[] = [
  { key: "concrete-epoxy", letter: "C", name: "Concrete & Epoxy", image: epoxyImg },
  { key: "resilient-vinyl", letter: "R", name: "Resilient & Vinyl", image: lvpImg },
  { key: "tile-carpet", letter: "T", name: "Tile & Carpet", image: carpetImg },
  { key: "sectors-repairs", letter: "S", name: "Sectors & Repairs", image: warehouseImg },
];

export const services: Service[] = [
  { slug: "commercial-epoxy-flooring", name: "Commercial Epoxy Flooring", category: "concrete-epoxy", image: epoxyImg },
  { slug: "garage-epoxy-flooring", name: "Garage Epoxy Flooring", category: "concrete-epoxy", image: metallicImg },
  { slug: "concrete-floor-polishing", name: "Concrete Floor Polishing", category: "concrete-epoxy", image: polishedImg },
  { slug: "commercial-concrete-sealing", name: "Commercial Concrete Sealing", category: "concrete-epoxy", image: warehouseImg },
  { slug: "metallic-flake-epoxy", name: "Metallic & Flake Epoxy", category: "concrete-epoxy", image: metallicImg },
  { slug: "anti-slip-safety-coatings", name: "Anti-Slip Safety Coatings", category: "concrete-epoxy", image: epoxyImg },
  { slug: "commercial-flooring-installation", name: "Commercial Flooring Installation", category: "resilient-vinyl", image: lobbyImg },
  { slug: "luxury-vinyl-lvt-lvp", name: "Luxury Vinyl (LVT / LVP)", category: "resilient-vinyl", image: lvpImg },
  { slug: "commercial-sheet-vinyl", name: "Commercial Sheet Vinyl", category: "resilient-vinyl", image: healthImg },
  { slug: "commercial-rubber-flooring", name: "Commercial Rubber Flooring", category: "resilient-vinyl", image: rubberImg },
  { slug: "integral-flash-coving", name: "Integral Flash Coving", category: "resilient-vinyl", image: coveImg },
  { slug: "baseboard-moisture-barriers", name: "Baseboard & Moisture Barriers", category: "resilient-vinyl", image: vinylImg },
  { slug: "commercial-carpet-tile", name: "Commercial Carpet Tile", category: "tile-carpet", image: carpetImg },
  { slug: "broadloom-carpet-installation", name: "Broadloom Carpet Installation", category: "tile-carpet", image: eduImg },
  { slug: "ceramic-porcelain-tile", name: "Ceramic & Porcelain Tile", category: "tile-carpet", image: porcelainImg },
  { slug: "commercial-quarry-tile", name: "Commercial Quarry Tile", category: "tile-carpet", image: quarryImg },
  { slug: "entryway-walk-off-systems", name: "Entryway Walk-Off Systems", category: "tile-carpet", image: retailImg },
  { slug: "acoustic-subfloor-systems", name: "Acoustic Subfloor Systems", category: "tile-carpet", image: hospImg },
  { slug: "warehouse-logistics-floors", name: "Warehouse & Logistics Floors", category: "sectors-repairs", image: warehouseImg },
  { slug: "restaurant-kitchen-flooring", name: "Restaurant & Kitchen Flooring", category: "sectors-repairs", image: hospImg },
  { slug: "commercial-flooring-repair", name: "Commercial Flooring Repair", category: "sectors-repairs", image: crewImg },
  { slug: "commercial-floor-replacement", name: "Commercial Floor Replacement", category: "sectors-repairs", image: lobbyImg },
  { slug: "joint-spall-crack-stitching", name: "Joint Spall & Crack Stitching", category: "sectors-repairs", image: polishedImg },
  { slug: "demolition-self-leveling", name: "Demolition & Self-Leveling", category: "sectors-repairs", image: levelImg },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getCategory = (key: CategoryKey) => categories.find((c) => c.key === key)!;
export const servicesIn = (key: CategoryKey) => services.filter((s) => s.category === key);
