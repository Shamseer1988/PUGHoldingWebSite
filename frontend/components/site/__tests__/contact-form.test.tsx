import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ContactForm } from "@/components/site/contact-form";
import { submitContactMessage } from "@/lib/public-api-client";

vi.mock("@/lib/public-api-client", () => ({
  PublicApiError: class extends Error {},
  submitContactMessage: vi.fn(),
}));

function submitForm() {
  render(<ContactForm />);
  const fill = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  fill("Full name", "Test Person");
  fill("Email", "test@example.com");
  fill("Phone", "+974 0000 0000");
  fill("Department", "Sales");
  fill("Subject", "Hello");
  fill("Message", "A test message");
  fireEvent.click(screen.getByRole("button", { name: "Send message" }));
}

describe("ContactForm analytics", () => {
  afterEach(() => {
    delete window.dataLayer;
    vi.resetAllMocks();
  });

  it("pushes only the event and department after the API succeeds", async () => {
    vi.mocked(submitContactMessage).mockResolvedValue({ id: 1 });
    submitForm();
    await screen.findByRole("status");
    expect(window.dataLayer).toEqual([{ event: "contact_form_success", department: "Sales" }]);
  });

  it("pushes nothing when the API fails", async () => {
    vi.mocked(submitContactMessage).mockRejectedValue(new Error("boom"));
    submitForm();
    await screen.findByRole("alert");
    expect(window.dataLayer).toBeUndefined();
  });
});
