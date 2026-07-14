import styles from "./SiteHeader.module.css";
import { PenIcon } from "../ui/Icons";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#top" aria-label="Morrow 홈">
          <span className={styles.brandMark} aria-hidden="true">
            <span />
            <span />
          </span>
          <span>morrow</span>
          <span className={styles.brandDot}>.</span>
        </a>

        <nav className={styles.actions} aria-label="빠른 메뉴">
          <a className={styles.writeButton} href="#footer-cta">
            <PenIcon />
            <span>학습 안내</span>
          </a>
          <a className={styles.profile} href="#about" aria-label="Morrow 소개">
            M
          </a>
        </nav>
      </div>
    </header>
  );
}
