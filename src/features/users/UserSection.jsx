import { EmptyState } from "../feed/EmptyState";
import { CollectionSection } from "../shared/CollectionSection";
import { UserGrid } from "./UserGrid";

export function UserSection({ users }) {
  return (
    <CollectionSection count={users.length} countLabel="명의 사용자" id="users" title="불러온 사용자">
      {users.length > 0 ? <UserGrid users={users} /> : <EmptyState />}
    </CollectionSection>
  );
}
