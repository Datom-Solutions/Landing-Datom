/**
 * Project inquiry submission.
 *
 * Integration point: set VITE_INQUIRY_ENDPOINT to a POST endpoint that accepts
 * JSON and returns 2xx on success. Without it, submission is reported as not
 * configured; the UI never pretends an inquiry was sent.
 */
export class InquiryError extends Error {
  constructor(code) {
    super(code);
    this.name = "InquiryError";
    this.code = code;
  }
}

export const inquiryEndpointConfigured = Boolean(
  import.meta.env.VITE_INQUIRY_ENDPOINT
);

export async function submitInquiry(payload) {
  const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT;
  if (!endpoint) throw new InquiryError("NOT_CONFIGURED");

  let response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new InquiryError("NETWORK");
  }

  if (!response.ok) throw new InquiryError("SERVER");
  return response.json().catch(() => ({}));
}
