/* =========================================================
   stage.js - 공연 일정 페이지
   1. 전체 시간표 만들기
   2. 출연 라인업 카드 만들기
   3. 장르 탭을 누르면 그 장르만 보여주기
   ========================================================= */

var selectedGenre = '전체';

/* ---------- 1. 시간표 ---------- */
function drawTable() {
  var html = '';

  for (var i = 0; i < STAGE.length; i++) {
    var s = STAGE[i];
    var title = '<b>' + s.title + '</b>';
    var genre = s.genre;
    var people = s.team;

    if (s.id) {   // 공연팀인 경우
      var p = findPerformer(s.id);
      title = '<button class="row-btn" onclick="openPerformer(\'' + p.id + '\')">' + p.team + ' ' + iconChev + '</button>';
      genre = p.genre;
      people = p.members;
    }

    // 고른 장르가 아니면 흐리게
    var style = '';
    if (selectedGenre != '전체' && genre != selectedGenre) {
      style = 'opacity:.3';
    }

    var rowClass = '';
    if (s.type == 'ceremony') rowClass = 'is-ceremony';

    html += '<tr class="' + rowClass + '" style="' + style + '">'
      + '<td class="t-time">' + s.time + ' - ' + s.end + '</td>'
      + '<td>' + title + '</td>'
      + '<td><span class="badge ' + genreColor(genre) + '">' + genre + '</span></td>'
      + '<td>' + people + '</td>'
      + '</tr>';
  }
  document.getElementById('stageTable').innerHTML = html;
}

/* ---------- 2. 라인업 카드 ---------- */
function drawLineup() {
  var html = '';

  for (var i = 0; i < PERFORMERS.length; i++) {
    var p = PERFORMERS[i];

    // 고른 장르가 아니면 건너뛰기
    if (selectedGenre != '전체' && p.genre != selectedGenre) {
      continue;
    }

    var s = findStage(p.id);
    html += '<button class="perf-card reveal" onclick="openPerformer(\'' + p.id + '\')">'
      + '<div class="thumb"><img class="art" src="images/art/' + p.id + '.svg" alt="' + p.team + '"><span class="time-tag">' + s.time + '</span></div>'
      + '<div class="body"><span class="badge ' + genreColor(p.genre) + '">' + p.genre + '</span>'
      + '<h3>' + p.team + '</h3><p>' + p.feature + '</p></div>'
      + '</button>';
  }
  document.getElementById('lineup').innerHTML = html;
  showReveal();
}

/* ---------- 3. 장르 탭 ---------- */
// stage.html 에서 onclick="changeGenre('댄스')" 처럼 부른다
function changeGenre(genre) {
  selectedGenre = genre;

  // 누른 탭에만 on 클래스
  var genreBtns = document.querySelectorAll('#genreTabs button');
  for (var i = 0; i < genreBtns.length; i++) {
    if (genreBtns[i].getAttribute('data-genre') == genre) {
      genreBtns[i].classList.add('on');
    } else {
      genreBtns[i].classList.remove('on');
    }
  }

  drawTable();
  drawLineup();
}

drawTable();
drawLineup();
