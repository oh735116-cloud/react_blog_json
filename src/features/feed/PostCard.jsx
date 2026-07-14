import styles from "../shared/CollectionCard.module.css";

export function PostCard({ post }) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <span>POST #{post.id}</span>
        <span>USER {post.userId}</span>
      </header>

      <div className={styles.body}>
        <p className={styles.label}>JSONPLACEHOLDER RESPONSE</p>
        <h3>{post.title}</h3>
        <p className={styles.content}>{post.body}</p>
      </div>

      <footer className={styles.footer}>
        <span className={styles.avatar} aria-hidden="true">
          {post.userId}
        </span>
        <span>user {post.userId}</span>
        <code>id: {post.id}</code>
      </footer>
    </article>
  );
}
