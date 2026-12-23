/* header.js - 모든 페이지에 똑같이 들어가는 상단 메뉴 */
document.querySelector('.header').innerHTML = `
  <div class="wrap">
    <a class="logo" href="index.html" aria-label="청소년 가을 버스킹 홈"><img class="logo-img" src="images/maple.png" alt="" width="30" height="30">청소년 가을 버스킹</a>
    <button class="menu-btn" aria-label="메뉴 열기"><svg class="ic"><use href="#i-menu"/></svg></button>
    <nav class="gnb" id="gnb">
      <a href="booths.html" data-nav="booths">부스 안내</a>
      <a href="stage.html" data-nav="stage">공연 일정</a>
      <a href="apply.html" data-nav="apply">참가 신청</a>
      <a href="location.html" data-nav="location">오시는 길</a>
      <a href="notice.html" data-nav="notice">공지사항</a>
      <a href="portfolio.html" data-nav="portfolio">프로젝트 소개</a>
    </nav>
  </div>
`;
