import styles from "./FeedGrid.module.css";
import { PostCard } from "./PostCard";

export function PostGrid({ posts }) {
  return (
    <div
      className={`${styles.grid} ${posts.length === 1 ? styles.single : ""}`}
      data-post-grid
    >
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
