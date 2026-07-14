import styles from "./FeedGrid.module.css";

export function EmptyState() {
  return (
    <div aria-live="polite" className={styles.empty}>
      <p className={styles.emptyLabel}>WAITING FOR DATA</p>
      <h3>아직 불러온 게시글이 없습니다.</h3>
      <p>App.jsx 마지막의 학습 주석을 읽고 첫 API 요청을 직접 작성해보세요.</p>
      <code className={styles.emptyPath}>src/App.jsx</code>
    </div>
  );
}
