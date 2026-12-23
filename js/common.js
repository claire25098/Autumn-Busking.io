/* common.js - 모든 페이지에서 같이 쓰는 기능 */

/* ---------- 자주 쓰는 짧은 함수 ---------- */
// 이름으로 아이콘 만들기 (그림은 icons.js에 있어요)
function icon(name) {
  return `<svg class="ic"><use href="#i-${name}"/></svg>`;
}
const iconChev = '<svg class="ic chev"><use href="#i-next"/></svg>';   // 아코디언, 표에 쓰는 화살표

// id로 요소를 찾아서 글자 넣기
function setText(id, text) {
  document.getElementById(id).textContent = text;
}

// id로 요소를 찾아서 HTML 넣기
function setHTML(id, html) {
  document.getElementById(id).innerHTML = html;
}

// 누른 탭에만 on 클래스 붙이기
function markTab(tabsId, name) {
  for (const btn of document.querySelectorAll('#' + tabsId + ' button')) {
    btn.classList.toggle('on', btn.dataset.tab == name);
  }
}


/* ---------- 1. 현재 메뉴 표시 ---------- */
for (const link of document.querySelectorAll('.gnb a')) {
  link.classList.toggle('active', link.dataset.nav == document.body.dataset.page);
}


/* ---------- 2. 모바일 메뉴 ---------- */
document.querySelector('.menu-btn').onclick = function () {
  document.querySelector('.gnb').classList.toggle('open');
};


/* ---------- 3. 스크롤 ---------- */
const topBtn = document.querySelector('.to-top');

function onScroll() {
  document.querySelector('.header').classList.toggle('scrolled', window.scrollY > 10);   // 헤더 그림자
  topBtn.classList.toggle('show', window.scrollY > 500);   // 맨 위로 버튼
  showReveal();
}

// .reveal 요소가 화면 안에 들어오면 나타나게 하기
function showReveal() {
  for (const item of document.querySelectorAll('.reveal')) {
    if (item.getBoundingClientRect().top < window.innerHeight - 40) {
      item.classList.add('in');
    }
  }
}

window.addEventListener('scroll', onScroll);
onScroll();   // 처음 열었을 때도 한 번 실행

topBtn.onclick = function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};


/* ---------- 4. 아코디언(펼치기/접기) ---------- */
function setAccordion() {
  for (const btn of document.querySelectorAll('.acc-btn')) {
    btn.onclick = function () {
      btn.parentElement.classList.toggle('open');
    };
  }
}
setAccordion();


/* ---------- 5. 토스트 알림 ---------- */
function toast(message) {
  const box = document.getElementById('toast');
  box.textContent = message;
  box.classList.add('show');
  setTimeout(function () {
    box.classList.remove('show');
  }, 2200);   // 2.2초 뒤에 사라짐
}


/* ---------- 6. 팝업(모달) ---------- */
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';   // 뒤 화면 스크롤 막기
}

function closeModal() {
  for (const modal of document.querySelectorAll('.modal')) {
    modal.classList.remove('open');
  }
  document.body.style.overflow = '';
}

// 닫기(X), 확인 버튼을 누르면 닫기
for (const btn of document.querySelectorAll('.modal-close, .modal-ok')) {
  btn.onclick = closeModal;
}

// 팝업 바깥의 어두운 부분을 눌러도 닫기
for (const modal of document.querySelectorAll('.modal')) {
  modal.onclick = function (event) {
    if (event.target == modal) closeModal();
  };
}

// ESC 키를 눌러도 닫기
document.addEventListener('keydown', function (event) {
  if (event.key == 'Escape') closeModal();
});


/* ---------- 7. 공연팀 (메인, 공연 일정 페이지에서 사용) ---------- */
// id로 공연팀 정보 찾기
function findPerformer(id) {
  return PERFORMERS.find(p => p.id == id);
}

// 장르마다 뱃지 색깔
const genreColors = {
  밴드: 'orange', 힙합: 'orange', 댄스: 'yellow',
  어쿠스틱: 'green', 보컬: 'brown', 아카펠라: 'brown'
};

function genreBadge(genre) {
  return `<span class="badge ${genreColors[genre] || 'gray'}">${genre}</span>`;
}

// 표에 들어가는 팀 이름 버튼
function teamButton(p) {
  return `<button class="row-btn" onclick="openPerformer('${p.id}')">${p.team} ${iconChev}</button>`;
}

// 공연팀 소개 팝업 열기
function openPerformer(id) {
  const p = findPerformer(id);
  const s = STAGE.find(s => s.id == id);

  document.getElementById('mImg').src = `images/art/${id}.svg`;
  document.getElementById('mGenre').className = 'badge ' + genreColors[p.genre];
  setText('mGenre', p.genre);
  setText('mTeam', p.team);
  setText('mTime', s.time + ' ~ ' + s.end);
  setText('mMembers', p.members);
  setText('mIntro', p.intro);
  setText('mSongs', p.songs.join(' / '));
  setText('mFeature', p.feature);
  openModal('perfModal');
}
