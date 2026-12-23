/* booth-detail.js - 부스 상세 페이지
   주소 뒤의 ?id=f1 값을 읽어서 그 부스의 정보로 화면을 채워요. */

// 1. 주소에서 id를 읽고 부스 찾기 (못 찾으면 첫 번째 부스)
const boothId = location.search.split('=')[1];
let num = BOOTHS.findIndex(b => b.id == boothId);
if (num == -1) num = 0;
const b = BOOTHS[num];
const isFood = b.cat == 'food';
const catName = isFood ? '푸드 부스' : '체험·기타 부스';

// 2. 기본 정보 채우기
document.title = b.name + ' | 청소년 가을 버스킹';
setText('crumbCat', catName);
setText('crumbName', b.name);
setText('boothCat', catName);
setText('boothName', b.name);
setText('boothSummary', b.summary);
setText('boothOrg', b.org);
setText('boothLoc', b.loc + (isFood ? ' (푸드존)' : ' (체험존)'));
setText('boothTime', '2027년 10월 9일(토) ' + b.time);
setText('boothPrice', b.price);
setHTML('boothTags', b.tags.map(tag => `<span class="badge gray">#${tag}</span> `).join(''));

document.getElementById('crumbCat').href = 'booths.html#' + b.cat;
document.getElementById('mapLink').href = `location.html?spot=${b.loc}#layout`;
document.getElementById('boothImg').src = `images/art/${b.id}.svg`;
document.getElementById('boothImg').alt = b.name + ' 대표 이미지';

// 3. 푸드 부스는 메뉴, 체험 부스는 프로그램 보여주기
if (isFood) {
  document.getElementById('programBox').style.display = 'none';
  setText('allergyText', b.allergy);

  let menuHTML = '';
  for (let i = 0; i < b.menus.length; i++) {
    const m = b.menus[i];
    menuHTML += `
      <div class="menu-item">
        <img class="art" src="images/art/${b.id}-menu${i + 1}.svg" alt="${m.name}">
        <div class="txt"><b>${m.name}</b> <span class="price">${m.price}</span><p>${m.desc}</p></div>
      </div>`;
  }
  setHTML('menuList', menuHTML);
} else {
  document.getElementById('menuBox').style.display = 'none';
  document.getElementById('allergyBox').style.display = 'none';
  document.getElementById('boothCat').classList.add('yellow');

  setText('programTitle', b.program.title);
  setText('programDesc', b.program.desc);
  setText('joinOnsite', b.join.onsite);
  setText('joinReserve', b.join.reserve);
  setText('joinLimit', b.join.limit);
  setText('joinDuration', b.join.duration);
  setText('joinCost', b.join.cost);
  setText('joinPrepare', b.join.prepare);
}

// 4. 이용 안내, 유의 사항 목록
function checkList(items) {
  return items.map(item => `<li>${icon('check')}${item}</li>`).join('');
}
setHTML('howtoList', checkList(b.howto));
setHTML('noticeList', checkList(b.notice));

// 5. 이전 / 다음 부스 (처음과 끝은 서로 이어지게)
const prev = BOOTHS[(num - 1 + BOOTHS.length) % BOOTHS.length];
const next = BOOTHS[(num + 1) % BOOTHS.length];
document.getElementById('prevLink').href = 'booth-detail.html?id=' + prev.id;
document.getElementById('nextLink').href = 'booth-detail.html?id=' + next.id;
setText('prevName', prev.name);
setText('nextName', next.name);

// 6. 링크 복사 버튼
document.getElementById('shareBtn').onclick = function () {
  navigator.clipboard.writeText(location.href);
  toast('부스 링크를 복사했어요!');
};
