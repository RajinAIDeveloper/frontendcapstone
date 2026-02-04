import { useEffect, useId, useMemo, useState } from "react";
import { isValid, validateBooking } from "./validation.js";
import "./bookingForm.css";
import { todayIsoLocal } from "../utils/date.js";

const OCCASIONS = ["Birthday", "Anniversary", "Other"];

export default function BookingForm({ availableTimes, onDateChange, onSubmit }) {
  const todayIso = useMemo(() => todayIsoLocal(), []);

  const [values, setValues] = useState({
    date: todayIso,
    time: "",
    guests: 2,
    occasion: "Birthday"
  });
  const [touched, setTouched] = useState({});
  const [submitState, setSubmitState] = useState({ status: "idle", message: "" });

  const errors = useMemo(
    () => validateBooking(values, availableTimes),
    [values, availableTimes]
  );
  const hasTimes = Array.isArray(availableTimes) && availableTimes.length > 0;
  const canSubmit = submitState.status !== "submitting" && hasTimes;

  const errorSummaryId = useId();
  const dateErrorId = useId();
  const timeErrorId = useId();
  const guestsErrorId = useId();
  const occasionErrorId = useId();
  const submitErrorId = useId();

  useEffect(() => {
    onDateChange?.(values.date);
  }, [onDateChange, values.date]);

  useEffect(() => {
    // If the previously selected time is not available anymore, reset it.
    if (
      values.time &&
      Array.isArray(availableTimes) &&
      availableTimes.length > 0 &&
      !availableTimes.includes(values.time)
    ) {
      setValues((v) => ({ ...v, time: "" }));
    }
  }, [availableTimes, values.time]);

  function setField(name, value) {
    setValues((v) => ({ ...v, [name]: value }));
    setSubmitState({ status: "idle", message: "" });
  }

  function markTouched(name) {
    setTouched((t) => ({ ...t, [name]: true }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setTouched({ date: true, time: true, guests: true, occasion: true });

    const currentErrors = validateBooking(values, availableTimes);
    if (!isValid(currentErrors)) {
      setSubmitState({ status: "invalid", message: "Please fix the errors and try again." });
      return;
    }

    setSubmitState({ status: "submitting", message: "" });
    const result = await onSubmit(values);
    if (result?.ok) return;
    setSubmitState({ status: "error", message: result?.message || "Something went wrong. Please try again." });
  }

  const showDateError = touched.date && errors.date;
  const showTimeError = touched.time && errors.time;
  const showGuestsError = touched.guests && errors.guests;
  const showOccasionError = touched.occasion && errors.occasion;

  const hasAnyFieldError = Boolean(errors.date || errors.time || errors.guests || errors.occasion);
  const showSummary = submitState.status === "invalid" && hasAnyFieldError;

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      {showSummary ? (
        <div className="alert" role="alert" aria-live="assertive" id={errorSummaryId}>
          <p className="alert-title">Please check the form.</p>
          <ul>
            {errors.date ? <li>{errors.date}</li> : null}
            {errors.time ? <li>{errors.time}</li> : null}
            {errors.guests ? <li>{errors.guests}</li> : null}
            {errors.occasion ? <li>{errors.occasion}</li> : null}
          </ul>
        </div>
      ) : null}

      <fieldset className="fieldset">
        <legend>Booking details</legend>

        <div className="field">
          <label htmlFor="res-date">Date</label>
          <input
            id="res-date"
            name="date"
            type="date"
            value={values.date}
            min={todayIso}
            onChange={(e) => setField("date", e.target.value)}
            onBlur={() => markTouched("date")}
            aria-invalid={showDateError ? "true" : "false"}
            aria-describedby={showDateError ? dateErrorId : undefined}
            required
          />
          {showDateError ? (
            <p className="error" id={dateErrorId}>
              {errors.date}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="res-time">Time</label>
          <select
            id="res-time"
            name="time"
            value={values.time}
            onChange={(e) => setField("time", e.target.value)}
            onBlur={() => markTouched("time")}
            aria-invalid={showTimeError ? "true" : "false"}
            aria-describedby={showTimeError ? timeErrorId : undefined}
            required
          >
            <option value="" disabled>
              Select a time
            </option>
            {Array.isArray(availableTimes) && availableTimes.length > 0 ? (
              availableTimes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))
            ) : (
              <option value="" disabled>
                No times available
              </option>
            )}
          </select>
          {showTimeError ? (
            <p className="error" id={timeErrorId}>
              {errors.time}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="guests">Number of guests</label>
          <input
            id="guests"
            name="guests"
            type="number"
            inputMode="numeric"
            min={1}
            max={10}
            value={values.guests}
            onChange={(e) => setField("guests", e.target.value)}
            onBlur={() => markTouched("guests")}
            aria-invalid={showGuestsError ? "true" : "false"}
            aria-describedby={showGuestsError ? guestsErrorId : undefined}
            required
          />
          {showGuestsError ? (
            <p className="error" id={guestsErrorId}>
              {errors.guests}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="occasion">Occasion</label>
          <select
            id="occasion"
            name="occasion"
            value={values.occasion}
            onChange={(e) => setField("occasion", e.target.value)}
            onBlur={() => markTouched("occasion")}
            aria-invalid={showOccasionError ? "true" : "false"}
            aria-describedby={showOccasionError ? occasionErrorId : undefined}
            required
          >
            {OCCASIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {showOccasionError ? (
            <p className="error" id={occasionErrorId}>
              {errors.occasion}
            </p>
          ) : null}
        </div>
      </fieldset>

      {submitState.status === "error" ? (
        <div className="alert" role="alert" aria-live="assertive" id={submitErrorId}>
          {submitState.message}
        </div>
      ) : null}

      <button className="button primary" type="submit" disabled={!canSubmit}>
        {submitState.status === "submitting" ? "Saving..." : "Make your reservation"}
      </button>
    </form>
  );
}
