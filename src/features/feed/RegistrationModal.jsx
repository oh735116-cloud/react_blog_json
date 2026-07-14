import { useEffect, useRef } from "react";
import styles from "./RegistrationModal.module.css";

export function RegistrationModal({ onClose }) {
  const confirmButtonRef = useRef(null);

  useEffect(() => {
    const previouslyFocusedElement = document.activeElement;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    confirmButtonRef.current?.focus();
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocusedElement?.focus();
    };
  }, [onClose]);

  return (
    <div className={styles.backdrop}>
      <dialog
        open
        aria-labelledby="registration-modal-title"
        aria-modal="true"
        className={styles.modal}
      >
        <span className={styles.mark} aria-hidden="true">✓</span>
        <p className={styles.kicker}>POST COMPLETE</p>
        <h2 id="registration-modal-title">등록되었습니다</h2>
        <p>입력한 게시글이 정상적으로 등록되었습니다.</p>
        <button onClick={onClose} ref={confirmButtonRef} type="button">
          확인
        </button>
      </dialog>
    </div>
  );
}
