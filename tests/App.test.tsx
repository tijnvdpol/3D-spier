import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";

// jsdom heeft geen WebGL: vervang het 3D-lichaam door knoppen die een klik op een mesh nabootsen.
vi.mock("../src/componenten/Lichaam3D", () => ({
  Lichaam3D: ({
    onKlik,
    geselecteerd,
    doorzichtig,
    focus,
  }: {
    onKlik: (z: string) => void;
    geselecteerd: Set<string>;
    doorzichtig: Set<string>;
    focus: { basisnamen: string[]; volgnummer: number } | null;
  }) => (
    <div
      data-testid="lichaam"
      data-geselecteerd={[...geselecteerd].sort().join("|")}
      data-doorzichtig={[...doorzichtig].sort().join("|")}
      data-focus={focus?.basisnamen.join("|") ?? ""}
      data-focus-nr={focus?.volgnummer ?? 0}
    >
      {["Temporalis muscle.l", "Acromial part of deltoid muscle.r", "Brachialis muscle.l"].map((z) => (
        <button key={z} onClick={() => onKlik(z)}>3D: {z}</button>
      ))}
    </div>
  ),
}));

import App from "../src/App";

const lijst = () => screen.getByRole("navigation", { name: "Spieren" });
const kiesInLijst = (naam: RegExp) => fireEvent.click(within(lijst()).getByRole("button", { name: naam }));
const bewegingen = () => screen.getByRole("list", { name: "Bewegingen" });
const uitgelicht = () => [...document.querySelectorAll('[data-uitgelicht="true"]')].map((e) => e.getAttribute("data-spier"));

describe("App", () => {
  test("bronvermelding is altijd zichtbaar en zonder selectie staat de uitnodiging er", () => {
    render(<App />);
    expect(screen.getByText("Bron: Z-Anatomy – CC BY-SA 4.0")).toBeInTheDocument();
    expect(screen.getByText("Klik op een spier om te zien wat hij doet")).toBeInTheDocument();
  });

  test("van spier wisselen terwijl een animatie speelt", () => {
    render(<App />);
    kiesInLijst(/^Musculus biceps brachii/);
    fireEvent.click(within(bewegingen()).getByRole("button", { name: /onderarm naar buiten draaien/ }));
    expect(uitgelicht()).toEqual(["biceps-brachii"]);
    expect(screen.getByRole("img")).toHaveAccessibleName(/^Onderarm van voren/);

    kiesInLijst(/^Musculus triceps brachii/);
    expect(within(bewegingen()).getByRole("button", { name: /elleboog strekken/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByLabelText("Hoek")).toHaveValue("140");
    expect(document.querySelector('[data-spier="biceps-brachii"][data-uitgelicht="true"]')).toBeNull();
    expect(uitgelicht()).toEqual(["triceps-brachii"]);
    expect(screen.getByTestId("lichaam").dataset.geselecteerd).toBe(
      "Lateral head of triceps brachii|Long head of triceps brachii|Medial head of triceps brachii",
    );
  });

  test("deltoideus: 'arm zijwaarts heffen' licht het middelste deel uit", () => {
    render(<App />);
    kiesInLijst(/^Musculus deltoideus/);
    fireEvent.click(within(bewegingen()).getByRole("button", { name: /arm zijwaarts heffen.*middelste deel/ }));
    expect(uitgelicht()).toEqual(["deltoideus#middelste"]);
  });

  test("klik in 3D op een deel kiest meteen de eerste rol van dat deel", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "3D: Acromial part of deltoid muscle.r" }));
    expect(screen.getByRole("heading", { level: 2, name: "Musculus deltoideus" })).toBeInTheDocument();
    expect(uitgelicht()).toEqual(["deltoideus#middelste"]);
    expect(within(lijst()).getByRole("button", { name: /^Musculus deltoideus/ })).toHaveAttribute("aria-pressed", "true");
  });

  test("klik in 3D op een spier zonder uitwerking", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "3D: Brachialis muscle.l" }));
    expect(screen.getByRole("heading", { level: 2, name: "Musculus brachialis" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "3D: Temporalis muscle.l" }));
    expect(screen.getByText("Nog niet uitgewerkt")).toBeInTheDocument();
    expect(screen.queryByLabelText("Hoek")).toBeNull();
    expect(document.querySelector('[data-uitgelicht="true"]')).toBeNull();
    expect(screen.getByTestId("lichaam").dataset.geselecteerd).toBe("Temporalis muscle");
    expect(within(lijst()).getAllByRole("button", { pressed: false }).length).toBe(8);
    expect(within(lijst()).queryAllByRole("button", { pressed: true })).toHaveLength(0);
  });

  describe("doorzichtig maken en focus", () => {
    const lichaam = () => screen.getByTestId("lichaam");
    const kiesLat = () => {
      fireEvent.click(within(lijst()).getByRole("button", { name: /Schouder, borst en bovenrug/ }));
      kiesInLijst(/^Musculus latissimus dorsi/);
    };

    test("kiezen in de lijst zet de focus; Maak doorzichtig leegt de selectie", () => {
      render(<App />);
      kiesLat();
      expect(lichaam().dataset.focus).toBe("Latissimus dorsi muscle");
      fireEvent.click(screen.getByRole("button", { name: "Maak doorzichtig" }));
      expect(lichaam().dataset.doorzichtig).toBe("Latissimus dorsi muscle");
      expect(lichaam().dataset.geselecteerd).toBe("");
      expect(screen.getByText("Klik op een spier om te zien wat hij doet")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Alles zichtbaar (1)" })).toBeInTheDocument();
    });

    test("kiezen via de zoeker haalt de spier uit doorzichtig en verhoogt het volgnummer", () => {
      render(<App />);
      kiesLat();
      fireEvent.click(screen.getByRole("button", { name: "Maak doorzichtig" }));
      const nr = Number(lichaam().dataset.focusNr);
      const zoeker = screen.getByRole("searchbox", { name: "Zoek een spier" });
      fireEvent.change(zoeker, { target: { value: "lats" } });
      fireEvent.keyDown(zoeker, { key: "Enter" });
      expect(lichaam().dataset.doorzichtig).toBe("");
      expect(Number(lichaam().dataset.focusNr)).toBeGreaterThan(nr);
      expect(screen.queryByRole("button", { name: /Alles zichtbaar/ })).toBeNull();
    });

    test("de geselecteerde spier opnieuw zoeken opent zijn regio weer", () => {
      render(<App />);
      kiesLat();
      const regio = (naam: RegExp) => within(lijst()).getByRole("button", { name: naam });
      fireEvent.click(regio(/^Arm/));
      expect(regio(/^Schouder, borst en bovenrug/)).toHaveAttribute("aria-expanded", "false");
      const zoeker = screen.getByRole("searchbox", { name: "Zoek een spier" });
      fireEvent.change(zoeker, { target: { value: "lats" } });
      fireEvent.keyDown(zoeker, { key: "Enter" });
      expect(regio(/^Schouder, borst en bovenrug/)).toHaveAttribute("aria-expanded", "true");
      expect(regio(/^Arm/)).toHaveAttribute("aria-expanded", "false");
    });

    test("een klik in 3D verandert de focus niet", () => {
      render(<App />);
      kiesLat();
      const nr = lichaam().dataset.focusNr;
      fireEvent.click(screen.getByRole("button", { name: "3D: Brachialis muscle.l" }));
      expect(lichaam().dataset.focusNr).toBe(nr);
    });

    test("Alles zichtbaar telt spieren, niet meshes: deltoideus (drie delen) plus een onbekende spier is 2", () => {
      render(<App />);
      kiesInLijst(/^Musculus deltoideus/);
      fireEvent.click(screen.getByRole("button", { name: "Maak doorzichtig" }));
      expect(lichaam().dataset.doorzichtig.split("|")).toHaveLength(3);
      expect(screen.getByRole("button", { name: "Alles zichtbaar (1)" })).toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: "3D: Temporalis muscle.l" }));
      fireEvent.click(screen.getByRole("button", { name: "Maak doorzichtig" }));
      expect(screen.getByRole("button", { name: "Alles zichtbaar (2)" })).toBeInTheDocument();
    });

    test("onbekende spier kan ook doorzichtig; Alles zichtbaar verdwijnt na gebruik", () => {
      render(<App />);
      fireEvent.click(screen.getByRole("button", { name: "3D: Temporalis muscle.l" }));
      fireEvent.click(screen.getByRole("button", { name: "Maak doorzichtig" }));
      expect(lichaam().dataset.doorzichtig).toBe("Temporalis muscle");
      fireEvent.click(screen.getByRole("button", { name: "Alles zichtbaar (1)" }));
      expect(lichaam().dataset.doorzichtig).toBe("");
      expect(screen.queryByRole("button", { name: /Alles zichtbaar/ })).toBeNull();
    });
  });
});
