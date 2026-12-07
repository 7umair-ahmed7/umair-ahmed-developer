/**
 * Forwards an inquiry to the owner's Gmail through FormSubmit (no sender domain needed).
 * FormSubmit only accepts browser requests, so this runs client-side after the inquiry is saved.
 * Fire-and-forget: the inquiry is already stored, so a slow or failed email never blocks the visitor.
 */
const NOTIFY_ENDPOINT = "https://formsubmit.co/ajax/7umairahmed7@gmail.com";

export function notifyInbox(n) {
  const lines = [
    n.company ? `Company: ${n.company}` : null,
    n.scopes?.length ? `Needs: ${n.scopes.join(", ")}` : null,
    n.budget ? `Project size: ${n.budget}` : null,
    n.timeline ? `Start: ${n.timeline}` : null,
    "",
    n.details?.trim() || "(no message)",
  ].filter((l) => l !== null);

  void fetch(NOTIFY_ENDPOINT, {
    method: "POST",
    keepalive: true,
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: `New portfolio inquiry from ${n.name}`,
      _template: "table",
      _captcha: "false",
      name: n.name,
      email: n.email,
      form: n.source === "home" ? "Home page" : "Contact page",
      message: lines.join("\n"),
    }),
  }).catch((err) => console.warn("Inquiry email forwarding failed", err));
}
