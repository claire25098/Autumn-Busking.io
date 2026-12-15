/* =========================================================
   notice.js - 공지사항 페이지
   1. 공지 목록 (분류 탭 + 검색, 고정 공지는 맨 위)
   2. 자주 묻는 질문
   ========================================================= */

var noticeCat = '전체';
var noticeWord = '';

// 공지 하나를 아코디언 HTML로 만들어 주는 함수
function noticeHTML(n) {
  var color = 'green';
  if (n.cat == '공지') color = '';
  if (n.cat == '행사소식') color = 'yellow';

  var pinMark = '';
  if (n.pin) pinMark = '📌 ';

  return '<div class="acc notice-item">'
    + '<button class="acc-btn"><span class="badge ' + color + '">' + pinMark + n.cat + '</span>'
    + '<span>' + n.title + '</span><span class="date">' + n.date + '</span>' + iconChev + '</button>'
    + '<div class="acc-panel"><div><div class="in">' + n.body + '</div></div></div>'
    + '</div>';
}

// 이 공지를 보여줘도 되는지 (탭, 검색어 확인)
function isMatch(n) {
  if (noticeCat != '전체' && n.cat != noticeCat) return false;
  if (noticeWord != '' && (n.title + n.body).indexOf(noticeWord) == -1) return false;
  return true;
}

function drawNotices() {
  var html = '';

  // 고정 공지 먼저
  for (var i = 0; i < NOTICES.length; i++) {
    if (NOTICES[i].pin && isMatch(NOTICES[i])) {
      html += noticeHTML(NOTICES[i]);
    }
  }
  // 나머지는 최신 글이 위로 오도록 뒤에서부터
  for (var i = NOTICES.length - 1; i >= 0; i--) {
    if (!NOTICES[i].pin && isMatch(NOTICES[i])) {
      html += noticeHTML(NOTICES[i]);
    }
  }

  if (html == '') {
    html = '<div class="empty">검색 결과가 없어요.</div>';
  }
  document.getElementById('noticeList').innerHTML = html;

  // 탭 색칠
  var tabs = document.querySelectorAll('#noticeTabs button');
  for (var i = 0; i < tabs.length; i++) {
    if (tabs[i].getAttribute('data-cat') == noticeCat) {
      tabs[i].classList.add('on');
    } else {
      tabs[i].classList.remove('on');
    }
  }

  setAccordion();   // 새로 만든 공지도 펼치기/접기 되도록
}

// 분류 탭 (notice.html 에서 onclick 으로 부른다)
function changeNoticeCat(cat) {
  noticeCat = cat;
  drawNotices();
}

document.getElementById('noticeSearch').addEventListener('input', function () {
  noticeWord = this.value.trim();
  drawNotices();
});

/* ---------- 자주 묻는 질문 ---------- */
var faqHTML = '';
for (var i = 0; i < FAQS.length; i++) {
  faqHTML += '<div class="acc faq">'
    + '<button class="acc-btn">' + FAQS[i].q + iconChev + '</button>'
    + '<div class="acc-panel"><div><div class="in">' + FAQS[i].a + '</div></div></div>'
    + '</div>';
}
document.getElementById('faqList').innerHTML = faqHTML;

drawNotices();
