import installers from "@/assets/commercial-flooring-installers-vancouver.webp";
import lobby from "@/assets/commercial-lobby-polished-concrete-floor.webp";
import towncentre from "@/assets/coquitlam-town-centre-high-rise-towers.webp";
import epoxy from "@/assets/epoxy-floor-coating-industrial-corridor.webp";
import gastown from "@/assets/gastown-heritage-district-vancouver.webp";
import healthcare from "@/assets/healthcare-clinic-vinyl-flooring.webp";
import metallic from "@/assets/metallic-epoxy-flooring-swirl.webp";
import carpetTile from "@/assets/office-carpet-tile-flooring.webp";
import lvp from "@/assets/office-luxury-vinyl-plank-flooring.webp";
import polished from "@/assets/polished-concrete-floor-commercial.webp";
import porcelainLobby from "@/assets/porcelain-tile-flooring-office-lobby.webp";
import quarry from "@/assets/quarry-tile-commercial-kitchen-floor.webp";
import restaurant from "@/assets/restaurant-herringbone-lvp-flooring.webp";
import retail from "@/assets/retail-store-porcelain-tile-flooring.webp";
import coveBase from "@/assets/rubber-cove-base-installation.webp";
import rubberGym from "@/assets/rubber-flooring-gym-corridor.webp";
import school from "@/assets/school-library-carpet-tile-flooring.webp";
import selfLevel from "@/assets/self-leveling-concrete-subfloor.webp";
import skyline from "@/assets/vancouver-skyline-bc.webp";
import vinylTile from "@/assets/vinyl-tile-flooring-corridor.webp";
import warehouse from "@/assets/warehouse-epoxy-floor-coating.webp";

/**
 * One keyword-relevant, descriptive alt text per local image. Several services/areas reuse the same
 * photo, so components prefix this with the page subject via `altFor()` to keep each alt unique and on-topic.
 */
const descriptions: [string, string][] = [
  [installers, "Ironclad installers laying plank flooring in a Vancouver commercial office"],
  [lobby, "polished concrete commercial lobby floor"],
  [towncentre, "high-rise towers and town centre skyline"],
  [epoxy, "glossy epoxy floor coating with safety lines in an industrial corridor"],
  [gastown, "Gastown Steam Clock and heritage buildings in Vancouver"],
  [healthcare, "seamless vinyl flooring and cove base in a healthcare clinic"],
  [metallic, "metallic epoxy floor with marbled swirl finish"],
  [carpetTile, "modular carpet tile flooring in an office meeting room"],
  [lvp, "luxury vinyl plank flooring in an open-plan office"],
  [polished, "polished concrete floor in a commercial interior"],
  [porcelainLobby, "large-format porcelain tile flooring in an office lobby"],
  [quarry, "red quarry tile flooring in a commercial restaurant kitchen"],
  [restaurant, "herringbone luxury vinyl plank flooring in a restaurant dining room"],
  [retail, "porcelain tile flooring in a retail clothing store"],
  [coveBase, "installer fitting rubber cove base along a commercial wall"],
  [rubberGym, "rubber flooring in a commercial gym corridor"],
  [school, "carpet tile flooring in a school library"],
  [selfLevel, "installer spreading self-leveling underlayment over a concrete subfloor"],
  [skyline, "Vancouver skyline and North Shore mountains at dusk"],
  [vinylTile, "vinyl composition tile flooring in a bright commercial corridor"],
  [warehouse, "epoxy-coated warehouse floor with racking and forklift aisles"],
];

const base = new Map(descriptions);

/** Alt text for an imported image. With `subject`, returns "subject: description" (e.g. "Commercial Epoxy Flooring in Vancouver, BC: glossy epoxy ..."). */
export function altFor(src: string, subject?: string): string {
  const d = base.get(src) ?? "commercial flooring by Ironclad Commercial Floors";
  return subject ? `${subject}: ${d}` : d.charAt(0).toUpperCase() + d.slice(1);
}
