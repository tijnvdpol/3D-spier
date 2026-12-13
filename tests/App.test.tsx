import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";

// jsdom heeft geen WebGL: vervang het 3D-lichaam door knoppen die een klik op een mesh nabootsen.
vi.mock("../src/componenten/Lichaam3D", () => ({
  Lichaam3D: ({ onKlik, geselecteerd }: { onKlik: (z: string) => void; geselecteerd: Set<string> }) => (
    <div data-testid="lichaam" data-geselecteerd={[...geselecteerd].sort().join("|")}>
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
});
