import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { alleBewegingen, deelnemers, rigSpierId } from "../src/data";
import { RigVoor } from "../src/rigs/RigVoor";
import { ArmZijRig } from "../src/rigs/ArmZijRig";
import { ArmVoorRig } from "../src/rigs/ArmVoorRig";
import { OnderarmRotatieRig } from "../src/rigs/OnderarmRotatieRig";
import { SchouderBovenRig } from "../src/rigs/SchouderBovenRig";
import { onderarmRotatie } from "../src/rigs/geometrie";

const meedoenFlexie = [
  { rigSpierId: "biceps-brachii", rol: "hoofdbeweger" as const },
  { rigSpierId: "brachialis", rol: "hoofdbeweger" as const },
  { rigSpierId: "brachioradialis", rol: "helper" as const },
];

describe("rigs", () => {
  test("ArmZijRig licht precies de gekozen spier uit en tekent oorsprong en aanhechting", () => {
    const { container } = render(<ArmZijRig as="elleboog" hoek={60} uitgelicht="biceps-brachii" meedoen={meedoenFlexie} />);
    expect(container.querySelectorAll('[data-spier="biceps-brachii"][data-uitgelicht="true"]')).toHaveLength(1);
    expect(container.querySelector('[data-spier="brachialis"]')).toHaveAttribute("data-uitgelicht", "false");
    expect(container.querySelector('[data-spier="brachioradialis"]')).toHaveAttribute("data-uitgelicht", "false");
    expect(container.querySelectorAll('[data-uitgelicht="true"]')).toHaveLength(1);
    expect(screen.getByText("oorsprong")).toBeInTheDocument();
    expect(screen.getByText("aanhechting")).toBeInTheDocument();
  });

  test("ArmZijRig: de uitgelichte spier is koraal, de andere grijs", () => {
    const { container } = render(<ArmZijRig as="elleboog" hoek={60} uitgelicht="brachialis" meedoen={meedoenFlexie} />);
    expect(container.querySelector('[data-spier="brachialis"]')).toHaveAttribute("fill", "#D85A30");
    expect(container.querySelector('[data-spier="biceps-brachii"]')).not.toHaveAttribute("fill", "#D85A30");
  });

  test("ArmZijRig volgt de hoek: andere hoek, ander pad", () => {
    const a = render(<ArmZijRig as="schouder" hoek={0} uitgelicht="deltoideus#voorste" meedoen={[{ rigSpierId: "deltoideus#voorste", rol: "hoofdbeweger" }]} />);
    const d0 = a.container.querySelector('[data-spier="deltoideus#voorste"]')!.getAttribute("d");
    a.unmount();
    const b = render(<ArmZijRig as="schouder" hoek={90} uitgelicht="deltoideus#voorste" meedoen={[{ rigSpierId: "deltoideus#voorste", rol: "hoofdbeweger" }]} />);
    expect(b.container.querySelector('[data-spier="deltoideus#voorste"]')!.getAttribute("d")).not.toBe(d0);
  });

  test("ArmVoorRig toont de middelste deltoid", () => {
    const { container } = render(<ArmVoorRig hoek={45} uitgelicht="deltoideus#middelste" meedoen={[{ rigSpierId: "deltoideus#middelste", rol: "hoofdbeweger" }]} />);
    expect(container.querySelectorAll('[data-spier="deltoideus#middelste"][data-uitgelicht="true"]')).toHaveLength(1);
    expect(screen.getByText("oorsprong")).toBeInTheDocument();
  });

  test("OnderarmRotatieRig licht de biceps uit en toont handpalm of handrug", () => {
    const { container, rerender } = render(<OnderarmRotatieRig hoek={0} uitgelicht="biceps-brachii" meedoen={[{ rigSpierId: "biceps-brachii", rol: "hoofdbeweger" }]} />);
    expect(container.querySelectorAll('[data-spier="biceps-brachii"][data-uitgelicht="true"]')).toHaveLength(1);
    expect(screen.getByText("oorsprong")).toBeInTheDocument();
    expect(screen.getByText("aanhechting")).toBeInTheDocument();
    expect(screen.getByText("handrug")).toBeInTheDocument();
    const d0 = container.querySelector('[data-spier="biceps-brachii"]')!.getAttribute("d");
    rerender(<OnderarmRotatieRig hoek={160} uitgelicht="biceps-brachii" meedoen={[{ rigSpierId: "biceps-brachii", rol: "hoofdbeweger" }]} />);
    expect(screen.getByText("handpalm")).toBeInTheDocument();
    expect(container.querySelector('[data-spier="biceps-brachii"]')!.getAttribute("d")).not.toBe(d0);
  });
});

describe("OnderarmRotatieRig: labels", () => {
  test.each([0, 40, 80, 160])("bij %i° staat \"ellepijp\" links van ellepijp en spaakbeen", (hoek) => {
    render(<OnderarmRotatieRig hoek={hoek} uitgelicht="supinator" meedoen={[{ rigSpierId: "supinator", rol: "hoofdbeweger" }]} />);
    const label = screen.getByText("ellepijp");
    const { ulna, radius } = onderarmRotatie(hoek);
    const y = Number(label.getAttribute("y"));
    const radiusX = radius[0].x + ((radius[1].x - radius[0].x) * (y - radius[0].y)) / (radius[1].y - radius[0].y);
    expect(label).toHaveAttribute("text-anchor", "end");
    expect(Number(label.getAttribute("x"))).toBeLessThanOrEqual(Math.min(ulna[0].x, radiusX) - 10);
  });
});

const gevallen = alleBewegingen.flatMap((b) =>
  deelnemers(b.id).map((d) => ({ naam: `${b.id} / ${rigSpierId(d.spier.id, d.deelId)}`, b, id: rigSpierId(d.spier.id, d.deelId) })),
);

describe("RigVoor: elke beweging en elke deelnemer", () => {
  test.each(gevallen)("$naam", ({ b, id }) => {
    const meedoen = deelnemers(b.id).map((d) => ({ rigSpierId: rigSpierId(d.spier.id, d.deelId), rol: d.rol }));
    const hoek = (b.bereik[0] + b.bereik[1]) / 2;
    const { container } = render(<RigVoor rig={b.rig} hoek={hoek} uitgelicht={id} meedoen={meedoen} />);
    const uit = container.querySelectorAll('[data-uitgelicht="true"]');
    expect(uit).toHaveLength(1);
    expect(uit[0]).toHaveAttribute("data-spier", id);
    expect(screen.getByText("oorsprong")).toBeInTheDocument();
    expect(screen.getByText("aanhechting")).toBeInTheDocument();
  });

  test("schouderblad-rig: voorkant-spieren gestippeld en aria-label met de echte hoek", () => {
    const { container } = render(
      <RigVoor rig="schouderblad-rotatie" hoek={60} uitgelicht="serratus-anterior" meedoen={[{ rigSpierId: "serratus-anterior", rol: "hoofdbeweger" }]} />,
    );
    expect(container.querySelector('[data-spier="serratus-anterior"]')).toHaveAttribute("stroke-dasharray");
    // De legenda staat linksboven, links van de wervelkolom (x = 150), en niet tussen de ankerlabels.
    const voorkant = screen.getByText("(voorkant)");
    expect(Number(voorkant.getAttribute("x"))).toBeLessThan(100);
    expect(Number(voorkant.getAttribute("y"))).toBeLessThan(40);
    expect(container.querySelector("svg")!.getAttribute("aria-label")).toMatch(/^Rug van achteren.*60°/);
  });

  test("schouderblad-rig: legenda alleen bij een voorkant-spier", () => {
    const een = render(<RigVoor rig="schouderblad-elevatie" hoek={0} uitgelicht="pectoralis-minor" meedoen={[]} />);
    expect(screen.getByText("(voorkant)")).toBeInTheDocument();
    een.unmount();
    render(<RigVoor rig="schouderblad-elevatie" hoek={0} uitgelicht="levator-scapulae" meedoen={[]} />);
    expect(screen.queryByText("(voorkant)")).toBeNull();
  });

  test("schouder-boven-rig: label en aria-label", () => {
    const { container } = render(<RigVoor rig="schouder-boven-rotatie" hoek={30} uitgelicht="infraspinatus" meedoen={[]} />);
    expect(screen.getByText("voren ↓")).toBeInTheDocument();
    expect(container.querySelector("svg")!.getAttribute("aria-label")).toMatch(/^Schouder van boven/);
  });
});

describe("schouder-boven-rig horizontaal: de arm vult de tekening", () => {
  const eindpunten = (hoek: number) => {
    const { container, unmount } = render(<SchouderBovenRig as="horizontaal" hoek={hoek} uitgelicht="pectoralis-major#clavicularis" meedoen={[]} />);
    const p = [...container.querySelectorAll("line")].flatMap((l) => [
      { x: Number(l.getAttribute("x1")), y: Number(l.getAttribute("y1")) },
      { x: Number(l.getAttribute("x2")), y: Number(l.getAttribute("y2")) },
    ]);
    unmount();
    return p;
  };

  test.each([-20, 0, 60, 90, 110])("hoek %i° blijft binnen de viewBox (320×260)", (hoek) => {
    for (const p of eindpunten(hoek)) {
      expect(p.x).toBeGreaterThanOrEqual(8);
      expect(p.x).toBeLessThanOrEqual(312);
      expect(p.y).toBeGreaterThanOrEqual(8);
      expect(p.y).toBeLessThanOrEqual(252);
    }
  });

  test("bij 90° reikt de hand tot in het onderste kwart en bij -20° blijft hij onder de rand", () => {
    expect(Math.max(...eindpunten(90).map((p) => p.y))).toBeGreaterThan(195);
    expect(Math.min(...eindpunten(-20).map((p) => p.y))).toBeGreaterThan(10);
  });
});
