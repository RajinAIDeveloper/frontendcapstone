import { useMemo, useReducer } from "react";
import { useNavigate } from "react-router-dom";
import BookingForm from "../booking/BookingForm.jsx";
import {
  initializeTimes,
  timesReducer
} from "../booking/bookingReducer.js";
import { submitAPI } from "../api/api.js";
import { todayIsoLocal } from "../utils/date.js";

export default function Booking() {
  const todayIso = useMemo(() => todayIsoLocal(), []);
  const [availableTimes, dispatch] = useReducer(
    timesReducer,
    todayIso,
    initializeTimes
  );

  const navigate = useNavigate();

  async function handleSubmit(formData) {
    const ok = await submitAPI(formData);
    if (!ok) return { ok: false, message: "We couldn't save your booking. Please try again." };

    try {
      sessionStorage.setItem("lastBooking", JSON.stringify(formData));
    } catch {
      // Storage may be unavailable; booking is still confirmed in-app.
    }

    navigate("/confirmed", { state: { booking: formData } });
    return { ok: true };
  }

  return (
    <section aria-label="Reserve a table">
      <h1>Reserve a table</h1>
      <p className="muted">
        Choose a date to see available times. All fields are required.
      </p>
      <BookingForm
        availableTimes={availableTimes}
        onDateChange={(isoDate) => dispatch({ type: "dateChanged", isoDate })}
        onSubmit={handleSubmit}
      />
    </section>
  );
}
