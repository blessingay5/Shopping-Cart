import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useOutletContext } from "react-router-dom";
import CartPage from "./CartPage";

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useOutletContext: vi.fn(),
  };
});

describe("CartPage", () => {
  const mockUpdateQuantity = vi.fn();
  const mockRemoveFromCart = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows empty cart message and a link to shop when cart is empty", () => {
    useOutletContext.mockReturnValue({
      cart: [],
      updateQuantity: mockUpdateQuantity,
      removeFromCart: mockRemoveFromCart,
    });

    render(
      <MemoryRouter>
        <CartPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /browse products/i })).toHaveAttribute(
      "href",
      "/shop"
    );
  });

  it("renders cart items, calculates total, and triggers quantity and remove callbacks", async () => {
    const user = userEvent.setup();

    useOutletContext.mockReturnValue({
      cart: [
        {
          id: 1,
          title: "Canvas Tote",
          price: 15,
          image: "https://example.com/tote.png",
          quantity: 2,
        },
      ],
      updateQuantity: mockUpdateQuantity,
      removeFromCart: mockRemoveFromCart,
    });

    render(
      <MemoryRouter>
        <CartPage />
      </MemoryRouter>
    );

    expect(screen.getByText("Canvas Tote")).toBeInTheDocument();
    const thirtyDollarElements = screen.getAllByText("$30.00");
    expect(thirtyDollarElements).toHaveLength(2);

    await user.click(screen.getByLabelText("Increase quantity for Canvas Tote"));
    expect(mockUpdateQuantity).toHaveBeenCalledWith(1, 3);

    await user.click(screen.getByLabelText("Remove Canvas Tote from cart"));
    expect(mockRemoveFromCart).toHaveBeenCalledWith(1);
  });
});