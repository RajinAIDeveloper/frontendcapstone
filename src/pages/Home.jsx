import { Link } from "react-router-dom";
import "./home.css";

export default function Home() {
  return (
    <section className="home">
      <div className="hero">
        <div className="hero-content">
          <h1>Little Lemon</h1>
          <p className="subtitle">Mediterranean flavors. Cozy atmosphere.</p>
          <p>
            Book your table in seconds with our accessible, responsive booking
            form.
          </p>
          <Link className="button primary" to="/booking">
            Reserve a table
          </Link>
        </div>
      </div>
      <div className="home-grid" aria-label="Highlights">
        <article className="card">
          <h2>Fresh & seasonal</h2>
          <p>Menus inspired by ingredients at their peak.</p>
        </article>
        <article className="card">
          <h2>Fast booking</h2>
          <p>See available times instantly based on your date.</p>
        </article>
        <article className="card">
          <h2>Accessible UI</h2>
          <p>
            Clear labels and error messages to support keyboard and screen
            readers.
          </p>
        </article>
      </div>
    </section>
  );
}

