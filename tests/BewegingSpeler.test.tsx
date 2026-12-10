import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { BewegingSpeler } from "../src/componenten/BewegingSpeler";

const rig = () => screen.getByRole("img");
const hoek = () => Number((screen.getByLabelText("Hoek") as HTMLInputElement).value);
const tik = (ms: number) => act(() => { vi.advanceTimersByTime(ms); });

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance", "setTimeout", "Date"] });
});
afterEach(() => vi.useRealTimers());

describe("BewegingSpeler", () => {
  test("rendert de juiste rig per beweging", () => {
    const { rerender } = render(<BewegingSpeler bewegingId="elleboog-flexie" uitgelicht="biceps-brachii" />);
    expect(rig()).toHaveAccessibleName(/^Arm van opzij, elleboog/);
    rerender(<BewegingSpeler bewegingId="schouder-anteflexie" uitgelicht="deltoideus#voorste" />);
    expect(rig()).toHaveAccessibleName(/^Arm van opzij, schouder/);
    rerender(<BewegingSpeler bewegingId="schouder-abductie" uitgelicht="deltoideus#middelste" />);
    expect(rig()).toHaveAccessibleName(/^Arm van voren/);
    rerender(<BewegingSpeler bewegingId="onderarm-supinatie" uitgelicht="biceps-brachii" />);
    expect(rig()).toHaveAccessibleName(/^Onderarm van voren/);
  });

  test("legenda: rol en voorwaarde van de uitgelichte spier, de rest onder 'doen ook mee'", () => {
    render(<BewegingSpeler bewegingId="elleboog-flexie" uitgelicht="biceps-brachii" />);
    const legenda = screen.getByTestId("legenda-uitgelicht");
    expect(legenda).toHaveTextContent("Musculus biceps brachii");
    expect(legenda).toHaveTextContent("hoofdbeweger");
    expect(legenda).toHaveTextContent("het sterkst met de handpalm naar boven");
    const mee = screen.getByTestId("legenda-mee");
    expect(mee).toHaveTextContent("doen ook mee:");
    expect(mee).toHaveTextContent("Musculus brachialis");
    expect(mee).toHaveTextContent("Musculus brachioradialis");
    expect(mee).not.toHaveTextContent("biceps");
  });

  test("speelt automatisch heen en weer over het bereik", () => {
    render(<BewegingSpeler bewegingId="elleboog-flexie" uitgelicht="biceps-brachii" />);
    expect(hoek()).toBe(0);
    expect(screen.getByRole("button", { name: "Pauzeren" })).toBeInTheDocument();
    tik(1250);
    expect(hoek()).toBeGreaterThan(40);
    expect(hoek()).toBeLessThan(100);
    tik(1250);
    expect(hoek()).toBeGreaterThan(130);
    tik(2500);
    expect(hoek()).toBeLessThan(10);
  });

  test("schuifbalk op 90 zet de rig op 90 en pauzeert", () => {
    render(<BewegingSpeler bewegingId="elleboog-flexie" uitgelicht="biceps-brachii" />);
    fireEvent.change(screen.getByLabelText("Hoek"), { target: { value: "90" } });
    expect(rig()).toHaveAccessibleName("Arm van opzij, elleboog 90°");
    expect(screen.getByRole("button", { name: "Afspelen" })).toBeInTheDocument();
    tik(2000);
    expect(hoek()).toBe(90);
    expect(rig()).toHaveAccessibleName("Arm van opzij, elleboog 90°");
  });

  test("afspelen/pauzeren-knop schakelt", () => {
    render(<BewegingSpeler bewegingId="elleboog-flexie" uitgelicht="biceps-brachii" />);
    fireEvent.click(screen.getByRole("button", { name: "Pauzeren" }));
    const stil = hoek();
    tik(1000);
    expect(hoek()).toBe(stil);
    fireEvent.click(screen.getByRole("button", { name: "Afspelen" }));
    tik(1000);
    expect(hoek()).not.toBe(stil);
  });

  test("een nieuwe beweging zet de schuifbalk op bereik[0] en speelt opnieuw", () => {
    const { rerender } = render(<BewegingSpeler bewegingId="elleboog-flexie" uitgelicht="biceps-brachii" />);
    fireEvent.change(screen.getByLabelText("Hoek"), { target: { value: "90" } });
    rerender(<BewegingSpeler bewegingId="elleboog-extensie" uitgelicht="triceps-brachii" />);
    expect(hoek()).toBe(140);
    expect(screen.getByRole("button", { name: "Pauzeren" })).toBeInTheDocument();
    tik(1250);
    expect(hoek()).toBeLessThan(110);
  });

  test("ruimt de animatielus op bij unmount", () => {
    const cancel = vi.spyOn(globalThis, "cancelAnimationFrame");
    const { unmount } = render(<BewegingSpeler bewegingId="elleboog-flexie" uitgelicht="biceps-brachii" />);
    tik(100);
    unmount();
    expect(cancel).toHaveBeenCalled();
  });
});
