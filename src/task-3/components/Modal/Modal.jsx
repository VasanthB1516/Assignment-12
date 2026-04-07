import { useEffect, useCallback, useId, useState } from "react";
import { createPortal } from "react-dom";
import useFocusTrap from "../../hooks/useFocusTrap";
import useScrollLock from "../../hooks/useScrollLock";
import "./Modal.css";

const CloseIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export default function Modal({
  isOpen = false,
  onClose,
  title = "Dialog",
  subtitle,
  icon,
  children,
  footer,
  primaryLabel = "Confirm",
  cancelLabel = "Cancel",
  onPrimary,
  maxWidth = "500px",
  accent = {},
}) {
  const titleId = useId();
  const descId = useId();

  const [isClosing, setIsClosing] = useState(false);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose?.();
    }, 200);
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        handleClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);
    return () => document.removeEventListener("keydown", handleKeyDown, true);
  }, [isOpen, handleClose]);

  const dialogRef = useFocusTrap(isOpen);

  useScrollLock(isOpen);

  const portalTarget = document.getElementById("portal-root");

  if (!isOpen && !isClosing) return null;

  if (!portalTarget) {
    console.warn("Modal: #portal-root not found in document.");
    return null;
  }

  const accentVars = {
    "--modal-max-width": maxWidth,
    "--modal-accent": accent.color || "var(--teal-500)",
    "--modal-accent-bg": accent.bg || "var(--teal-glow)",
    "--modal-accent-border": accent.border || "rgba(20,184,166,0.2)",
    "--modal-accent-glow": accent.glow || "var(--teal-glow)",
  };

  return createPortal(
    <div
      className={`modal-overlay${isClosing ? " is-closing" : ""}`}
      onClick={handleClose}
      aria-hidden={!isOpen}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="modal-dialog"
        style={accentVars}
        onClick={(e) => e.stopPropagation()}
        tabIndex={-1}
      >
        <div className="modal-header">
          <div className="modal-header-left">
            {icon && (
              <div className="modal-icon-wrap" aria-hidden="true">
                {icon}
              </div>
            )}
            <div className="modal-titles">
              <h2 id={titleId} className="modal-title">
                {title}
              </h2>
              {subtitle && <p className="modal-subtitle">{subtitle}</p>}
            </div>
          </div>

          <button
            className="modal-close-btn"
            onClick={handleClose}
            type="button"
            aria-label="Close dialog"
          >
            <CloseIcon />
          </button>
        </div>

        <div id={descId} className="modal-body">
          {children}
        </div>

        {footer !== null && (
          <>
            <div className="modal-divider" role="separator" />
            <div className="modal-footer">
              {footer ?? (
                <>
                  <button
                    type="button"
                    className="modal-btn modal-btn--ghost"
                    onClick={handleClose}
                  >
                    {cancelLabel}
                  </button>
                  <button
                    type="button"
                    className="modal-btn modal-btn--primary"
                    onClick={() => {
                      onPrimary ? onPrimary() : handleClose();
                    }}
                  >
                    {primaryLabel}
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>,

    portalTarget,
  );
}
