const VIEW_OPTIONS = [
  { id: "posts", label: "게시글 목록" },
  { id: "users", label: "사용자 목록" },
];

export function ContentSwitcher({ activeView, onChange }) {
  return (
    <nav className="content-switcher" id="feed" aria-label="목록 선택">
      {VIEW_OPTIONS.map((option) => (
        <button
          aria-pressed={activeView === option.id}
          className={activeView === option.id ? "is-active" : ""}
          key={option.id}
          onClick={() => onChange(option.id)}
          type="button"
        >
          {option.label}
        </button>
      ))}
    </nav>
  );
}
