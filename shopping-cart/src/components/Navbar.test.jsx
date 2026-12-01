import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from "./Navbar";

describe("Navbar", () => {
  it("renders navigation links and displays the live cart count badge", () => {
    render(
      <MemoryRouter initialEntries={["/shop"]}>
        <Navbar cartCount={5} />
      </MemoryRouter>
    );

    expect(screen.getByRole("link", { name: /^home$/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^shop$/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /cart/i })).toBeInTheDocument();
    expect(screen.getByLabelText("Items in cart: 5")).toHaveTextContent("5");
  });
});