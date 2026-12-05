import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { areas, categories, navLinks, services, servicesIn } from "@/lib/site";
import { areaCopy, serviceCopy } from "@/lib/content";
import { areaSlugs as areaSlugMap, areaUrl, resolvePage, serviceSlugs, serviceUrl } from "@/lib/urls";

const router = () => createRouter({ routeTree, context: { queryClient: new QueryClient() } });
const leaf = (path: string) => router().matchRoutes(path).at(-1)?.routeId;

describe("Site pages", () => {
  it.each(["/services", "/service-areas", "/contact", "/about"])("has a page at %s", (path) => {
    expect(leaf(path)).not.toBe(rootRouteId);
  });

  it("has no gallery page", () => {
    expect(resolvePage("gallery")).toBeNull();
    expect(navLinks.map((l) => l.to)).not.toContain("/gallery");
  });
});

describe("Services", () => {
  it("lists the 24 services in 4 groups of 6", () => {
    expect(services).toHaveLength(24);
    expect(categories.map((c) => c.name)).toEqual(["Concrete & Epoxy", "Resilient & Vinyl", "Tile & Carpet", "Sectors & Repairs"]);
    categories.forEach((c) => expect(servicesIn(c.key)).toHaveLength(6));
  });

  it("gives every service its own page and unique address", () => {
    expect(new Set(services.map((s) => s.slug)).size).toBe(24);
    expect(new Set(Object.values(serviceSlugs)).size).toBe(24);
    services.forEach((s) => {
      expect(serviceUrl(s.slug)).toMatch(/^\/commercial-[a-z0-9-]+-vancouver$/);
      expect(resolvePage(serviceSlugs[s.slug]!)).toMatchObject({ kind: "service" });
      expect(leaf(serviceUrl(s.slug))).toBe("/$slug");
    });
  });
});

describe("Service areas", () => {
  it("covers the 19 Greater Vancouver areas with Vancouver as HQ", () => {
    expect(areas.map((a) => a.name)).toEqual(["Vancouver", "Delta", "Surrey", "Burnaby", "Langley", "Richmond", "Coquitlam", "Port Moody", "White Rock", "Maple Ridge", "Bowen Island", "Pitt Meadows", "Port Coquitlam", "New Westminster", "North Vancouver", "Tsawwassen", "Cloverdale", "Walnut Grove", "North Delta"]);
    expect(areas.filter((a) => a.hq).map((a) => a.name)).toEqual(["Vancouver"]);
  });

  it("keeps the South Vancouver head-office address", () => {
    expect(areaUrl("vancouver")).toBe("/commercial-flooring-contractor-south-vancouver");
  });

  it("gives every area its own page and address", () => {
    areas.forEach((a) => {
      expect(areaUrl(a.slug)).toMatch(/^\/commercial-flooring-contractor-[a-z0-9-]+$/);
      expect(resolvePage(areaSlugMap[a.slug]!)).toMatchObject({ kind: "area" });
      expect(leaf(areaUrl(a.slug))).toBe("/$slug");
    });
  });
});

describe("Page copy", () => {
  it("has document copy (H1, meta title, meta description, body) for every service and area page", () => {
    [...services.map((s) => serviceCopy[s.slug]), ...areas.map((a) => areaCopy[a.slug])].forEach((c) => {
      expect(c).toBeTruthy();
      expect(c!.h1 && c!.title && c!.description).toBeTruthy();
      expect(c!.body).toHaveLength(1);
    });
  });
});
