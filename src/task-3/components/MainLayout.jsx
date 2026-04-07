import React, { useState } from "react";
import "./MainLayout.css";
import Modal from "./Modal/Modal";

const ArrowIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const MODALS = [
  {
    id: "info",
    label: "Informational",
    name: "About this project",
    btnClass: "open-btn--teal",
    btnText: "Open modal",
    icon: "💡",
    title: "What is a Portal?",
    subtitle: "React internals — rendered outside #root",
    primaryLabel: "Got it",
    cancelLabel: "Close",
    accent: {
      color: "var(--teal-500)",
      bg: "var(--teal-glow)",
      border: "rgba(20,184,166,0.2)",
      glow: "var(--teal-glow)",
    },
    content: (
      <>
        <p>
          A <strong>React Portal</strong> lets you render a component's output
          into a different DOM node than its parent — in this case,{" "}
          <code
            style={{
              background: "var(--ivory-300)",
              padding: "1px 6px",
              borderRadius: 4,
              fontSize: 13,
            }}
          >
            #portal-root
          </code>{" "}
          which sits <em>outside</em> of{" "}
          <code
            style={{
              background: "var(--ivory-300)",
              padding: "1px 6px",
              borderRadius: 4,
              fontSize: 13,
            }}
          >
            #root
          </code>{" "}
          entirely.
        </p>
        <p>
          This is critical for modals, tooltips, and dropdowns — it ensures{" "}
          <code
            style={{
              background: "var(--ivory-300)",
              padding: "1px 6px",
              borderRadius: 4,
              fontSize: 13,
            }}
          >
            z-index
          </code>{" "}
          stacking never gets clipped by a parent's{" "}
          <code
            style={{
              background: "var(--ivory-300)",
              padding: "1px 6px",
              borderRadius: 4,
              fontSize: 13,
            }}
          >
            overflow: hidden
          </code>{" "}
          or transform context.
        </p>
        <p>
          Despite rendering elsewhere in the DOM, the component remains in its
          original position in the React tree — so context, events, and state
          still flow naturally from parent to child.
        </p>
      </>
    ),
  },
  {
    id: "danger",
    label: "Destructive action",
    name: "Delete confirmation",
    btnClass: "open-btn--rose",
    btnText: "Delete item",
    icon: "🗑️",
    title: "Delete this item?",
    subtitle: "This action cannot be undone",
    primaryLabel: "Yes, delete",
    cancelLabel: "Keep it",
    accent: {
      color: "var(--rose-400)",
      bg: "var(--rose-glow)",
      border: "rgba(251,113,133,0.2)",
      glow: "var(--rose-glow)",
    },
    content: (
      <p>
        You are about to permanently delete <strong>"Project Alpha v2"</strong>.
        All associated files, history, and collaborator access will be removed
        immediately and cannot be recovered.
      </p>
    ),
  },
  {
    id: "form",
    label: "Form inside modal",
    name: "Multi-field form",
    btnClass: "open-btn--violet",
    btnText: "Open form",
    icon: "✏️",
    title: "Edit your profile",
    subtitle: "Changes are saved immediately",
    primaryLabel: "Save changes",
    cancelLabel: "Discard",
    maxWidth: "520px",
    accent: {
      color: "var(--violet-400)",
      bg: "var(--violet-glow)",
      border: "rgba(167,139,250,0.2)",
      glow: "var(--violet-glow)",
    },
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {[
          {
            label: "Display name",
            id: "edit-name",
            type: "text",
            placeholder: "Jane Doe",
          },
          {
            label: "Email",
            id: "edit-email",
            type: "email",
            placeholder: "jane@example.com",
          },
          {
            label: "Bio",
            id: "edit-bio",
            type: "textarea",
            placeholder: "Tell us a little…",
          },
        ].map(({ label, id, type, placeholder }) => (
          <div
            key={id}
            style={{ display: "flex", flexDirection: "column", gap: 6 }}
          >
            <label
              htmlFor={id}
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.6px",
                textTransform: "uppercase",
                color: "var(--ink-300)",
              }}
            >
              {label}
            </label>
            {type === "textarea" ? (
              <textarea
                id={id}
                rows={3}
                placeholder={placeholder}
                style={{
                  padding: "10px 12px",
                  background: "var(--ivory-200)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  fontFamily: "Geist, sans-serif",
                  fontSize: 14,
                  color: "var(--ink-900)",
                  resize: "vertical",
                  outline: "none",
                }}
              />
            ) : (
              <input
                id={id}
                type={type}
                placeholder={placeholder}
                style={{
                  padding: "10px 12px",
                  background: "var(--ivory-200)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  fontFamily: "Geist, sans-serif",
                  fontSize: 14,
                  color: "var(--ink-900)",
                  outline: "none",
                }}
              />
            )}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "alert",
    label: "System alert",
    name: "Session expiring",
    btnClass: "open-btn--amber",
    btnText: "Trigger alert",
    icon: "⚠️",
    title: "Session expiring soon",
    subtitle: "You will be logged out in 2 minutes",
    primaryLabel: "Stay logged in",
    cancelLabel: "Log out now",
    accent: {
      color: "var(--amber-400)",
      bg: "var(--amber-glow)",
      border: "rgba(251,191,36,0.25)",
      glow: "var(--amber-glow)",
    },
    content: (
      <p>
        Your session will automatically expire due to inactivity. Click{" "}
        <strong>"Stay logged in"</strong> to extend your session, or{" "}
        <strong>"Log out now"</strong> to end it safely and protect your
        account.
      </p>
    ),
  },
];

export default function MainLayout() {
  const [openModal, setOpenModal] = useState(null);

  return (
    <div className="demo-page">
      <header className="demo-header">
        <div className="demo-eyebrow">
          <span>⎆</span> Portal + Accessibility
        </div>
        <h1 className="demo-title">
          Accessible <em>Modals</em>
          <br />
          with React Portal
        </h1>
        <p className="demo-desc">
          Fully accessible dialogs using <code>createPortal</code>,{" "}
          <code>role="dialog"</code>, <code>aria-modal</code>, focus trapping,
          ESC-to-close, and scroll locking.
        </p>
      </header>

      <div className="trigger-grid" role="list">
        {MODALS.map((m) => (
          <div className="trigger-card" role="listitem" key={m.id}>
            <span className="trigger-card__label">{m.label}</span>
            <span className="trigger-card__name">{m.name}</span>
            <button
              type="button"
              className={`open-btn ${m.btnClass}`}
              onClick={() => setOpenModal(m.id)}
              aria-haspopup="dialog"
            >
              {m.btnText} <ArrowIcon />
            </button>
          </div>
        ))}
      </div>
      <section className="a11y-notes" aria-label="Accessibility features">
        <h2 className="a11y-notes__title">
          <span>♿</span> Accessibility features in this modal
        </h2>
        <ul className="a11y-list">
          {[
            {
              badge: "ARIA",
              cls: "teal",
              text: 'role="dialog" + aria-modal="true" + aria-labelledby — screen readers announce the dialog title immediately on open.',
            },
            {
              badge: "FOCUS",
              cls: "violet",
              text: "Focus moves automatically to the first focusable element when the modal opens, and returns to the trigger button when it closes.",
            },
            {
              badge: "TRAP",
              cls: "violet",
              text: "Tab and Shift+Tab cycle only within the modal — focus never escapes to background content while the dialog is open.",
            },
            {
              badge: "ESC",
              cls: "rose",
              text: "Pressing Escape closes the modal from anywhere — the keyboard shortcut all users expect.",
            },
            {
              badge: "SCROLL",
              cls: "amber",
              text: "Background page scroll is locked while the modal is open. Scrollbar width is compensated to prevent layout shift.",
            },
            {
              badge: "PORTAL",
              cls: "teal",
              text: "Rendered into #portal-root via createPortal() — sits outside #root, immune to parent overflow clipping or z-index wars.",
            },
          ].map(({ badge, cls, text }) => (
            <li key={badge} className="a11y-item">
              <span className={`a11y-badge a11y-badge--${cls}`}>{badge}</span>
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </section>
      {MODALS.map((m) => (
        <Modal
          key={m.id}
          isOpen={openModal === m.id}
          onClose={() => setOpenModal(null)}
          title={m.title}
          subtitle={m.subtitle}
          icon={m.icon}
          primaryLabel={m.primaryLabel}
          cancelLabel={m.cancelLabel}
          maxWidth={m.maxWidth}
          accent={m.accent}
          onPrimary={() => setOpenModal(null)}
        >
          {m.content}
        </Modal>
      ))}
    </div>
  );
}
