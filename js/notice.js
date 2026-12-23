/* notice.js - 공지사항 페이지 (공지 목록, 자주 묻는 질문) */

let noticeCat = '전체';   // 지금 고른 분류
let noticeWord = '';      // 검색어

/* ---------- 1. 공지 목록 ---------- */
const catColors = { 공지: '', 행사소식: 'yellow', 운영안내: 'green' };

// 고정 공지가 먼저, 나머지는 최신 글이 위로 오게 순서 정하기
const sorted = [
  ...NOTICES.filter(n => n.pin),
  ...NOTICES.filter(n => !n.pin).reverse()
];

function drawNotices() {
  let html = '';

  for (const n of sorted) {
    // 조건에 안 맞으면 건너뛰기
    if (noticeCat != '전체' && n.cat != noticeCat) continue;
    if (!(n.title + n.body).includes(noticeWord)) continue;

    html += `
      <div class="acc notice-item">
        <button class="acc-btn">
          <span class="badge ${catColors[n.cat]}">${n.pin ? '📌 ' : ''}${n.cat}</span>
          <span>${n.title}</span>
          <span class="date">${n.date}</span>${iconChev}
        </button>
        <div class="acc-panel">${n.body}</div>
      </div>`;
  }

  setHTML('noticeList', html || '<div class="empty">검색 결과가 없어요.</div>');
  markTab('noticeTabs', noticeCat);
  setAccordion();   // 새로 만든 공지도 펼치기/접기 되도록
}

// 분류 탭
function changeNoticeCat(cat) {
  noticeCat = cat;
  drawNotices();
}

// 검색창
document.getElementById('noticeSearch').oninput = function () {
  noticeWord = this.value.trim();
  drawNotices();
};


/* ---------- 2. 자주 묻는 질문 ---------- */
let faqHTML = '';
for (const f of FAQS) {
  faqHTML += `
    <div class="acc faq">
      <button class="acc-btn">${f.q}${iconChev}</button>
      <div class="acc-panel">${f.a}</div>
    </div>`;
}
setHTML('faqList', faqHTML);

drawNotices();
