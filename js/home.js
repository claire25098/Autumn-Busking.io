/* home.js - 메인 페이지 (버튼은 index.html의 onclick에서 아래 함수를 불러요) */

/* ---------- 1. 메인 슬라이더 ---------- */
const slides = document.querySelectorAll('.hero-slide');
const heroDots = document.querySelectorAll('.hero-ctrl .dots button');
let current = 0;      // 지금 보이는 슬라이드 번호
let playing = true;   // 자동 재생 중인지

function showSlide(n) {
  current = (n + slides.length) % slides.length;   // 끝을 넘어가면 다시 처음으로
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.toggle('on', i == current);
    heroDots[i].classList.toggle('on', i == current);
  }
}

// 정지 / 재생 버튼
function togglePlay() {
  playing = !playing;
  document.querySelector('.hero-ctrl .pp').innerHTML = icon(playing ? 'pause' : 'play');
}

// 5초마다 다음 슬라이드
setInterval(function () {
  if (playing) showSlide(current + 1);
}, 5000);


/* ---------- 2. 공연 일정 표 ---------- */
let tableHTML = '';

for (const s of STAGE) {
  const p = findPerformer(s.id);   // 개막식처럼 팀이 없는 순서는 undefined

  tableHTML += `
    <tr class="${s.type == 'ceremony' ? 'is-ceremony' : ''}">
      <td class="t-time">${s.time} - ${s.end}</td>
      <td>${p ? teamButton(p) : s.title}</td>
      <td>${genreBadge(p ? p.genre : s.genre)}</td>
    </tr>`;
}
setHTML('homeSchedule', tableHTML);


/* ---------- 3. 공연 포스터 슬라이더 ---------- */
const posterDots = document.querySelectorAll('.poster-nav .dots button');
let posterNum = 0;

function showPoster(n) {
  posterNum = (n + posterDots.length) % posterDots.length;
  // 한 줄로 세운 포스터를 통째로 왼쪽으로 밀기
  document.getElementById('posterTrack').style.transform = `translateX(-${posterNum * 100}%)`;
  for (let i = 0; i < posterDots.length; i++) {
    posterDots[i].classList.toggle('on', i == posterNum);
  }
}

// 4초마다 다음 포스터
setInterval(function () {
  showPoster(posterNum + 1);
}, 4000);
