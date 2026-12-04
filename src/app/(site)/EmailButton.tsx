"use client";

import { useState } from "react";

/**
 * The "Email Us" button.
 *
 * A plain mailto link only works when the visitor's device has an email app
 * set up to open it. Phones almost always do. Many computers do not, because
 * people read their email in a browser (Gmail, Outlook on the web), and then
 * the button silently does nothing.
 *
 * So the button now opens a small choice instead: the visitor's email app,
 * Gmail, Outlook, or simply copying the address. Every option starts a new
 * message to the address below with the subject already filled in.
 */

const ADDRESS = "info@linchpineducation.com";
const SUBJECT = "Enquiry from the Linchpin Education website";

const subject = encodeURIComponent(SUBJECT);
const LINKS = {
  app: `mailto:${ADDRESS}?subject=${subject}`,
  gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${ADDRESS}&su=${subject}`,
  outlook: `https://outlook.office.com/mail/deeplink/compose?to=${ADDRESS}&subject=${subject}`,
};

export function EmailButton() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard can be blocked; the address is shown below the buttons anyway.
    }
  }

  return (
    <div className="email-choice">
      <button
        type="button"
        className="btn-contact btn-gold"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 7l10 7 10-7" /></svg>
        Email Us
      </button>
      {open && (
        <div className="email-menu" role="menu">
          <a role="menuitem" href={LINKS.app}>Open my email app</a>
          <a role="menuitem" href={LINKS.gmail} target="_blank" rel="noopener">Write in Gmail</a>
          <a role="menuitem" href={LINKS.outlook} target="_blank" rel="noopener">Write in Outlook</a>
          <button role="menuitem" type="button" onClick={copyAddress}>
            {copied ? "Address copied" : "Copy the address"}
          </button>
        </div>
      )}
    </div>
  );
}
