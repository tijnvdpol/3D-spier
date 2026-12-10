import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { SpierLijst } from "../src/componenten/SpierLijst";

describe("SpierLijst", () => {
  test("toont de acht armspieren van oppervlakkig naar diep", () => {
    render(<SpierLijst geselecteerdId={null} onKies={() => {}} />);
    const namen = screen.getAllByRole("button").map((b) => b.querySelector("[data-latijn]")?.textContent);
    expect(namen).toEqual([
      "Musculus deltoideus",
      "Musculus biceps brachii",
      "Musculus triceps brachii",
      "Musculus brachioradialis",
      "Musculus pronator teres",
      "Musculus brachialis",
      "Musculus coracobrachialis",
      "Musculus supinator",
    ]);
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
