import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const initialStatus = { state: "idle", text: "" };

export default function Contact() {
  const [status, setStatus] = useState(initialStatus);
  const requestPending = useRef(false);
  const pending = status.state === "pending";

  async function send(event) {
    event.preventDefault();
    if (requestPending.current) return;

    const form = event.currentTarget;
    const values = new FormData(form);
    const name = values.get("name")?.trim();
    const email = values.get("email")?.trim();
    const message = values.get("message")?.trim();

    if (!name || !message) {
      setStatus({ state: "error", text: "Enter your name and a message before sending." });
      form.elements.namedItem(name ? "message" : "name")?.focus();
      return;
    }

    requestPending.current = true;
    setStatus({ state: "pending", text: "Sending your message…" });
    try {
      const { sendMessage } = await import("../contact-delivery");
      await sendMessage({ name, email, message });
      form.reset();
      setStatus({ state: "success", text: "Your message was sent." });
    } catch {
      setStatus({ state: "error", text: "Your message could not be sent. Try again or contact me on LinkedIn." });
    } finally {
      requestPending.current = false;
    }
  }

  return (
    <form className="contact-form" method="post" onSubmit={send}>
      <div className="form-row">
        <label>Name<input name="name" autoComplete="name" required maxLength={120} readOnly={pending} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} readOnly={pending} /></label>
      </div>
      <label>Message<textarea name="message" rows={4} required maxLength={4000} readOnly={pending} /></label>
      <button type="submit" className="button button-primary" disabled={pending}>
        {pending ? "Sending…" : "Send message"} <ArrowRight size={16} aria-hidden="true" />
      </button>
      <p className="form-status" data-state={status.state} role="status" aria-atomic="true">{status.text}</p>
    </form>
  );
}
