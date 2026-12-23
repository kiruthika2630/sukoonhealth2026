import React, { useState, useRef } from "react";
import { postMethod } from "../../api";
import { captureLeadToLsq } from "../../utils/leadsquared";
import { Icon, Button, phone, booking } from "./ui";

const fields = [
  ["name", "Full name", "Your name", "text"],
  ["email", "Email ID", "Enter Email ID", "email"],
  ["phone", "Phone", "+91", "tel"],
  [
    "city",
    "City",
    "Select city",
    ["New Delhi", "Gurgaon", "Bangalore", "Hyderabad"],
  ],
  [
    "type",
    "Appointment type",
    "Select appointment type",
    ["In Person", "Online"],
  ],
  [
    "information",
    "How can we help?",
    "Briefly tell us what you're looking for…",
    "textarea",
  ],
];
function Callback({ prefix }) {
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");
  const status = useRef();
  const busy = state === "sending";
  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const values = Object.fromEntries(
      Array.from(new FormData(form), ([k, v]) => [k, v.trim()]),
    );
    const invalid = {};
    if (!values.name) invalid.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      invalid.email = "Enter a valid email address.";
    if (!/^(?:\+?91)?[6-9]\d{9}$/.test(values.phone.replace(/[\s()-]/g, "")))
      invalid.phone = "Enter a 10-digit Indian mobile number.";
    if (!values.city) invalid.city = "Select your city.";
    if (!values.type) invalid.type = "Select an appointment type.";
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) {
      form.elements.namedItem(first).focus();
      return;
    }
    setState("sending");
    const { city, information, ...data } = values;
    data.phone = data.phone.replace(/\D/g, "").slice(-10);
    try {
      const result = await postMethod("bookings", { data });
      if ([200, 201].includes(result.status)) {
        setState("success");
        captureLeadToLsq({
          leadData: {
            ...data,
            information: [city, information].filter(Boolean).join(" — "),
            websiteUrl: window.location.href,
          },
          searchBy: "Phone",
        });
      } else
        setState(process.env.NODE_ENV === "development" ? "preview" : "error");
    } catch {
      setState("error");
    }
    requestAnimationFrame(() => status.current?.focus());
  }
  return (
    <div className="callback">
      <div className="eyebrow">Request a callback</div>
      <h3 id={prefix + "-title"}>Book a confidential consultation</h3>
      {state === "success" ? (
        <p ref={status} tabIndex="-1" role="status">
          Thank you. Our care team will call you shortly.
        </p>
      ) : (
        <form onSubmit={submit} noValidate>
          <div className="fields">
            {fields.map(([name, label, placeholder, type]) => {
              const id = prefix + "-" + name;
              const props = {
                id,
                name,
                placeholder,
                required: name !== "information",
                "aria-invalid": !!errors[name],
                "aria-describedby": errors[name] ? id + "-error" : undefined,
                onChange: () =>
                  setErrors((prev) => ({ ...prev, [name]: null })),
              };
              return (
                <div key={name}>
                  <label htmlFor={id}>{label}</label>
                  {Array.isArray(type) ? (
                    <select {...props} defaultValue="">
                      <option value="" disabled>
                        {placeholder}
                      </option>
                      {type.map((option) => (
                        <option
                          key={option}
                          value={
                            option === "In Person"
                              ? "in-progress"
                              : option === "Online"
                                ? "online"
                                : option
                          }
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : type === "textarea" ? (
                    <textarea {...props} rows={2} maxLength={1000} />
                  ) : (
                    <input
                      {...props}
                      type={type}
                      autoComplete={type === "text" ? "name" : type}
                      maxLength={type === "tel" ? 18 : 160}
                    />
                  )}
                  {errors[name] && (
                    <span className="error" id={id + "-error"} role="alert">
                      {errors[name]}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <Button type="submit" disabled={busy} aria-busy={busy}>
            <Icon name="message" />
            {busy ? "Sending…" : "Request Callback"}
          </Button>
          <p className="fine">
            <Icon name="lock" />
            Your information is 100% safe and secure.
          </p>
          {["error", "preview"].includes(state) && (
            <p tabIndex="-1" ref={status} role="alert">
              {state === "preview"
                ? "Local preview only. Your request was not sent."
                : "We could not send your request."}{" "}
              <a href={phone}>Call +91 8448156500</a> or{" "}
              <a href={booking}>book online</a>.
            </p>
          )}
        </form>
      )}
    </div>
  );
}
export function Consultation({ dialog }) {
  return (
    <dialog
      className="modal"
      ref={dialog}
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
    >
      <div>
        <button
          className="close"
          aria-label="Close consultation"
          onClick={() => dialog.current.close()}
        >
          <Icon name="x" />
        </button>
        <Callback prefix="modal" />
      </div>
    </dialog>
  );
}
export function Contact({ intro }) {
  return (
    <section className="dark contact" id="contact">
      <div className="wrap">
        <div className="row">
          <div className="two">
            <div className="eyebrow">Get in touch</div>
            <h2>We Are Here For You</h2>
            <p className="subtitle">
              {intro ?? (
                <>
                  100% confidential conversations.
                  <br />
                  In your own time, at your own pace.
                  <br />
                  With the discretion you deserve.
                </>
              )}
            </p>
            <a href={phone}>
              <Icon name="phone" />
              <span>
                <small>CALL 24/7</small>+91 8448156500
              </span>
            </a>
            <a href="mailto:care@sukoonhealth.com">
              <Icon name="mail" />
              <span>
                <small>Email</small>care@sukoonhealth.com
              </span>
            </a>
          </div>
          <div className="two">
            <Callback prefix="contact" />
          </div>
        </div>
      </div>
    </section>
  );
}
