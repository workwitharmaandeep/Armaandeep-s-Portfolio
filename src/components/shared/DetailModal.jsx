import React, { useEffect, useRef } from 'react';
import './DetailModal.css';

export default function DetailModal({
  isOpen,
  onClose,
  titleId,
  title,
  meta,
  children,
}) {
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const isOutsideDialog = (event, dialog) => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  // Fallback for browsers without native closedby="any" support (e.g. Safari)
  const handleDialogPointerDown = (event) => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    pressedOutsideRef.current = isOutsideDialog(event, dialog);
  };

  const handleDialogPointerUp = (event) => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    if (pressedOutsideRef.current && isOutsideDialog(event, dialog)) {
      dialog.close();
    }
    pressedOutsideRef.current = false;
  };

  return (
    <dialog
      ref={dialogRef}
      className="detail-dialog"
      closedby="any"
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={handleDialogPointerDown}
      onPointerUp={handleDialogPointerUp}
    >
      {isOpen && (
        <div className="detail-dialog-panel">
          <div className="detail-dialog-header">
            <div>
              {meta && <p className="detail-dialog-meta">{meta}</p>}
              <h1 id={titleId} className="detail-dialog-title">
                {title}
              </h1>
            </div>
            <button
              type="button"
              className="detail-dialog-close"
              onClick={() => dialogRef.current?.close()}
              aria-label={`Close ${title} details`}
            >
              ✕
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
