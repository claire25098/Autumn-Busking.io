/* =========================================================
   location.js - 오시는 길 페이지
   행사장 배치도의 구역을 누르면 오른쪽에 그 구역 정보를 보여준다.
   ========================================================= */

// 부스가 아닌 구역들의 정보 (부스 정보는 data.js의 BOOTHS에서 가져온다)
var places = [
  { code: 'STAGE', name: '호수광장 메인 무대', zone: '공연 무대', color: '', desc: '모든 버스킹 공연이 열리는 메인 무대예요. 무대 앞 잔디밭에 돗자리를 펴고 관람할 수 있어요.' },
  { code: 'INFO', name: '안내 부스 · 분실물 센터', zone: '편의시설', color: 'green', desc: '행사장 입구에 있어요. 스탬프 카드 배부, 분실물 접수, 미아 보호를 담당해요.' },
  { code: 'WC', name: '화장실', zone: '편의시설', color: 'green', desc: '공원 상설 화장실(남/여 구분)이에요. 푸드존 뒤편에 있어요.' },
  { code: 'REST', name: '그늘 쉼터 · 응급 구호소', zone: '편의시설', color: 'green', desc: '천막 그늘 아래 의자와 식수가 준비되어 있고, 응급 처치 도구를 갖춘 구호 요원이 상주해요.' }
];

var spots = document.querySelectorAll('.spot');
var panel = document.getElementById('spotPanel');

function showSpot(code) {
  // 누른 구역만 강조
  for (var i = 0; i < spots.length; i++) {
    if (spots[i].getAttribute('data-code') == code) {
      spots[i].classList.add('on');
    } else {
      spots[i].classList.remove('on');
    }
  }

  // 1) 부스 구역인지 찾아보기 (F-1, E-2 ...)
  for (var i = 0; i < BOOTHS.length; i++) {
    var b = BOOTHS[i];
    if (b.loc == code) {
      var zone = '푸드존';
      var color = '';
      if (b.cat == 'exp') {
        zone = '체험존';
        color = 'yellow';
      }
      panel.innerHTML = '<span class="badge ' + color + '">' + zone + '</span>'
        + '<h3>' + code + ' · ' + b.name + '</h3>'
        + '<p class="lead">' + b.summary + '</p>'
        + '<ul class="info-list" style="margin:14px 0">'
        + '<li><b>' + iconClock + '운영</b><span>' + b.time + '</span></li>'
        + '<li><b>' + iconWon + '비용</b><span>' + b.price + '</span></li>'
        + '</ul>'
        + '<a class="btn btn-primary btn-sm" href="booth-detail.html?id=' + b.id + '">부스 상세 보기 →</a>';
      return;
    }
  }

  // 2) 부스가 아니면 무대·편의시설에서 찾기
  for (var i = 0; i < places.length; i++) {
    var p = places[i];
    if (p.code == code) {
      panel.innerHTML = '<span class="badge ' + p.color + '">' + p.zone + '</span>'
        + '<h3>' + p.name + '</h3>'
        + '<p class="lead">' + p.desc + '</p>';
    }
  }
}

// 구역마다 클릭하면 showSpot 실행
for (var i = 0; i < spots.length; i++) {
  spots[i].addEventListener('click', function () {
    showSpot(this.getAttribute('data-code'));
  });
}

// 부스 상세에서 "배치도에서 위치 보기"로 오면 주소에 ?spot=F-1 이 붙어 있다
var startSpot = location.search.split('=')[1];
if (startSpot) {
  showSpot(startSpot);
} else {
  showSpot('STAGE');
}

// 주소 복사 버튼
function copyAddress() {
  navigator.clipboard.writeText('전라남도 순천시 조례동 1867');
  toast('주소를 복사했어요!');
}
