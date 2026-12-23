/* stage.js - 공연 일정 페이지 (시간표, 출연 라인업, 장르 탭) */

/* ---------- 1. 시간표 ---------- */
function drawTable(selected) {
  let html = '';

  for (const s of STAGE) {
    const p = findPerformer(s.id);   // 개막식처럼 팀이 없는 순서는 undefined
    const genre = p ? p.genre : s.genre;
    const hide = selected != '전체' && genre != selected;   // 고른 장르가 아니면 흐리게

    html += `
      <tr class="${s.type == 'ceremony' ? 'is-ceremony' : ''}" style="${hide ? 'opacity:.3' : ''}">
        <td class="t-time">${s.time} - ${s.end}</td>
        <td>${p ? teamButton(p) : `<b>${s.title}</b>`}</td>
        <td>${genreBadge(genre)}</td>
        <td>${p ? p.members : s.team}</td>
      </tr>`;
  }
  setHTML('stageTable', html);
}


/* ---------- 2. 라인업 카드 ---------- */
function drawLineup(selected) {
  let html = '';

  for (const p of PERFORMERS) {
    if (selected != '전체' && p.genre != selected) continue;   // 고른 장르가 아니면 건너뛰기
    const s = STAGE.find(s => s.id == p.id);

    html += `
      <button class="perf-card reveal" onclick="openPerformer('${p.id}')">
        <div class="thumb">
          <img class="art" src="images/art/${p.id}.svg" alt="${p.team}">
          <span class="time-tag">${s.time}</span>
        </div>
        <div class="body">
          ${genreBadge(p.genre)}
          <h3>${p.team}</h3>
          <p>${p.feature}</p>
        </div>
      </button>`;
  }
  setHTML('lineup', html);
  showReveal();
}


/* ---------- 3. 장르 탭 ---------- */
function changeGenre(genre) {
  markTab('genreTabs', genre);
  drawTable(genre);
  drawLineup(genre);
}
changeGenre('전체');
