import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { businessTypes } from "@/content/businessTypes";
import { features, getFeatureBySlug } from "@/content/features";
import { faqItems, plans } from "@/content/pricing";
import { getShot, shotNames } from "@/content/shots";
import { suiteItems, suitePlatforms } from "@/content/suite";

const sitemap = readFileSync(resolve(__dirname, "../../public/sitemap.xml"), "utf8");

describe("contenido del landing", () => {
  it("cada función tiene un slug único", () => {
    const slugs = features.map((feature) => feature.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("el sitemap lista todas las funciones y ninguna que ya no exista", () => {
    const listed = [...sitemap.matchAll(/\/funciones\/([a-z0-9-]+)</g)].map((match) => match[1]).sort();
    expect(listed).toEqual(features.map((feature) => feature.slug).sort());
  });

  it("toda captura declarada tiene sus tres archivos", () => {
    for (const name of shotNames) {
      const shot = getShot(name);
      expect(shot.avif).toBeTruthy();
      expect(shot.avifSmall).toBeTruthy();
      expect(shot.jpg).toBeTruthy();
    }
  });

  it("cada tipo de negocio enlaza a una función que existe y usa una captura declarada", () => {
    for (const type of businessTypes) {
      expect(getFeatureBySlug(type.slug), type.id).toBeTruthy();
      expect(shotNames).toContain(type.image);
    }
  });

  it("cada pieza del paquete enlaza a una función que existe", () => {
    for (const item of suiteItems) expect(getFeatureBySlug(item.slug), item.slug).toBeTruthy();
  });

  it("los textos visibles no usan la raya (guion largo)", () => {
    const texts = [
      ...features.flatMap((feature) => [
        feature.title,
        feature.shortTitle,
        feature.shortDescription,
        feature.description,
        feature.alt,
        ...feature.bullets,
        ...feature.highlights,
      ]),
      ...faqItems.flatMap((item) => [item.question, item.answer]),
      ...plans.flatMap((plan) => [plan.audience, plan.copy, ...plan.summary, ...plan.details]),
      ...businessTypes.flatMap((type) => [type.label, type.title, type.description, type.alt, ...type.points]),
      ...suiteItems.flatMap((item) => [item.title, item.text]),
      suitePlatforms,
    ];
    expect(texts.filter((text) => text.includes("—"))).toEqual([]);
  });
});
