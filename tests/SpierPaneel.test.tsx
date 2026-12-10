import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { SpierPaneel } from "../src/componenten/SpierPaneel";

describe("SpierPaneel", () => {
  test("toont de biceps volledig", () => {
    render(<SpierPaneel selectie={{ soort: "spier", spierId: "biceps-brachii" }} actieveBeweging="elleboog-flexie" onKiesBeweging={() => {}} />);
    expect(screen.getByRole("heading", { level: 2, name: "Musculus biceps brachii" })).toBeInTheDocument();
    expect(screen.getByText("tweehoofdige armspier")).toBeInTheDocument();
    expect(screen.getByText(/2 gewrichten/)).toBeInTheDocument();
    expect(screen.queryByText("nog niet gecontroleerd")).toBeNull();
    expect(screen.getByLabelText("Hoek")).toBeInTheDocument();
    const lijst = screen.getByRole("list", { name: "Bewegingen" });
    expect(within(lijst).getAllByRole("button")).toHaveLength(3);
    expect(within(lijst).getByRole("button", { name: /elleboog buigen/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/tuberculum supraglenoidale/)).toBeInTheDocument();
    expect(screen.getByText(/Biceps curl met dumbbells/)).toBeInTheDocument();
    expect(screen.getByText("Bronnen").closest("details")).toBeInTheDocument();
  });

  test("de volgorde volgt de spec: naam, speler, bewegingen, oorsprong, oefeningen, bronnen", () => {
    const { container } = render(<SpierPaneel selectie={{ soort: "spier", spierId: "biceps-brachii" }} actieveBeweging="elleboog-flexie" onKiesBeweging={() => {}} />);
    const tekst = container.textContent!;
    const pos = ["Musculus biceps brachii", "doen ook mee", "Bewegingen", "Oorsprong", "Aanhechting", "Oefeningen", "Bronnen"].map((t) => tekst.indexOf(t));
    expect(pos.every((p) => p >= 0)).toBe(true);
    expect([...pos].sort((a, b) => a - b)).toEqual(pos);
  });

  test("bewegingsknop geeft beweging en deel door", () => {
    const kies = vi.fn();
    render(<SpierPaneel selectie={{ soort: "spier", spierId: "triceps-brachii" }} actieveBeweging="elleboog-extensie" onKiesBeweging={kies} />);
    fireEvent.click(screen.getByRole("button", { name: /arm naar achteren bewegen/ }));
    expect(kies).toHaveBeenCalledWith("schouder-retroflexie", "lange-kop");
    expect(screen.getByRole("button", { name: /arm naar achteren bewegen/ })).toHaveTextContent("lange kop");
  });

  test("onbekende spier: alleen de naam en 'Nog niet uitgewerkt', geen speler", () => {
    render(<SpierPaneel selectie={{ soort: "onbekend", zaNaam: "Temporalis muscle.l" }} actieveBeweging={null} onKiesBeweging={() => {}} />);
    expect(screen.getByRole("heading", { level: 2, name: "Musculus temporalis" })).toBeInTheDocument();
    expect(screen.getByText("Temporalis muscle")).toBeInTheDocument();
    expect(screen.getByText("Nog niet uitgewerkt")).toBeInTheDocument();
    expect(screen.queryByLabelText("Hoek")).toBeNull();
  });

  test("zonder selectie een uitnodiging", () => {
    render(<SpierPaneel selectie={null} actieveBeweging={null} onKiesBeweging={() => {}} />);
    expect(screen.getByText("Klik op een spier om te zien wat hij doet")).toBeInTheDocument();
  });
});
