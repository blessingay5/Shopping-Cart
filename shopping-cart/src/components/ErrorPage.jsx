import { Link, useRouteError } from "react-router-dom";

function ErrorPage() {
  const error = useRouteError();

  return (
    <section className="error-page">
      <h1>Page Not Found</h1>
      <p>
        {error?.statusText || error?.message || "Something went wrong loading this page."}
      </p>
      <Link to="/">Go back to Home</Link>
    </section>
  );
}

export default ErrorPage;