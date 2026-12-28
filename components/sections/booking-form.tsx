"use client";

import Script from "next/script";
import { FormEvent, useEffect, useState } from "react";
import { ArrowIcon } from "./shared";

const CARE_OPTIONS = ["Scaling", "Emergency", "Whitening", "Other type of care"] as const;
const TIME_OPTIONS = ["9:00 AM", "10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"];
const STEPS = ["Care Type", "Date & Time", "Confirmation"] as const;

// Your Calendly event link, for example https://calendly.com/your-studio/visit
const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() ?? "";

type Step = 1 | 2 | 3;

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void;
    };
  }
}

function calendlyEmbedUrl(care: string) {
  try {
    const url = new URL(CALENDLY_URL);
    url.searchParams.set("hide_gdpr_banner", "1");
    url.searchParams.set("hide_event_type_details", "1");
    url.searchParams.set("background_color", "f9faf7");
    url.searchParams.set("text_color", "17343c");
    url.searchParams.set("primary_color", "29464e");
    if (care) url.searchParams.set("a1", care);
    return url.toString();
  } catch {
    return "";
  }
}

const fieldClass =
  "h-11 w-full rounded-full border border-[#b8c8ca] bg-transparent px-4 text-sm outline-none transition focus:border-[#29464e] focus:ring-2 focus:ring-[#29464e]/15";

const optionClass =
  "w-full rounded-xl border border-[#d5e0e2] bg-white px-4 py-4 text-left text-[15px] text-[#17343c] transition hover:border-[#29464e] focus-visible:border-[#29464e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29464e]/15";

export function BookingForm() {
  const [step, setStep] = useState<Step>(1);
  const [care, setCare] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [heldOnCalendly, setHeldOnCalendly] = useState(false);
  const [calendlyReady, setCalendlyReady] = useState(false);

  const embedUrl = calendlyEmbedUrl(care);
  const usesCalendly = Boolean(embedUrl);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== "https://calendly.com") return;
      const data = event.data as { event?: string };
      if (data?.event === "calendly.event_scheduled") {
        setHeldOnCalendly(true);
        setError("");
        setStep(3);
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (step !== 2 || !embedUrl || !calendlyReady || !window.Calendly) return;
    const parent = document.getElementById("calendly-inline");
    if (!parent) return;
    parent.innerHTML = "";
    window.Calendly.initInlineWidget({ url: embedUrl, parentElement: parent });
    return () => {
      parent.innerHTML = "";
    };
  }, [step, embedUrl, calendlyReady]);

  function chooseCare(option: string) {
    setCare(option);
    setError("");
    setStep(2);
  }

  function chooseTime(option: string) {
    if (!date) {
      setError("Choose a date first.");
      return;
    }
    setTime(option);
    setError("");
    setStep(3);
  }

  function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextPhone = phone.trim();
    const nextEmail = email.trim();

    if (!nextPhone) {
      setError("A phone number is required.");
      return;
    }

    if (nextEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
      setError("Enter a valid email, or leave it blank.");
      return;
    }

    setPhone(nextPhone);
    setEmail(nextEmail);
    setError("");
    setConfirmed(true);
  }

  return (
    <div className="flex min-w-0 flex-col rounded-2xl bg-[#f9faf7] p-5 text-[#17343c] sm:p-8">
      <div className="mb-6 grid grid-cols-3 overflow-hidden rounded-xl border border-[#e4ecec] bg-[#eef4f6]">
        {STEPS.map((label, index) => {
          const number = (index + 1) as Step;
          const active = step === number;
          return (
            <button
              key={label}
              type="button"
              aria-current={active ? "step" : undefined}
              disabled={number > step || confirmed}
              onClick={() => {
                if (number < step) {
                  setError("");
                  setStep(number);
                }
              }}
              className={`flex items-center justify-center gap-2 px-2 py-3 text-xs sm:text-sm ${active ? "bg-white text-[#17343c]" : "text-[#68777a]"} ${number < step ? "cursor-pointer" : "cursor-default"} disabled:opacity-100`}
            >
              <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[11px] ${active ? "border-[#29464e] text-[#29464e]" : "border-[#b8c8ca]"}`}>
                {number}
              </span>
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </div>

      {confirmed ? (
        <div>
          <h3 className="font-serif text-2xl italic">You’re booked.</h3>
          <p className="mt-3 max-w-[420px] text-sm leading-6 text-[#343a3b]">
            {care ? `${care}. ` : ""}
            We’ll reach you at {phone}
            {email ? ` and ${email}` : ""}.
            {heldOnCalendly ? " Your time is held on the studio calendar." : date && time ? ` Requested for ${date} at ${time}.` : ""}
          </p>
        </div>
      ) : null}

      {!confirmed && step === 1 ? (
        <div>
          <h3 className="mb-4 text-lg font-medium tracking-tight sm:text-xl">What type of care do you need?</h3>
          <div className="flex flex-col gap-3">
            {CARE_OPTIONS.map((option) => (
              <button key={option} type="button" className={`${optionClass} ${care === option ? "border-[#29464e] bg-[#eef4f6]" : ""}`} onClick={() => chooseCare(option)}>
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {!confirmed && step === 2 ? (
        <div>
          <h3 className="mb-4 text-lg font-medium tracking-tight sm:text-xl">Choose a date and time</h3>
          {usesCalendly ? (
            <>
              <p className="mb-4 text-sm leading-6 text-[#68777a]">Pick an open time for your {care.toLowerCase()} visit. We’ll ask for your phone number next.</p>
              <div id="calendly-inline" className="h-[700px] overflow-hidden rounded-xl" />
              <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" onReady={() => setCalendlyReady(true)} />
            </>
          ) : (
            <>
              <label htmlFor="visit-date" className="mb-2 block text-sm">
                Date
              </label>
              <input id="visit-date" type="date" value={date} onChange={(event) => { setDate(event.target.value); setError(""); }} className={fieldClass} />
              <p className="mb-3 mt-4 text-sm">Time</p>
              <div className="flex flex-col gap-3">
                {TIME_OPTIONS.map((option) => (
                  <button key={option} type="button" className={`${optionClass} ${time === option ? "border-[#29464e] bg-[#eef4f6]" : ""}`} onClick={() => chooseTime(option)}>
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}
          {error ? <p className="mt-3 text-sm">{error}</p> : null}
          <button type="button" onClick={() => { setError(""); setStep(1); }} className="mt-5 text-sm font-semibold text-[#29464e]">
            Back
          </button>
        </div>
      ) : null}

      {!confirmed && step === 3 ? (
        <form onSubmit={confirm} noValidate>
          <h3 className="mb-4 text-lg font-medium tracking-tight sm:text-xl">Where should we reach you?</h3>
          <label htmlFor="visit-email" className="mb-2 block text-sm">
            Email <span className="text-[#68777a]">(optional)</span>
          </label>
          <input id="visit-email" name="email" type="email" autoComplete="email" value={email} onChange={(event) => { setEmail(event.target.value); setError(""); }} className={fieldClass} />
          <label htmlFor="visit-phone" className="mb-2 mt-4 block text-sm">
            Phone number
          </label>
          <input id="visit-phone" name="phone" type="tel" autoComplete="tel" required value={phone} onChange={(event) => { setPhone(event.target.value); setError(""); }} className={fieldClass} />
          {error ? <p className="mt-3 text-sm">{error}</p> : null}
          <div className="mt-6 flex items-center gap-5">
            <button type="submit" className="inline-flex w-fit items-center gap-3 rounded-full bg-[#29464e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#365a64]">
              Confirm <ArrowIcon />
            </button>
            <button type="button" onClick={() => { setError(""); setStep(2); }} className="text-sm font-semibold text-[#29464e]">
              Back
            </button>
          </div>
        </form>
      ) : null}
    </div>
  );
}
