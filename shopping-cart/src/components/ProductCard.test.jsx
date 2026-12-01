import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductCard from "./ProductCard";

const mockProduct = {
  id: 1,
  title: "Classic Cotton Tee",
  price: 25,
  image: "https://example.com/tee.png",
};

describe("ProductCard", () => {
  it("increments and decrements quantity with + and - buttons", async () => {
    const user = userEvent.setup();
    render(<ProductCard product={mockProduct} onAddToCart={vi.fn()} />);

    const quantityInput = screen.getByLabelText("Quantity for Classic Cotton Tee");
    const incrementBtn = screen.getByLabelText("Increase quantity for Classic Cotton Tee");
    const decrementBtn = screen.getByLabelText("Decrease quantity for Classic Cotton Tee");

    expect(quantityInput).toHaveValue(1);

    await user.click(incrementBtn);
    await user.click(incrementBtn);
    expect(quantityInput).toHaveValue(3);

    await user.click(decrementBtn);
    expect(quantityInput).toHaveValue(2);
  });

  it("calls onAddToCart with the product and typed quantity, then resets input to 1", async () => {
    const user = userEvent.setup();
    const handleAddToCart = vi.fn();

    render(<ProductCard product={mockProduct} onAddToCart={handleAddToCart} />);

    const quantityInput = screen.getByLabelText("Quantity for Classic Cotton Tee");
    const addButton = screen.getByRole("button", { name: /add to cart/i });

    await user.clear(quantityInput);
    await user.type(quantityInput, "4");
    await user.click(addButton);

    expect(handleAddToCart).toHaveBeenCalledTimes(1);
    expect(handleAddToCart).toHaveBeenCalledWith(mockProduct, 4);
    expect(quantityInput).toHaveValue(1);
  });

  it("defaults invalid or empty quantity back to 1 on blur", async () => {
    const user = userEvent.setup();
    render(<ProductCard product={mockProduct} onAddToCart={vi.fn()} />);

    const quantityInput = screen.getByLabelText("Quantity for Classic Cotton Tee");

    await user.clear(quantityInput);
    await user.tab();

    expect(quantityInput).toHaveValue(1);
  });
});