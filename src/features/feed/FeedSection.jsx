import { EmptyState } from "./EmptyState";
import { PostGrid } from "./PostGrid";
import { PostForm } from "./PostForm";
import { CollectionSection } from "../shared/CollectionSection";

export function FeedSection({ posts }) {
  return (
    <CollectionSection count={posts.length} countLabel="개의 글" id="posts" title="불러온 게시글">
      <PostForm />
      {posts.length > 0 ? <PostGrid posts={posts} /> : <EmptyState />}
    </CollectionSection>
  );
}
