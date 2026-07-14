import styles from "../shared/CollectionCard.module.css";

export function UserCard({ user }) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <span>USER #{user.id}</span>
        <span>@{user.username}</span>
      </header>

      <div className={styles.body}>
        <p className={styles.label}>JSONPLACEHOLDER RESPONSE</p>
        <h3>{user.name}</h3>
        <p className={styles.content}>{user.email}</p>
        <p className={styles.content}>{user.company.name}</p>
        <p className={styles.content}>{user.phone}</p>
      </div>

      <footer className={styles.footer}>
        <span className={styles.avatar} aria-hidden="true">
          {user.name.charAt(0)}
        </span>
        <span>{user.address.city}</span>
        <code>{user.website}</code>
      </footer>
    </article>
  );
}
