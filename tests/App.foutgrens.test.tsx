import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";

// Bootst een mislukte modellaadactie of een ontbrekende WebGL-context na.
vi.mock("../src/componenten/Lichaam3D", () => ({
  Lichaam3D: () => {
    throw new Error("WebGL niet beschikbaar");
  },
}));

import App from "../src/App";

afterEach(() => vi.restoreAllMocks());

describe("App als het 3D-lichaam faalt", () => {
  test("de rest van de app en de bronvermelding blijven werken", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    render(<App />);
    expect(screen.getByText(/3D-model kon niet laden/)).toBeInTheDocument();
    expect(screen.getByText("Bron: Z-Anatomy – CC BY-SA 4.0")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^Musculus biceps brachii/ }));
    expect(screen.getByRole("heading", { level: 2, name: "Musculus biceps brachii" })).toBeInTheDocument();
    expect(screen.getByLabelText("Hoek")).toBeInTheDocument();
  });
});
