/* booths.js - 부스 목록 페이지 (탭, 무료 부스만 보기, 검색) */

let category = 'all';   // 지금 고른 탭
let freeOnly = false;   // 무료 부스만 볼지
let keyword = '';       // 검색어

// 메인에서 booths.html#food 처럼 들어오면 그 탭부터 보여주기
if (location.hash == '#food') category = 'food';
if (location.hash == '#exp') category = 'exp';

function drawBooths() {
  let html = '';
  let count = 0;

  for (const b of BOOTHS) {
    // 조건에 안 맞으면 건너뛰기
    const text = b.name + b.summary + b.org + b.tags.join(' ');
    if (category != 'all' && b.cat != category) continue;
    if (freeOnly && b.price != '무료') continue;
    if (!text.includes(keyword)) continue;

    html += `
      <a class="card reveal" href="booth-detail.html?id=${b.id}">
        <div class="thumb">
          <img class="art" src="images/art/${b.id}.svg" alt="${b.name}">
          ${b.cat == 'exp' ? '<span class="badge yellow">체험·기타 부스</span>' : '<span class="badge">푸드 부스</span>'}
          <span class="loc-tag">${b.loc}</span>
        </div>
        <div class="body">
          <div class="tags">${b.tags.map(tag => `<span class="badge gray">#${tag}</span>`).join('')}</div>
          <h3>${b.name}</h3>
          <p class="desc">${b.summary}</p>
          <div class="meta">
            <span>${icon('people')}${b.org}</span>
            <span>${icon('clock')}${b.time}</span>
            <span>${icon('won')}${b.price}</span>
          </div>
        </div>
      </a>`;
    count++;
  }

  if (count == 0) {
    html = '<div class="empty"><p>조건에 맞는 부스가 없어요. 필터를 바꿔 보세요.</p></div>';
  }
  setHTML('boothGrid', html);
  setText('boothResult', count + '개의 부스');
  markTab('boothTabs', category);
  showReveal();
}

// 탭 버튼
function changeCategory(cat) {
  category = cat;
  drawBooths();
}

// 무료 부스만 체크박스
document.getElementById('freeOnly').onchange = function () {
  freeOnly = this.checked;
  drawBooths();
};

// 검색창 (글자를 칠 때마다 바로 검색)
document.getElementById('boothSearch').oninput = function () {
  keyword = this.value.trim();
  drawBooths();
};

drawBooths();
