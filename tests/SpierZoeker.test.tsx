import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { SpierZoeker } from "../src/componenten/SpierZoeker";

const veld = () => screen.getByRole("searchbox", { name: "Zoek een spier" });

describe("SpierZoeker", () => {
  test("typen toont opties en Enter kiest de eerste en leegt het veld", () => {
    const onKies = vi.fn();
    render(<SpierZoeker onKies={onKies} />);
    fireEvent.change(veld(), { target: { value: "lats" } });
    expect(screen.getByRole("option", { name: /Musculus latissimus dorsi/ })).toBeInTheDocument();
    fireEvent.keyDown(veld(), { key: "Enter" });
    expect(onKies).toHaveBeenCalledWith(expect.objectContaining({ soort: "spier", spierId: "latissimus-dorsi" }));
    expect(veld()).toHaveValue("");
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  test("zonder resultaat staat er een melding en Enter doet niets", () => {
    const onKies = vi.fn();
    render(<SpierZoeker onKies={onKies} />);
    fireEvent.change(veld(), { target: { value: "xyz" } });
    expect(screen.getByText("Geen spier gevonden")).toBeInTheDocument();
    fireEvent.keyDown(veld(), { key: "Enter" });
    expect(onKies).not.toHaveBeenCalled();
  });

  test("met pijltje omlaag en Enter kies je een naamresultaat", () => {
    const onKies = vi.fn();
    render(<SpierZoeker onKies={onKies} />);
    fireEvent.change(veld(), { target: { value: "temporalis" } });
    fireEvent.keyDown(veld(), { key: "ArrowDown" });
    fireEvent.keyDown(veld(), { key: "Enter" });
    expect(onKies).toHaveBeenCalledWith(expect.objectContaining({ soort: "naam" }));
  });

  test("Escape leegt het veld", () => {
    render(<SpierZoeker onKies={() => {}} />);
    fireEvent.change(veld(), { target: { value: "lats" } });
    fireEvent.keyDown(veld(), { key: "Escape" });
    expect(veld()).toHaveValue("");
  });

  test("de lijst sluit als het veld de focus verliest en komt terug bij opnieuw focussen", () => {
    render(<SpierZoeker onKies={() => {}} />);
    fireEvent.focus(veld());
    fireEvent.change(veld(), { target: { value: "teres" } });
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    fireEvent.blur(veld());
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(veld()).toHaveValue("teres");
    fireEvent.focus(veld());
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  test("ook de melding zonder resultaat sluit bij het verlaten van het veld", () => {
    render(<SpierZoeker onKies={() => {}} />);
    fireEvent.change(veld(), { target: { value: "xyz" } });
    fireEvent.blur(veld());
    expect(screen.queryByText("Geen spier gevonden")).toBeNull();
  });

  describe("lijst met de muis en het toetsenbord", () => {
    afterEach(() => {
      // jsdom kent geen scrollIntoView; de test zet hem soms tijdelijk.
      delete (Element.prototype as { scrollIntoView?: unknown }).scrollIntoView;
    });

    test("mousedown in de lijst (bv. op de schuifbalk) houdt de focus in het veld; daarna kiest een klik nog", () => {
      const onKies = vi.fn();
      render(<SpierZoeker onKies={onKies} />);
      fireEvent.focus(veld());
      fireEvent.change(veld(), { target: { value: "teres" } });
      const lijst = screen.getByRole("listbox");
      expect(fireEvent.mouseDown(lijst)).toBe(false); // preventDefault: geen blur
      const optie = screen.getAllByRole("option")[1];
      expect(fireEvent.mouseDown(optie)).toBe(false);
      fireEvent.click(optie);
      expect(onKies).toHaveBeenCalledTimes(1);
      expect(veld()).toHaveValue("");
    });

    test("de actieve optie schuift in beeld", () => {
      const scroll = vi.fn();
      (Element.prototype as { scrollIntoView?: unknown }).scrollIntoView = scroll;
      render(<SpierZoeker onKies={() => {}} />);
      fireEvent.change(veld(), { target: { value: "muscle" } });
      scroll.mockClear();
      fireEvent.keyDown(veld(), { key: "ArrowDown" });
      fireEvent.keyDown(veld(), { key: "ArrowDown" });
      const opties = screen.getAllByRole("option");
      expect(scroll).toHaveBeenLastCalledWith({ block: "nearest" });
      expect(scroll.mock.contexts.at(-1)).toBe(opties[2]);
    });

    test("zonder scrollIntoView (jsdom) gaat pijltje omlaag gewoon goed", () => {
      render(<SpierZoeker onKies={() => {}} />);
      fireEvent.change(veld(), { target: { value: "muscle" } });
      fireEvent.keyDown(veld(), { key: "ArrowDown" });
      expect(screen.getAllByRole("option")[1]).toHaveAttribute("aria-selected", "true");
    });
  });
});
