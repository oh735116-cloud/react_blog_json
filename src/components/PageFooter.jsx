import { ArrowIcon } from "../ui/Icons";

export function PageFooter() {
  return (
    <footer className="footer" id="about">
      <div className="footer-cta" id="footer-cta">
        <p className="section-kicker">YOUR NEXT STEP</p>
        <h2>응답을 확인했다면 화면 상태로 연결해보세요.</h2>
        <p>
          처음에는 console에서 JSON을 관찰하고, 다음에는 setPosts로 저장해보세요.
          성공한 뒤 loading과 error 상태를 차례대로 추가하면 됩니다.
        </p>
        <a href="#feed">
          결과 영역으로 돌아가기
          <ArrowIcon />
        </a>
      </div>
      <div className="footer-meta">
        <a className="footer-brand" href="#top">
          morrow<span>.</span>
        </a>
        <p>A small playground for learning React fetch.</p>
        <p>© 2026 Morrow Archive</p>
      </div>
    </footer>
  );
}
