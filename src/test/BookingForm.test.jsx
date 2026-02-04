import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookingForm from "../booking/BookingForm.jsx";

describe("BookingForm", () => {
  it("shows a validation error if submitting without a time", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue({ ok: true });

    render(
      <BookingForm
        availableTimes={["17:00", "17:30"]}
        onDateChange={() => {}}
        onSubmit={onSubmit}
      />
    );

    await user.click(screen.getByRole("button", { name: /make your reservation/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/please check the form/i);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submits when the form is valid", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue({ ok: true });

    render(
      <BookingForm
        availableTimes={["17:00"]}
        onDateChange={() => {}}
        onSubmit={onSubmit}
      />
    );

    await user.selectOptions(screen.getByLabelText(/time/i), "17:00");
    await user.click(screen.getByRole("button", { name: /make your reservation/i }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
