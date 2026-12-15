import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { SpierLijst } from "../src/componenten/SpierLijst";

describe("SpierLijst", () => {
  const knoppen = () => screen.getAllByRole("button").filter((b) => b.hasAttribute("aria-pressed"));
  const latijn = (b: HTMLElement) => b.querySelector("[data-latijn]")?.textContent;

  test("twee regiokoppen; de arm is open met acht spieren van oppervlakkig naar diep", () => {
    render(<SpierLijst geselecteerdId={null} onKies={() => {}} />);
    expect(screen.getByRole("navigation", { name: "Spieren" })).toBeInTheDocument();
    const kopArm = screen.getByRole("button", { name: /^Arm/ });
    expect(screen.getByRole("button", { name: /^Schouder, borst en bovenrug/ })).toBeInTheDocument();
    expect(screen.getAllByRole("button").filter((b) => b.hasAttribute("aria-expanded"))).toHaveLength(2);
    expect(kopArm).toHaveAttribute("aria-expanded", "true");
    const namen = knoppen().map(latijn);
    expect(namen).toHaveLength(8);
    expect(namen[0]).toBe("Musculus deltoideus");
  });

  test("klik op de schouderkop opent de schouder en sluit de arm", () => {
    render(<SpierLijst geselecteerdId={null} onKies={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: /^Schouder, borst en bovenrug/ }));
    expect(knoppen()).toHaveLength(12);
    expect(screen.getByRole("button", { name: /^Arm/ })).toHaveAttribute("aria-expanded", "false");
  });

  test("een spier uit een andere regio selecteren opent die regio", () => {
    const { rerender } = render(<SpierLijst geselecteerdId="latissimus-dorsi" onKies={() => {}} />);
    expect(screen.getByRole("button", { name: /^Arm/ })).toHaveAttribute("aria-expanded", "false");
    rerender(<SpierLijst geselecteerdId="supinator" onKies={() => {}} />);
    expect(screen.getByRole("button", { name: /^Arm/ })).toHaveAttribute("aria-expanded", "true");
    expect(knoppen()).toHaveLength(8);
  });

  test("dezelfde spier opnieuw kiezen (nieuw keuzenummer) opent zijn regio weer", () => {
    const { rerender } = render(<SpierLijst geselecteerdId="supinator" keuzeNr={1} onKies={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: /^Schouder, borst en bovenrug/ }));
    expect(screen.getByRole("button", { name: /^Arm/ })).toHaveAttribute("aria-expanded", "false");
    rerender(<SpierLijst geselecteerdId="supinator" keuzeNr={1} onKies={() => {}} />);
    expect(screen.getByRole("button", { name: /^Arm/ })).toHaveAttribute("aria-expanded", "false");
    rerender(<SpierLijst geselecteerdId="supinator" keuzeNr={2} onKies={() => {}} />);
    expect(screen.getByRole("button", { name: /^Arm/ })).toHaveAttribute("aria-expanded", "true");
  });

  test("klik op brachialis roept onKies aan en de geselecteerde knop is ingedrukt", () => {
    const onKies = vi.fn();
    const { rerender } = render(<SpierLijst geselecteerdId={null} onKies={onKies} />);
    fireEvent.click(screen.getByRole("button", { name: /^Musculus brachialis/ }));
    expect(onKies).toHaveBeenCalledWith("brachialis");
    rerender(<SpierLijst geselecteerdId="brachialis" onKies={onKies} />);
    expect(screen.getByRole("button", { name: /^Musculus brachialis/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: /^Musculus biceps/ })).toHaveAttribute("aria-pressed", "false");
  });
});
