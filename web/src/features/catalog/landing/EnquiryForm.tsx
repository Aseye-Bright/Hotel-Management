"use client";

import { useState, type FormEvent } from "react";
import Dropdown from "@/features/shared/components/ui/Dropdown";

type Props = { intro: string; topics: string[]; sent: string; invalid: string };

/**
 * Landing page enquiry form. It only validates and shows the thank-you line: NOTHING IS SENT yet.
 * To send it somewhere, post `new FormData(form)` to your endpoint inside onSubmit before showing `sent`.
 */
export default function EnquiryForm({ intro, topics, sent, invalid }: Props) {
  const [status, setStatus] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setStatus(invalid);
      return;
    }
    setStatus(sent);
    form.reset();
  }

  return (
    <form className="ct-form" noValidate onSubmit={onSubmit}>
      <p className="m-text">{intro}</p>
      <div className="ct-field">
        <label className="m-text-3" htmlFor="ct-name">Your name</label>
        <input className="m-field" id="ct-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="ct-field">
        <label className="m-text-3" htmlFor="ct-email">Email</label>
        <input className="m-field" id="ct-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="ct-field ct-field--wide">
        <span className="m-text-3">It is about</span>
        <div className="ct-dd">
          <Dropdown label="It is about" name="topic" variant="inline" defaultValue={topics[0] ?? ""} options={topics.map((t) => ({ value: t, label: t }))} />
        </div>
      </div>
      <div className="ct-field ct-field--wide">
        <label className="m-text-3" htmlFor="ct-message">Message</label>
        <textarea className="m-field" id="ct-message" name="message" rows={4} required />
      </div>
      <div className="ct-send">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send</span>
        </button>
        <p className="ct-status m-text-3" role="status">{status}</p>
      </div>
    </form>
  );
}
