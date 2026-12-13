import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { alleBewegingen, deelnemers, rigSpierId } from "../src/data";
import { RigVoor } from "../src/rigs/RigVoor";
import { ArmZijRig } from "../src/rigs/ArmZijRig";
import { ArmVoorRig } from "../src/rigs/ArmVoorRig";
import { OnderarmRotatieRig } from "../src/rigs/OnderarmRotatieRig";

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
    expect(screen.getByText("(voorkant)")).toBeInTheDocument();
    expect(container.querySelector("svg")!.getAttribute("aria-label")).toMatch(/^Rug van achteren.*60°/);
  });

  test("schouder-boven-rig: label en aria-label", () => {
    const { container } = render(<RigVoor rig="schouder-boven-rotatie" hoek={30} uitgelicht="infraspinatus" meedoen={[]} />);
    expect(screen.getByText("voren ↓")).toBeInTheDocument();
    expect(container.querySelector("svg")!.getAttribute("aria-label")).toMatch(/^Schouder van boven/);
  });
});
