export function validateBooking(values, availableTimes) {
  const errors = {};

  const date = String(values.date ?? "");
  const time = String(values.time ?? "");
  const guestsRaw = values.guests;
  const occasion = String(values.occasion ?? "");

  if (!date) {
    errors.date = "Please choose a date.";
  } else {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const todayIso = `${year}-${month}-${day}`;
    if (date < todayIso) errors.date = "Date cannot be in the past.";
  }

  if (!time) {
    errors.time = "Please choose a time.";
  } else if (Array.isArray(availableTimes) && availableTimes.length > 0) {
    if (!availableTimes.includes(time)) errors.time = "Selected time is no longer available.";
  }

  const guests = Number(guestsRaw);
  if (!Number.isFinite(guests)) {
    errors.guests = "Please enter the number of guests.";
  } else if (guests < 1 || guests > 10) {
    errors.guests = "Guests must be between 1 and 10.";
  }

  if (!occasion) errors.occasion = "Please choose an occasion.";

  return errors;
}

export function isValid(errors) {
  return Object.keys(errors).length === 0;
}
