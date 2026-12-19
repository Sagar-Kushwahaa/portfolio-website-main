import emailjs from "@emailjs/browser";

export function sendMessage({ name, email, message }) {
  return emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_s9xhds4",
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_b1ccyrj",
    { from_name: name, from_email: email, message, reply_to: email },
    { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "SMke1ds8aZSW_WQWs" },
  );
}
