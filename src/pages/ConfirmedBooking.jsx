import { useLocation, Link } from "react-router-dom";
import { useMemo } from "react";

function loadFromSession() {
  try {
    const raw = sessionStorage.getItem("lastBooking");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function ConfirmedBooking() {
  const location = useLocation();
  const booking = useMemo(() => {
    return location.state?.booking ?? loadFromSession();
  }, [location.state]);

  if (!booking) {
    return (
      <section aria-label="Booking confirmed">
        <h1>Booking confirmed</h1>
        <p>We couldn’t load your booking details.</p>
        <Link className="button" to="/booking">
          Make another booking
        </Link>
      </section>
    );
  }

  return (
    <section aria-label="Booking confirmed">
      <h1>Booking confirmed</h1>
      <p>Your table has been reserved. See you soon!</p>
      <dl className="details">
        <div className="detail-row">
          <dt>Date</dt>
          <dd>{booking.date}</dd>
        </div>
        <div className="detail-row">
          <dt>Time</dt>
          <dd>{booking.time}</dd>
        </div>
        <div className="detail-row">
          <dt>Guests</dt>
          <dd>{booking.guests}</dd>
        </div>
        <div className="detail-row">
          <dt>Occasion</dt>
          <dd>{booking.occasion}</dd>
        </div>
      </dl>
      <Link className="button" to="/booking">
        Book another table
      </Link>
    </section>
  );
}

