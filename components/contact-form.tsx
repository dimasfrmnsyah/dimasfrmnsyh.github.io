"use client";
import { useState } from "react";
import { createWhatsAppHref } from "@/data/contact";
export function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({ name: "", message: "" });
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = {
      name: name.trim() ? "" : "Please enter your name.",
      message: message.trim() ? "" : "Please enter a message.",
    };
    setErrors(next);
    if (next.name || next.message) {
      document
        .getElementById(next.name ? "contact-name" : "contact-message")
        ?.focus();
      return;
    }
    window.location.assign(
      createWhatsAppHref(
        `Halo Dimas,\nSaya ${name.trim()}.\n\n${message.trim()}`,
      ),
    );
  }
  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <label htmlFor="contact-name">YOUR NAME</label>
      <input
        id="contact-name"
        name="name"
        autoComplete="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Player two..."
        required
        aria-invalid={!!errors.name}
        aria-describedby={errors.name ? "name-error" : undefined}
      />
      {errors.name && (
        <p id="name-error" className="form-error" role="alert">
          {errors.name}
        </p>
      )}
      <label htmlFor="contact-message">YOUR MESSAGE</label>
      <textarea
        id="contact-message"
        name="message"
        rows={4}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Tell me what you’re building..."
        required
        aria-invalid={!!errors.message}
        aria-describedby={errors.message ? "message-error" : undefined}
      />
      {errors.message && (
        <p id="message-error" className="form-error" role="alert">
          {errors.message}
        </p>
      )}
      <button className="pixel-button" type="submit">
        CONTINUE TO WHATSAPP <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">
        Opens WhatsApp with your message. You choose when to send it.
      </p>
    </form>
  );
}
