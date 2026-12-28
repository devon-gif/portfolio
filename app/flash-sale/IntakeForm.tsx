"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { SALE_INBOX, SALE_PACKAGES, findSalePackage } from "@/lib/flash-sale";
import { CHOOSE_EVENT } from "./ChooseLink";
import s from "./sale.module.css";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string; mailto?: string };

function mailtoFor(values: Record<string, string>) {
  const chosen = findSalePackage(values.package);
  const body = [
    `Package: ${chosen ? `${chosen.name} ($${chosen.price})` : ""}`,
    `Name: ${values.name}`,
    `Business: ${values.business}`,
    `Email: ${values.email}`,
    `Existing website: ${values.website}`,
    `Requested completion date: ${values.date}`,
    "",
    "Project description:",
    values.description.slice(0, 1200),
    "",
    "Brand assets or links:",
    values.assets.slice(0, 500),
  ].join("\n");
  return `mailto:${SALE_INBOX}?subject=${encodeURIComponent(`New Year sale: ${chosen?.name ?? "request"}`)}&body=${encodeURIComponent(body)}`;
}

export function IntakeForm() {
  const [selected, setSelected] = useState("homepage-concept");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const chosen = findSalePackage(selected);

  useEffect(() => {
    const choose = (id: string) => {
      if (!findSalePackage(id)) return;
      setSelected(id);
      setStatus((now) => (now.kind === "sent" ? { kind: "idle" } : now));
    };
    const onChoose = (event: Event) => choose((event as CustomEvent<string>).detail);
    window.addEventListener(CHOOSE_EVENT, onChoose);
    // Lets a post or email link straight to one package: /flash-sale?package=menu-flyer#request
    const fromLink = new URLSearchParams(window.location.search).get("package");
    const timer = fromLink ? window.setTimeout(() => choose(fromLink), 0) : undefined;
    return () => {
      window.removeEventListener(CHOOSE_EVENT, onChoose);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (status.kind === "sent") done.current?.focus();
  }, [status.kind]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === "sending") return;
    const values = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    setStatus({ kind: "sending" });
    try {
      const response = await fetch("/api/flash-sale", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as { ok: boolean; error?: string; field?: string };
      if (result.ok) {
        setStatus({ kind: "sent" });
        return;
      }
      if (result.field) {
        const field = form.current?.elements.namedItem(result.field);
        if (field instanceof HTMLElement) field.focus();
        setStatus({ kind: "error", message: result.error ?? "Please check the form." });
        return;
      }
      setStatus({ kind: "error", message: result.error ?? "Your request did not send.", mailto: mailtoFor(values) });
    } catch {
      setStatus({ kind: "error", message: "Your request did not send.", mailto: mailtoFor(values) });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className={s.sent} ref={done} tabIndex={-1}>
        <h3>Your request is in.</h3>
        <p>
          I will read it and reply by email to confirm the scope, whether your date works, and how to pay.
          Nothing has been charged.
        </p>
        <button type="button" className={s.textButton} onClick={() => setStatus({ kind: "idle" })}>Send another request</button>
      </div>
    );
  }

  return (
    <form ref={form} className={s.form} onSubmit={submit}>
      <div className={s.fieldWide}>
        <label htmlFor="fs-package">Package</label>
        <select id="fs-package" name="package" value={selected} onChange={(event) => setSelected(event.target.value)}>
          {SALE_PACKAGES.map((p) => <option key={p.id} value={p.id}>{`$${p.price}: ${p.name}`}</option>)}
        </select>
        {chosen ? <p className={s.hint} aria-live="polite">{chosen.get} Please have ready: {chosen.send.charAt(0).toLowerCase() + chosen.send.slice(1)}</p> : null}
      </div>
      <div>
        <label htmlFor="fs-name">Name</label>
        <input id="fs-name" name="name" autoComplete="name" required maxLength={160} />
      </div>
      <div>
        <label htmlFor="fs-business">Business name</label>
        <input id="fs-business" name="business" autoComplete="organization" required maxLength={200} />
      </div>
      <div>
        <label htmlFor="fs-email">Email</label>
        <input id="fs-email" name="email" type="email" autoComplete="email" required maxLength={254} />
      </div>
      <div>
        <label htmlFor="fs-website">Existing website <em>optional</em></label>
        <input id="fs-website" name="website" inputMode="url" autoComplete="url" autoCapitalize="none" maxLength={400} placeholder="yourbusiness.com" />
      </div>
      <div className={s.fieldWide}>
        <label htmlFor="fs-description">What do you need?</label>
        <textarea id="fs-description" name="description" rows={5} required minLength={10} maxLength={5000} />
      </div>
      <div>
        <label htmlFor="fs-assets">Link to brand assets <em>optional</em></label>
        <input id="fs-assets" name="assets" maxLength={2000} autoCapitalize="none" placeholder="Google Drive, Dropbox or Canva link" />
      </div>
      <div>
        <label htmlFor="fs-date">Date you need it by <em>optional</em></label>
        <input id="fs-date" name="date" type="date" />
      </div>
      <div className={s.trap} aria-hidden="true">
        <label htmlFor="fs-check">Leave this empty</label>
        <input id="fs-check" name="hp_check" tabIndex={-1} autoComplete="off" />
      </div>
      <div className={s.fieldWide}>
        <button type="submit" className={s.primary} disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : "Send my request"}
        </button>
        <p className={s.hint}>No payment now. I confirm scope and availability first, then send a payment link.</p>
        <div role="alert" className={s.error}>
          {status.kind === "error" ? (
            <p>
              {status.message}{" "}
              {status.mailto ? <a href={status.mailto}>Email it to me instead</a> : null}
              {status.mailto ? ". Your details are filled in." : null}
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}
