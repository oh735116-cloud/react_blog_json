import { useState, useEffect } from "react";
import "./App.css";
import { HeroSection } from "./components/HeroSection";
import { PageFooter } from "./components/PageFooter";
import { SiteHeader } from "./components/SiteHeader";
import { FeedSection } from "./features/feed/FeedSection";
import { ContentSwitcher } from "./features/shared/ContentSwitcher";
import { UserSection } from "./features/users/UserSection";

async function callDataPlaceHolder(resource) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/${resource}`,
  );
  if (!response.ok) {
    throw new Error(`${resource} 요청 실패: ${response.status}`);
  }

  const resData = await response.json();
  if (!Array.isArray(resData)) {
    throw new Error(`${resource} 응답이 배열이 아닙니다.`);
  }
  return resData;
}

function App() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeView, setActiveView] = useState("posts");
  useEffect(() => {
    Promise.all([
      callDataPlaceHolder("posts").then(setPosts),
      callDataPlaceHolder("users").then(setUsers),
    ])
      .catch((error) => {
        console.error("JSONPlaceholder 데이터를 불러오지 못했습니다.", error);
      });
  }, []);
  return (
    <div className="app" id="top">
      <a className="skip-link" href="#main-content">
        본문으로 바로가기
      </a>

      <SiteHeader />

      <main className="main" id="main-content">
        <HeroSection />

        <ContentSwitcher activeView={activeView} onChange={setActiveView} />
        {activeView === "posts" ? (
          <FeedSection posts={posts} />
        ) : (
          <UserSection users={users} />
        )}
      </main>

      <PageFooter />
    </div>
  );
}

export default App;

/*
 * API 학습 코드는 App 컴포넌트의 posts 상태 선언 바로 아래에 작성하세요.
 * 1. React import에 useEffect를 추가합니다.
 * 2. useEffect(() => { ... }, []) 안에 제공한 fetch 코드를 붙여 넣습니다.
 * 3. /posts 응답은 배열이므로 setPosts(json)으로 저장해 화면과 연결합니다.
 * 참고: StrictMode 개발 환경에서는 effect가 두 번 실행되어 로그가 두 번 보일 수 있습니다.
 */
