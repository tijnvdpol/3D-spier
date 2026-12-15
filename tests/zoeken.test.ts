import { describe, expect, test } from "vitest";
import { zoek } from "../src/data/zoeken";

const spierIds = (term: string) => zoek(term).flatMap((r) => (r.soort === "spier" ? [r.spierId] : []));

describe("zoek", () => {
  test("bijnaam lats vindt de latissimus dorsi", () => {
    expect(zoek("lats")[0]).toMatchObject({ soort: "spier", spierId: "latissimus-dorsi" });
  });
  test("rotator cuff geeft de vier spieren van de manchet", () => {
    expect([...spierIds("rotator cuff")].sort()).toEqual(["infraspinatus", "subscapularis", "supraspinatus", "teres-minor"]);
  });
  test("diakritische tekens, hoofdletters en spaties tellen niet mee", () => {
    expect(zoek("  Deltoïdeus ")[0]).toMatchObject({ spierId: "deltoideus" });
  });
  test("borstspier begint met pectoralis major", () => {
    expect(zoek("borstspier")[0]).toMatchObject({ spierId: "pectoralis-major" });
  });
  test("niet-uitgewerkte spier komt als naam terug", () => {
    expect(zoek("temporalis")).toContainEqual({ soort: "naam", basisNaam: "Temporalis muscle", latijn: "Musculus temporalis" });
  });
  test("delen van een uitgewerkte spier zijn geen aparte naamresultaten", () => {
    const namen = zoek("trapezius").filter((r) => r.soort === "naam");
    expect(namen).not.toContainEqual(expect.objectContaining({ basisNaam: "Descending part of trapezius muscle" }));
  });
  test("TA-naam van een mesh van een uitgewerkte spier vindt die spier", () => {
    expect(zoek("rhomboideus")[0]).toMatchObject({ soort: "spier", spierId: "rhomboidei" });
    expect(zoek("musculus rhomboideus major")[0]).toMatchObject({ soort: "spier", spierId: "rhomboidei" });
    expect(zoek("deltoidei")[0]).toMatchObject({ soort: "spier", spierId: "deltoideus" });
  });
  test("naam van een deel (pars …) vindt de spier", () => {
    expect(spierIds("pars descendens")).toContain("trapezius");
    expect(spierIds("pars clavicularis")).toEqual(expect.arrayContaining(["pectoralis-major", "deltoideus"]));
  });
  test("korte termen geven niets en het aantal is begrensd", () => {
    expect(zoek("t")).toEqual([]);
    expect(zoek("")).toEqual([]);
    expect(zoek("muscle").length).toBeLessThanOrEqual(8);
  });
});
