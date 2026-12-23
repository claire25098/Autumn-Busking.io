/* footer.js - 모든 페이지에 똑같이 들어가는 푸터, 맨 위로 버튼, 알림창 */
document.querySelector('.footer').innerHTML = `
  <div class="wrap">
    <div>
      <div class="f-logo">청소년 가을 버스킹</div>
      <p>주최·운영: 청소년 가을 버스킹 운영팀 &nbsp;|&nbsp; 행사장: 순천 조례호수공원 야외광장</p>
      <p>본 사이트는 2026 효산고등학교 웹 포트폴리오 경진대회 1조 출품작이며, 행사 정보는 기획안을 바탕으로 구성한 예시입니다.</p>
      <p class="ai-credit">Made with <b>Claude AI</b> · 소스 코드는 Claude AI로 100% 바이브 코딩하여 작성했습니다.</p>
    </div>
    <div class="sns">
      <a href="#" aria-label="인스타그램 (준비 중)" onclick="toast('공식 SNS는 행사 1개월 전에 열려요!');return false;"><svg class="ic"><use href="#i-insta"/></svg></a>
      <a href="#" aria-label="유튜브 (준비 중)" onclick="toast('공연 영상은 행사 후 업로드될 예정이에요!');return false;"><svg class="ic"><use href="#i-youtube"/></svg></a>
    </div>
  </div>
`;

document.body.insertAdjacentHTML('beforeend', `
<button class="to-top" aria-label="맨 위로"><svg class="ic"><use href="#i-up"/></svg></button>
<div class="toast" id="toast"></div>
`);
