import skylineImg from "@/assets/vancouver-skyline.jpg";
import towncentreImg from "@/assets/area-towncentre.jpg";
import heritageImg from "@/assets/area-heritage.jpg";
import porcelainImg from "@/assets/service-porcelain-tile.jpg";
import hospImg from "@/assets/gallery-hospitality.jpg";
import retailImg from "@/assets/gallery-retail.jpg";
import eduImg from "@/assets/gallery-education.jpg";
import warehouseImg from "@/assets/service-warehouse.jpg";
import crewImg from "@/assets/about-crew.jpg";

export type Area = {
  slug: string;
  name: string;
  hq?: boolean;
  image: string;
};

export const areas: Area[] = [
  { slug: "vancouver", name: "Vancouver", hq: true, image: skylineImg },
  { slug: "delta", name: "Delta", image: warehouseImg },
  { slug: "surrey", name: "Surrey", image: towncentreImg },
  { slug: "burnaby", name: "Burnaby", image: towncentreImg },
  { slug: "langley", name: "Langley", image: retailImg },
  { slug: "richmond", name: "Richmond", image: porcelainImg },
  { slug: "coquitlam", name: "Coquitlam", image: eduImg },
  { slug: "port-moody", name: "Port Moody", image: heritageImg },
  { slug: "white-rock", name: "White Rock", image: hospImg },
  { slug: "maple-ridge", name: "Maple Ridge", image: eduImg },
  { slug: "bowen-island", name: "Bowen Island", image: crewImg },
  { slug: "pitt-meadows", name: "Pitt Meadows", image: warehouseImg },
  { slug: "port-coquitlam", name: "Port Coquitlam", image: warehouseImg },
  { slug: "new-westminster", name: "New Westminster", image: crewImg },
  { slug: "north-vancouver", name: "North Vancouver", image: skylineImg },
  { slug: "tsawwassen", name: "Tsawwassen", image: retailImg },
  { slug: "cloverdale", name: "Cloverdale", image: heritageImg },
  { slug: "walnut-grove", name: "Walnut Grove", image: eduImg },
  { slug: "north-delta", name: "North Delta", image: towncentreImg },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
