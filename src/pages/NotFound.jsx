import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section aria-label="Page not found">
      <h1>Page not found</h1>
      <p>The page you’re looking for doesn’t exist.</p>
      <Link className="button" to="/">
        Go home
      </Link>
    </section>
  );
}

