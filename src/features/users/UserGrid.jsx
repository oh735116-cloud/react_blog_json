import styles from "../feed/FeedGrid.module.css";
import { UserCard } from "./UserCard";

export function UserGrid({ users }) {
  return (
    <div className={styles.grid} data-user-grid>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
