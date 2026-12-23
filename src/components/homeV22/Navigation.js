import React, { useState, useRef, useEffect } from "react";
import logo from "../../images/header/responsive_header_logo_1199.svg";
import content from "./content.json";
import { Icon, Button, phone, booking } from "./ui";
import ConditionsMenu from "./ConditionsMenu";

const { more, hospitals, services, footer, social } = content;

const menu = [
  ["Rehab", "/rehabilitation-services/alcohol-deaddiction-in-india/"],
  ["Psychiatric Hospitals", hospitals],
  ["Experts", "/our-doctors/"],
  ["Services", services],
  ["Conditions", null],
  ["Blog", "/blog/"],
  ["More", more],
];
function Links({ links }) {
  return links.map(([name, url]) => (
    <a key={name} href={url}>
      {name}
    </a>
  ));
}
function Menu({ close }) {
  const [active, set] = useState(null);
  const triggers = useRef({});
  return (
    <nav
      aria-label="Main"
      onKeyDown={(e) => {
        if (e.key === "Escape" && active) {
          e.stopPropagation();
          triggers.current[active].focus();
          set(null);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(null);
      }}
    >
      {menu.map(([name, target]) => {
        const open = name === active;
        if (typeof target === "string")
          return (
            <a key={name} onFocus={() => set(null)} href={target}>
              {name}
            </a>
          );
        return (
          <div
            key={name}
            className={name === "Conditions" ? "group condition-group" : "group"}
            onMouseEnter={() => {
              if (matchMedia("(hover:hover) and (min-width:1181px)").matches)
                set(name);
            }}
            onMouseLeave={(e) => {
              if (
                !e.currentTarget.contains(document.activeElement) &&
                matchMedia("(min-width:1181px)").matches
              )
                set(null);
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) set(null);
            }}
          >
            <button
              ref={(el) => (triggers.current[name] = el)}
              aria-expanded={open}
              onClick={(e) =>
                set(
                  open &&
                    (!e.detail ||
                      !matchMedia("(hover:hover) and (min-width:1181px)")
                        .matches)
                    ? null
                    : name,
                )
              }
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  set(name);
                  requestAnimationFrame(() =>
                    triggers.current[name].nextElementSibling
                      .querySelector("a")
                      ?.focus(),
                  );
                }
              }}
            >
              {name}
              <Icon name="chevron-down" />
            </button>
            <div
              className={"drop " + (name === "Services" ? "mega" : "")}
              inert={open ? undefined : ""}
            >
              {name === "Conditions" ? (
                open && <ConditionsMenu mobile={Boolean(close)} />
              ) : name === "Services" ? (
                ["Inpatient", "Rehabilitation", "Outpatient"].map(
                  (title, i) => (
                    <div key={title}>
                      <b>{title}</b>
                      <Links
                        links={target.slice(
                          i * 6,
                          i === 2 ? undefined : i * 6 + 6,
                        )}
                      />
                    </div>
                  ),
                )
              ) : (
                <Links links={target} />
              )}
            </div>
          </div>
        );
      })}
      {close && <Button href={booking}>Book Appointment</Button>}
    </nav>
  );
}
export function Header() {
  const drawer = useRef(null);
  useEffect(() => {
    const mq = matchMedia("(min-width:1181px)");
    const close = () => drawer.current?.close();
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header>
        <div className="hotline dark">
          <a href={phone}>
            <Icon name="phone" />
            24x7 Mental Health Emergency Helpline:{" "}
            <strong>+91 8448156500</strong>
          </a>
        </div>
        <div className="topbar">
          <button
            className="mobile"
            aria-label="Open menu"
            onClick={() => drawer.current.showModal()}
          >
            <Icon name="menu" />
          </button>
          <a href="/" className="brand">
            <img src={logo} alt="Sukoon Health" />
          </a>
          <Menu />
          <Button href={booking}>Book Appointment</Button>
        </div>
      </header>
      <div className="mobile dock">
        <button onClick={() => drawer.current.showModal()}>
          <Icon name="menu" />
          Menu
        </button>
        <Button href={phone}>
          <Icon name="phone" />
          24/7 Emergency
        </Button>
      </div>
      <dialog
        ref={drawer}
        aria-label="Navigation"
        className="drawer"
        onClick={(e) => {
          if (e.target === drawer.current) drawer.current.close();
        }}
      >
        <div>
          <button
            className="close"
            aria-label="Close menu"
            onClick={() => drawer.current.close()}
          >
            <Icon name="x" />
          </button>
          <Menu close />
        </div>
      </dialog>
      <a
        className="mobile whatsapp"
        href="https://api.whatsapp.com/send?phone=918448156500"
        aria-label="Chat on WhatsApp"
      >
        <Icon name="message" />
      </a>
    </>
  );
}
const channels = ["facebook", "twitter", "linkedin", "instagram", "youtube"];
export function Footer() {
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <a href="/" className="plate">
              <img src={logo} alt="Sukoon Health" />
            </a>
            <p>
              A chain of inpatient psychiatric hospitals and rehabilitation
              centres across India. Built around one outcome: Recovery.
            </p>
            <div className="social">
              {social.map((href, i) => (
                <a href={href} key={href} aria-label={channels[i]}>
                  {i === 1 ? "X" : <Icon name={channels[i]} />}
                </a>
              ))}
            </div>
            <a href={phone}>
              <Icon name="phone" />
              +91 8448156500
            </a>
            <a href="tel:+911244265238">
              <Icon name="phone" />
              +91 1244265238
            </a>
            <a href="mailto:admissions@sukoonhealth.com">
              <Icon name="mail" />
              admissions@sukoonhealth.com
            </a>
          </div>
          {footer.map(([[title], ...links]) => (
            <div key={title}>
              <h3>{title}</h3>
              <div>
                <Links links={links} />
              </div>
            </div>
          ))}
        </div>
        <div className="legal">
          <p>
            SUKOON HEALTHCARE SERVICES PRIVATE LIMITED
            <br />
            (CIN: U74999DL2019PTC349582), 31, Okhla Phase III, Okhla Industrial
            Estate, New Delhi, Delhi, 110020
          </p>
          <p>
            © {new Date().getFullYear()} Sukoon Health &nbsp; | &nbsp; All
            rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
