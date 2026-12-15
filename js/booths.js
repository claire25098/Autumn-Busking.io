/* =========================================================
   booths.js - 부스 목록 페이지
   1. 부스 카드 목록 만들기
   2. 탭(전체/푸드/체험), 무료 부스만 보기, 검색
   ========================================================= */

var category = 'all';   // 지금 고른 탭
var freeOnly = false;   // 무료 부스만 볼지
var keyword = '';       // 검색어

// 메인 페이지에서 booths.html#food 처럼 들어오면 그 탭을 먼저 보여준다
if (location.hash == '#food') category = 'food';
if (location.hash == '#exp') category = 'exp';

function drawBooths() {
  var html = '';
  var count = 0;

  for (var i = 0; i < BOOTHS.length; i++) {
    var b = BOOTHS[i];

    // 조건에 안 맞으면 건너뛰기
    if (category != 'all' && b.cat != category) continue;
    if (freeOnly && b.price != '무료') continue;
    var text = b.name + b.summary + b.org + b.tags.join(' ');
    if (keyword != '' && text.indexOf(keyword) == -1) continue;

    // 태그 뱃지
    var tags = '';
    for (var j = 0; j < b.tags.length; j++) {
      tags += '<span class="badge gray">#' + b.tags[j] + '</span>';
    }

    var catName = '푸드 부스';
    var catColor = '';
    if (b.cat == 'exp') {
      catName = '체험·기타 부스';
      catColor = 'yellow';
    }

    html += '<a class="card reveal" href="booth-detail.html?id=' + b.id + '">'
      + '<div class="thumb"><img class="art" src="images/art/' + b.id + '.svg" alt="' + b.name + '">'
      + '<span class="badge ' + catColor + '">' + catName + '</span><span class="loc-tag">' + b.loc + '</span></div>'
      + '<div class="body">'
      + '<div class="tags">' + tags + '</div>'
      + '<h3>' + b.name + '</h3>'
      + '<p class="desc">' + b.summary + '</p>'
      + '<div class="meta"><span>' + iconUsers + b.org + '</span><span>' + iconClock + b.time + '</span><span>' + iconWon + b.price + '</span></div>'
      + '</div></a>';
    count++;
  }

  if (count == 0) {
    html = '<div class="empty"><p>조건에 맞는 부스가 없어요. 필터를 바꿔 보세요.</p></div>';
  }

  document.getElementById('boothGrid').innerHTML = html;
  document.getElementById('boothResult').textContent = count + '개의 부스';

  // 탭 색칠하기
  var tabs = document.querySelectorAll('#boothTabs button');
  for (var i = 0; i < tabs.length; i++) {
    if (tabs[i].getAttribute('data-cat') == category) {
      tabs[i].classList.add('on');
    } else {
      tabs[i].classList.remove('on');
    }
  }

  showReveal();
}

// 탭 버튼 (booths.html 에서 onclick="changeCategory('food')" 처럼 부른다)
function changeCategory(cat) {
  category = cat;
  drawBooths();
}

// 무료 부스만 체크박스
document.getElementById('freeOnly').addEventListener('change', function () {
  freeOnly = this.checked;
  drawBooths();
});

// 검색창 (글자를 칠 때마다 바로 검색)
document.getElementById('boothSearch').addEventListener('input', function () {
  keyword = this.value.trim();
  drawBooths();
});

drawBooths();
