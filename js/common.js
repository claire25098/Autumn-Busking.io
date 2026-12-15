/* =========================================================
   common.js - 모든 페이지에서 같이 쓰는 기능
   1. 현재 메뉴 표시
   2. 모바일 메뉴(햄버거 버튼)
   3. 스크롤하면 헤더 그림자 + 맨 위로 버튼
   4. 스크롤하면 내용이 나타나는 애니메이션
   5. 아코디언(펼치기/접기)
   6. 토스트 알림(아래에 잠깐 뜨는 메시지)
   7. 팝업(모달) 열기/닫기
   ========================================================= */

/* 자바스크립트로 만드는 부분에 쓰는 아이콘 (SVG 코드를 변수에 저장) */
var iconChev = '<svg class="ic chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
var iconCheck = '<svg class="ic" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
var iconClock = '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
var iconUsers = '<svg class="ic" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.6a5 5 0 0 1 6 4.9"/></svg>';
var iconWon = '<svg class="ic" viewBox="0 0 24 24"><path d="M4 6l3.5 12L12 7l4.5 11L20 6M3 10.5h18M3 14h18"/></svg>';


/* ---------- 1. 현재 보고 있는 메뉴에 표시하기 ---------- */
var pageName = document.body.getAttribute('data-page');
var navLinks = document.querySelectorAll('.gnb a');
for (var i = 0; i < navLinks.length; i++) {
  if (navLinks[i].getAttribute('data-nav') == pageName) {
    navLinks[i].classList.add('active');
  }
}


/* ---------- 2. 모바일 메뉴 ---------- */
var menuBtn = document.querySelector('.menu-btn');
var gnb = document.querySelector('.gnb');

menuBtn.addEventListener('click', function () {
  gnb.classList.toggle('open');   // open 클래스가 있으면 빼고, 없으면 넣는다
});


/* ---------- 3, 4. 스크롤할 때 실행되는 기능 ---------- */
var header = document.querySelector('.header');
var topBtn = document.querySelector('.to-top');

function onScroll() {
  // 조금이라도 내려가면 헤더에 그림자
  if (window.scrollY > 10) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // 500px 넘게 내려가면 맨 위로 버튼 보이기
  if (window.scrollY > 500) {
    topBtn.classList.add('show');
  } else {
    topBtn.classList.remove('show');
  }

  showReveal();
}

// .reveal 이 붙은 요소가 화면 안에 들어오면 in 클래스를 붙여서 나타나게 한다
function showReveal() {
  var items = document.querySelectorAll('.reveal');
  for (var i = 0; i < items.length; i++) {
    var top = items[i].getBoundingClientRect().top;   // 화면 위에서부터의 거리
    if (top < window.innerHeight - 40) {
      items[i].classList.add('in');
    }
  }
}

window.addEventListener('scroll', onScroll);
onScroll();   // 처음 열었을 때도 한 번 실행

topBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ---------- 5. 아코디언 ---------- */
// 버튼을 누르면 바로 위 부모(.acc)에 open 클래스를 넣었다 뺐다 한다
function setAccordion() {
  var accBtns = document.querySelectorAll('.acc-btn');
  for (var i = 0; i < accBtns.length; i++) {
    accBtns[i].onclick = function () {
      this.parentElement.classList.toggle('open');
    };
  }
}
setAccordion();


/* ---------- 6. 토스트 알림 ---------- */
function toast(message) {
  var box = document.getElementById('toast');
  box.textContent = message;
  box.classList.add('show');
  setTimeout(function () {
    box.classList.remove('show');
  }, 2200);   // 2.2초 뒤에 사라짐
}


/* ---------- 7. 팝업(모달) ---------- */
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';   // 뒤 화면 스크롤 막기
}

function closeModal() {
  var modals = document.querySelectorAll('.modal');
  for (var i = 0; i < modals.length; i++) {
    modals[i].classList.remove('open');
  }
  document.body.style.overflow = '';
}

// 닫기(X) 버튼, 확인 버튼
var closeBtns = document.querySelectorAll('.modal-close, .modal-ok');
for (var i = 0; i < closeBtns.length; i++) {
  closeBtns[i].addEventListener('click', closeModal);
}

// 팝업 바깥의 어두운 부분을 눌러도 닫기
var modalBgs = document.querySelectorAll('.modal');
for (var i = 0; i < modalBgs.length; i++) {
  modalBgs[i].addEventListener('click', function (event) {
    if (event.target == this) {
      closeModal();
    }
  });
}

// ESC 키를 눌러도 닫기
document.addEventListener('keydown', function (event) {
  if (event.key == 'Escape') {
    closeModal();
  }
});


/* ---------- 공연팀 팝업 (메인, 공연 일정 페이지에서 사용) ---------- */
// id로 공연팀 정보 찾기
function findPerformer(id) {
  for (var i = 0; i < PERFORMERS.length; i++) {
    if (PERFORMERS[i].id == id) {
      return PERFORMERS[i];
    }
  }
}

// id로 그 팀의 공연 시간 찾기
function findStage(id) {
  for (var i = 0; i < STAGE.length; i++) {
    if (STAGE[i].id == id) {
      return STAGE[i];
    }
  }
}

// 장르마다 뱃지 색깔
function genreColor(genre) {
  if (genre == '밴드' || genre == '힙합') return 'orange';
  if (genre == '댄스') return 'yellow';
  if (genre == '어쿠스틱') return 'green';
  if (genre == '보컬' || genre == '아카펠라') return 'brown';
  return 'gray';
}

function openPerformer(id) {
  var p = findPerformer(id);
  var s = findStage(id);

  document.getElementById('mImg').src = 'images/art/' + p.id + '.svg';
  document.getElementById('mGenre').textContent = p.genre;
  document.getElementById('mGenre').className = 'badge ' + genreColor(p.genre);
  document.getElementById('mTeam').textContent = p.team;
  document.getElementById('mTime').textContent = s.time + ' ~ ' + s.end;
  document.getElementById('mMembers').textContent = p.members;
  document.getElementById('mIntro').textContent = p.intro;
  document.getElementById('mSongs').textContent = p.songs.join(' / ');
  document.getElementById('mFeature').textContent = p.feature;

  openModal('perfModal');
}
