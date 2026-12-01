# Shopping Cart

A responsive storefront and shopping cart web application built with React, React Router, Vite, and Vitest as part of The Odin Project React curriculum.

## Features

- **Multi-Page Client-Side Routing:** Navigate seamlessly between Home, Shop, and Cart views using React Router (`createBrowserRouter` and `useOutletContext`).
- **Live Product Catalog:** Fetches product data asynchronously via a custom `useProducts` hook from the FakeStore API with loading and error handling.
- **Quantity Controls & Input Validation:** Increment, decrement, or type custom item quantities on product cards before adding items to the cart.
- **Cart State Management & Live Totals:** Add items, update quantities, remove items, see real-time item counts in the navbar badge, and view item subtotals alongside the order summary total.
- **Responsive Styling:** Mobile-first layout built with CSS custom properties, Flexbox, and CSS Grid.
- **Component Testing:** Tested with Vitest, React Testing Library, and `jsdom`.

## Tech Stack

- **Frontend:** React, JavaScript (ES Modules)
- **Routing:** React Router (v6+)
- **Build Tool:** Vite
- **Styling:** CSS3 (Custom Properties, Flexbox, Grid)
- **Testing:** Vitest, React Testing Library, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`