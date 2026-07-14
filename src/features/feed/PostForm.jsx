import { useState } from "react";
import styles from "./PostForm.module.css";
import { RegistrationModal } from "./RegistrationModal";

export function PostForm() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim() || !body.trim()) {
      setErrorMessage("제목과 내용을 모두 입력해주세요.");
      return;
    }

    setErrorMessage("");
    setTitle("");
    setBody("");
    setIsModalOpen(true);
  };

  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.heading}>
          <p>NEW POST</p>
          <h3>게시글 입력</h3>
        </div>

        <label>
          <span>Title</span>
          <input
            name="title"
            onChange={(event) => setTitle(event.target.value)}
            placeholder="제목을 입력하세요"
            type="text"
            value={title}
          />
        </label>

        <label>
          <span>Body</span>
          <textarea
            name="body"
            onChange={(event) => setBody(event.target.value)}
            placeholder="내용을 입력하세요"
            rows="5"
            value={body}
          />
        </label>

        <div className={styles.actions}>
          <p aria-live="polite">{errorMessage}</p>
          <button type="submit">입력 완료</button>
        </div>
      </form>

      {isModalOpen && (
        <RegistrationModal onClose={() => setIsModalOpen(false)} />
      )}
    </>
  );
}
