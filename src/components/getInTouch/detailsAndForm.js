import React, { useState } from "react";
import countryList from "react-select-country-list";
import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumber,
} from "react-phone-number-input";
import { Button, Icon, phone } from "../homeV22/ui";
import { postMethod } from "../../api";
import { captureLeadToLsq } from "../../utils/leadsquared";
import { getInTouchValidatedataObj } from "../validate/get-in-touch-validate";

const countries = countryList().getData();
const codes = [
  ...new Set([
    "91",
    "1",
    "44",
    "971",
    "7",
    ...getCountries()
      .map((c) => getCountryCallingCode(c))
      .sort((a, b) => a - b),
  ]),
];
const channels = [
  ["phone", "24x7 Emergency helpline", "+91 84481 56500", phone],
  ["phone", "Landline", "+91 124 4265238", "tel:+911244265238"],
  ["mail", "Email", "info@sukoonhealth.com", "mailto:info@sukoonhealth.com"],
  [
    "message",
    "WhatsApp",
    "Chat with us",
    "https://api.whatsapp.com/send?phone=918448156500",
  ],
];

export default function DetailsAndForm({ centres }) {
  return (
    <section id="contact">
      <div className="wrap enquiry-layout">
        <div className="direct-links">
          <div className="eyebrow">Reach us directly</div>
          <h2>Speak to our care team</h2>
          {channels.map(([icon, label, text, href]) => (
            <a href={href} key={label}>
              <Icon name={icon} />
              <span>
                <small>{label}</small>
                {text}
              </span>
            </a>
          ))}
          <aside>
            <b>In a crisis right now?</b>
            <br />
            Call <a href={phone}>+91 84481 56500</a>. Our helpline is staffed 24
            hours a day, every day.
          </aside>
        </div>
        <EnquiryForm centres={centres} />
      </div>
    </section>
  );
}

export function EnquiryForm({ centres, virtual = false }) {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [code, setCode] = useState("91");
  const sending = status === "sending";
  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const { centre, consent, ...data } = Object.fromEntries(
      Array.from(new FormData(form), ([key, value]) => [key, value.trim()]),
    );
    const invalid = getInTouchValidatedataObj(data);
    const number = parsePhoneNumber(
      data.phone.startsWith("+") ? data.phone : "+" + code + data.phone,
    );
    if (!number?.isValid() || number.countryCallingCode !== code)
      invalid.phone = "Enter a valid number for the selected country code.";
    if (!consent)
      invalid.consent = "Please confirm we can contact you about your enquiry.";
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) {
      form.elements.namedItem(first).focus();
      return;
    }
    data.phone = number.number;
    data.country = countries.find((c) => c.value === data.country).label;
    if (centre)
      data.information = ["Nearest centre: " + centre, data.information]
        .filter(Boolean)
        .join("\n");
    setStatus("sending");
    try {
      const result = await postMethod(virtual ? "virtual-consultations" : "get-in-touches", { data });
      if (![200, 201].includes(result?.status)) {
        setStatus(process.env.NODE_ENV === "development" ? "preview" : "error");
        return;
      }
    } catch {
      setStatus("error");
      return;
    }
    setStatus("success");
    captureLeadToLsq({
      leadData: { ...data, websiteUrl: window.location.href },
      searchBy: "Phone",
    });
  }
  function field(name) {
    return {
      id: "enquiry-" + name,
      name,
      required: true,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] ? name + "-error" : undefined,
      onChange: () => setErrors((prev) => ({ ...prev, [name]: null })),
    };
  }
  function error(name) {
    return (
      errors[name] && (
        <span className="error" role="alert" id={name + "-error"}>
          {errors[name]}
        </span>
      )
    );
  }
  return (
    <div className="callback enquiry">
      <div className="eyebrow">Send us a message</div>
      <h2 id="enquiry-title">{virtual ? "Free virtual consultation" : "How can we help?"}</h2>
      {status === "success" ? (
        <p role="status">Thank you. We’ve received your message.</p>
      ) : (
        <>
          <p>
            We usually respond within one working day. Fields marked * are
            required.
          </p>
          <form onSubmit={submit} noValidate>
            <div className="fields">
              <div>
                <label htmlFor="enquiry-name">Name *</label>
                <input
                  {...field("name")}
                  autoComplete="name"
                  placeholder="Your full name"
                />
                {error("name")}
              </div>
              <div>
                <label htmlFor="enquiry-email">Email *</label>
                <input
                  {...field("email")}
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                />
                {error("email")}
              </div>
              <div>
                <label htmlFor="enquiry-country">Country</label>
                <select
                  id="enquiry-country"
                  name="country"
                  defaultValue="IN"
                  autoComplete="country"
                  onChange={(e) => {
                    if (getCountries().includes(e.target.value))
                      setCode(getCountryCallingCode(e.target.value));
                  }}
                >
                  {countries.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="enquiry-phone">Phone number *</label>
                <div className="dial">
                  <select
                    aria-label="Country code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  >
                    {codes.map((c) => (
                      <option key={c} value={c}>
                        +{c}
                      </option>
                    ))}
                  </select>
                  <input
                    {...field("phone")}
                    type="tel"
                    autoComplete="tel-national"
                    placeholder="98765 43210"
                  />
                </div>
                {error("phone")}
              </div>
              {centres && (
                <div className="wide">
                  <label htmlFor="nearest">Nearest centre</label>
                  <select name="centre" id="nearest">
                    <option value="">Select a centre (optional)</option>
                    {centres.map((c) => (
                      <option key={c.city}>{c.city}</option>
                    ))}
                  </select>
                </div>
              )}
              <div className="wide">
                <label htmlFor="enquiry-message">Message</label>
                <textarea
                  id="enquiry-message"
                  name="information"
                  rows={3}
                  maxLength={1000}
                  placeholder="Tell us a little about what you need. Share only what you are comfortable sharing."
                />
              </div>
              <div className="wide">
                <label className="permission">
                  <input
                    type="checkbox"
                    {...field("consent")}
                    defaultChecked
                  />
                  I agree to be contacted by the Sukoon care team about this
                  enquiry.
                </label>
                {error("consent")}
              </div>
            </div>
            <Button
              type="submit"
              disabled={sending}
              aria-busy={sending}
              arrow
            >
              {sending ? "Sending…" : "Submit"}
            </Button>
            {status === "preview" && (
              <p role="status">
                Messages are disabled in the local preview.
              </p>
            )}
            {status === "error" && (
              <p className="error" role="alert">
                We couldn’t send your message. Please try again or call us.
              </p>
            )}
            <p className="fine">
              <Icon name="lock" /> Your information is 100% safe and secure.
            </p>
          </form>
        </>
      )}
    </div>
  );
}
