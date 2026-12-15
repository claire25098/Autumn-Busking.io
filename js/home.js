/* =========================================================
   home.js - 메인 페이지
   1. 메인 비주얼 슬라이더 (자동 재생, 이전/다음, 점, 정지 버튼)
   2. 공연 일정 표 만들기
   3. 공연 포스터 슬라이더
   (버튼은 index.html 에서 onclick 으로 아래 함수를 불러요)
   ========================================================= */

/* ---------- 1. 메인 비주얼 슬라이더 ---------- */
var slides = document.querySelectorAll('.hero-slide');
var heroDots = document.querySelectorAll('.hero-ctrl .dots button');
var current = 0;        // 지금 보이는 슬라이드 번호
var playing = true;     // 자동 재생 중인지

function showSlide(n) {
  // 번호가 끝을 넘어가면 처음으로, 처음보다 작으면 마지막으로
  if (n >= slides.length) n = 0;
  if (n < 0) n = slides.length - 1;

  for (var i = 0; i < slides.length; i++) {
    slides[i].classList.remove('on');
    heroDots[i].classList.remove('on');
  }
  slides[n].classList.add('on');
  heroDots[n].classList.add('on');
  current = n;
}

// 5초마다 다음 슬라이드
setInterval(function () {
  if (playing) {
    showSlide(current + 1);
  }
}, 5000);

// 정지 / 재생 버튼 (아이콘 모양도 바꿔 준다)
var iconPause = '<svg class="ic" viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>';
var iconPlay = '<svg class="ic" viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>';

function togglePlay() {
  var btn = document.querySelector('.hero-ctrl .pp');
  if (playing) {
    playing = false;
    btn.innerHTML = iconPlay;
  } else {
    playing = true;
    btn.innerHTML = iconPause;
  }
}


/* ---------- 2. 공연 일정 표 ---------- */
// data.js 의 STAGE 배열을 한 줄씩 표로 만든다
var tableHTML = '';

for (var i = 0; i < STAGE.length; i++) {
  var s = STAGE[i];
  var titleCell = s.title;
  var genre = s.genre;

  // id가 있으면 공연팀 -> 팀 정보에서 이름과 장르를 가져온다
  if (s.id) {
    var p = findPerformer(s.id);
    genre = p.genre;
    titleCell = '<button class="row-btn" onclick="openPerformer(\'' + p.id + '\')">' + p.team + ' ' + iconChev + '</button>';
  }

  var rowClass = '';
  if (s.type == 'ceremony') {
    rowClass = 'is-ceremony';
  }

  tableHTML += '<tr class="' + rowClass + '">'
    + '<td class="t-time">' + s.time + ' - ' + s.end + '</td>'
    + '<td>' + titleCell + '</td>'
    + '<td><span class="badge ' + genreColor(genre) + '">' + genre + '</span></td>'
    + '</tr>';
}
document.getElementById('homeSchedule').innerHTML = tableHTML;


/* ---------- 3. 공연 포스터 슬라이더 ---------- */
// 포스터들을 가로로 한 줄로 세워 놓고, 통째로 왼쪽으로 밀어서 보여준다
var track = document.getElementById('posterTrack');
var posters = document.querySelectorAll('.poster-item');
var posterDots = document.querySelectorAll('.poster-nav .dots button');
var posterNum = 0;

function showPoster(n) {
  if (n >= posters.length) n = 0;
  if (n < 0) n = posters.length - 1;

  track.style.transform = 'translateX(-' + (n * 100) + '%)';   // n번째 포스터만큼 왼쪽으로

  for (var i = 0; i < posterDots.length; i++) {
    posterDots[i].classList.remove('on');
  }
  posterDots[n].classList.add('on');
  posterNum = n;
}

// 4초마다 다음 포스터
setInterval(function () {
  showPoster(posterNum + 1);
}, 4000);
