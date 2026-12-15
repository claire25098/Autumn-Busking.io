/* =========================================================
   booth-detail.js - 부스 상세 페이지
   주소 뒤의 ?id=f1 값을 읽어서, 그 부스의 정보로 화면을 채운다.
   (부스 9개를 페이지 하나로 보여줄 수 있음)
   ========================================================= */

// 1. 주소에서 id 읽기
//    location.search 는 주소의 ? 뒷부분이에요. (예: '?id=e2')
//    '=' 으로 잘라서 뒤쪽을 가져오면 'e2'
var boothId = location.search.split('=')[1];

// 2. BOOTHS 배열에서 id가 같은 부스 찾기 (못 찾으면 첫 번째 부스)
var num = 0;
for (var i = 0; i < BOOTHS.length; i++) {
  if (BOOTHS[i].id == boothId) {
    num = i;
  }
}
var b = BOOTHS[num];

// 3. 기본 정보 채우기
document.title = b.name + ' | 청소년 가을 버스킹';
document.getElementById('crumbName').textContent = b.name;
document.getElementById('boothImg').src = 'images/art/' + b.id + '.svg';
document.getElementById('boothImg').alt = b.name + ' 대표 이미지';
document.getElementById('boothName').textContent = b.name;
document.getElementById('boothSummary').textContent = b.summary;
document.getElementById('boothOrg').textContent = b.org;
document.getElementById('boothTime').textContent = '2027년 10월 9일(토) ' + b.time;
document.getElementById('boothPrice').textContent = b.price;
document.getElementById('mapLink').href = 'location.html?spot=' + b.loc + '#layout';

var tags = '';
for (var i = 0; i < b.tags.length; i++) {
  tags += '<span class="badge gray">#' + b.tags[i] + '</span> ';
}
document.getElementById('boothTags').innerHTML = tags;

// 4. 푸드 부스와 체험 부스는 보여줄 내용이 다르다
if (b.cat == 'food') {
  document.getElementById('boothCat').textContent = '푸드 부스';
  document.getElementById('crumbCat').textContent = '푸드 부스';
  document.getElementById('crumbCat').href = 'booths.html#food';
  document.getElementById('boothLoc').textContent = b.loc + ' (푸드존)';
  document.getElementById('programBox').style.display = 'none';   // 체험 내용 숨기기

  // 메뉴 목록
  var menuHTML = '';
  for (var i = 0; i < b.menus.length; i++) {
    var m = b.menus[i];
    menuHTML += '<div class="menu-item">'
      + '<div class="art"><img src="images/art/' + b.id + '-menu' + (i + 1) + '.svg" alt="' + m.name + '"></div>'
      + '<div class="txt"><b>' + m.name + '</b> <span class="price">' + m.price + '</span><p>' + m.desc + '</p></div>'
      + '</div>';
  }
  document.getElementById('menuList').innerHTML = menuHTML;
  document.getElementById('allergyText').textContent = b.allergy;

} else {
  document.getElementById('boothCat').textContent = '체험·기타 부스';
  document.getElementById('boothCat').classList.add('yellow');
  document.getElementById('crumbCat').textContent = '체험·기타 부스';
  document.getElementById('crumbCat').href = 'booths.html#exp';
  document.getElementById('boothLoc').textContent = b.loc + ' (체험존)';
  document.getElementById('menuBox').style.display = 'none';      // 메뉴 숨기기
  document.getElementById('allergyBox').style.display = 'none';   // 알레르기 안내 숨기기

  document.getElementById('programTitle').textContent = b.program.title;
  document.getElementById('programDesc').textContent = b.program.desc;
  document.getElementById('joinOnsite').textContent = b.join.onsite;
  document.getElementById('joinReserve').textContent = b.join.reserve;
  document.getElementById('joinLimit').textContent = b.join.limit;
  document.getElementById('joinDuration').textContent = b.join.duration;
  document.getElementById('joinCost').textContent = b.join.cost;
  document.getElementById('joinPrepare').textContent = b.join.prepare;
}

// 5. 이용 안내, 유의 사항 목록
var howto = '';
for (var i = 0; i < b.howto.length; i++) {
  howto += '<li>' + iconCheck + b.howto[i] + '</li>';
}
document.getElementById('howtoList').innerHTML = howto;

var notice = '';
for (var i = 0; i < b.notice.length; i++) {
  notice += '<li>' + iconCheck + b.notice[i] + '</li>';
}
document.getElementById('noticeList').innerHTML = notice;

// 6. 이전 / 다음 부스 (처음과 끝은 서로 이어지게)
var prevNum = num - 1;
if (prevNum < 0) prevNum = BOOTHS.length - 1;
var nextNum = num + 1;
if (nextNum >= BOOTHS.length) nextNum = 0;

document.getElementById('prevLink').href = 'booth-detail.html?id=' + BOOTHS[prevNum].id;
document.getElementById('prevName').textContent = BOOTHS[prevNum].name;
document.getElementById('nextLink').href = 'booth-detail.html?id=' + BOOTHS[nextNum].id;
document.getElementById('nextName').textContent = BOOTHS[nextNum].name;

// 7. 링크 복사 버튼
document.getElementById('shareBtn').addEventListener('click', function () {
  navigator.clipboard.writeText(location.href);
  toast('부스 링크를 복사했어요!');
});
