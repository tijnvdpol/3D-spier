import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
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
});
