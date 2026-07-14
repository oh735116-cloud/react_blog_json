import styles from "./HeroSection.module.css";
import { ArrowIcon, SparkIcon } from "../ui/Icons";
import favicon from "../../public/favicon.svg";
export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <figure className={styles.visual}>
        <div className={styles.endpoint}>
          <span>GET</span>
          <code>jsonplaceholder.typicode.com/posts</code>
        </div>
        <pre
          className={styles.response}
          aria-label="JSONPlaceholder 게시글 응답 구조"
        >
          <img src="favicon.svg" />
        </pre>
        <figcaption className={styles.caption}>
          <span>
            <small>RESPONSE SHAPE</small>네 개의 필드를 먼저 관찰해보세요.
          </span>
          <span className={styles.step}>STEP 01</span>
        </figcaption>
      </figure>
    </section>
  );
}
