/* =========================================================
   apply.js - 참가 신청 페이지
   1. 위쪽 진행 단계 표시
   2. 버스킹 / 부스 탭 바꾸기
   3. 글자 수 세기
   4. 입력 검사(유효성 검사)
   5. 제출하면 브라우저(localStorage)에 저장하고 완료 팝업 띄우기
   6. 이 기기에서 접수한 신청 목록 보여주기 / 삭제
   (버튼과 입력칸은 apply.html 에서 onclick, oninput 등으로 아래 함수를 불러요)
   ※ 실제 서버로는 전송되지 않는 시연용이에요.
   ========================================================= */

/* ---------- 1. 진행 단계 표시 ---------- */
// n번째 단계까지 색칠하기
function setStep(n) {
  var steps = document.querySelectorAll('.steps li');
  for (var i = 0; i < steps.length; i++) {
    if (i < n) {
      steps[i].classList.add('on');
    } else {
      steps[i].classList.remove('on');
    }
  }
}

// 개인정보 동의에 체크하면 4단계
function agreeChanged(checkbox) {
  if (checkbox.checked) {
    setStep(4);
  } else {
    setStep(3);
  }
}


/* ---------- 2. 탭 바꾸기 ---------- */
function showTab(type) {   // type은 'busking' 또는 'booth'
  var tabBtns = document.querySelectorAll('#applyTabs button');
  for (var i = 0; i < tabBtns.length; i++) {
    if (tabBtns[i].getAttribute('data-tab') == type) {
      tabBtns[i].classList.add('on');
    } else {
      tabBtns[i].classList.remove('on');
    }
  }

  // 신청서 바꾸기
  if (type == 'busking') {
    document.getElementById('panel-busking').classList.add('on');
    document.getElementById('panel-booth').classList.remove('on');
  } else {
    document.getElementById('panel-booth').classList.add('on');
    document.getElementById('panel-busking').classList.remove('on');
  }

  // 왼쪽 안내문 바꾸기
  var guides = document.querySelectorAll('.guide-set');
  for (var i = 0; i < guides.length; i++) {
    if (guides[i].getAttribute('data-for') == type) {
      guides[i].hidden = false;
    } else {
      guides[i].hidden = true;
    }
  }

  setStep(2);
}

// 메인에서 apply.html#booth 로 들어오면 부스 신청 탭부터
if (location.hash == '#booth') {
  showTab('booth');
} else {
  showTab('busking');
}


/* ---------- 3. 글자 수 세기 ---------- */
function updateCount(textarea) {
  var counter = textarea.parentElement.querySelector('.counter');
  counter.textContent = textarea.value.length + ' / ' + textarea.maxLength + '자';
}

// 처음 열었을 때도 '0 / 300자' 처럼 보이게
var textareas = document.querySelectorAll('textarea');
for (var i = 0; i < textareas.length; i++) {
  updateCount(textareas[i]);
}


/* ---------- 4. 입력 검사 ---------- */
// 연락처가 010-1234-5678 모양인지 검사
function isPhone(tel) {
  var parts = tel.split('-');   // '-'로 잘라서 3조각이 나와야 함
  if (parts.length != 3) return false;
  if (parts[0].length != 3 || parts[0].indexOf('01') != 0) return false;
  if (parts[1].length != 3 && parts[1].length != 4) return false;
  if (parts[2].length != 4) return false;
  if (isNaN(parts[0] + parts[1] + parts[2])) return false;   // 숫자가 아닌 글자가 섞였는지
  return true;
}

// 신청서 한 칸(.f-row)씩 검사해서 틀린 칸에는 err 클래스를 붙인다
function checkForm(form) {
  var allOk = true;
  var rows = form.querySelectorAll('.f-row');

  for (var i = 0; i < rows.length; i++) {
    var input = rows[i].querySelector('input, select, textarea');
    if (input == null) continue;   // 입력칸이 없는 줄은 건너뛰기

    var value = input.value.trim();
    var wrong = false;

    if (input.type == 'radio') {
      // 라디오 버튼은 하나라도 골랐는지
      if (rows[i].querySelector('input:checked') == null) wrong = true;
    } else if (input.type == 'checkbox') {
      // 필수 체크박스(개인정보 동의)는 체크했는지
      if (input.required && !input.checked) wrong = true;
    } else if (input.required && value == '') {
      wrong = true;   // 필수 칸이 비어 있음
    } else if (input.type == 'tel' && !isPhone(value)) {
      wrong = true;
    } else if (input.type == 'number' && (value < 1 || value > 10)) {
      wrong = true;
    } else if (input.minLength > 0 && value.length < input.minLength) {
      wrong = true;   // 10자 이상 써야 하는 칸
    } else if (input.type == 'url' && value != '' && value.indexOf('http') != 0) {
      wrong = true;
    }

    if (wrong) {
      rows[i].classList.add('err');   // 빨간 안내 문구가 보이게
      allOk = false;
    } else {
      rows[i].classList.remove('err');
    }
  }

  return allOk;
}


/* ---------- 5. 제출하기 ---------- */
// apply.html 의 <form onsubmit="submitForm('busking'); return false;">
// return false 가 페이지 새로고침을 막아 줘요.
function submitForm(type) {
  var form = document.getElementById('panel-' + type);

  if (!checkForm(form)) {
    toast('필수 항목을 확인해 주세요.');
    return;
  }

  var random = Math.floor(Math.random() * 900000) + 100000;   // 6자리 숫자
  var name, typeName, no;

  if (type == 'busking') {
    name = document.getElementById('b-team').value;
    typeName = '버스킹 공연';
    no = 'BK-' + random;
  } else {
    name = document.getElementById('t-booth').value;
    typeName = '부스 운영';
    no = 'BT-' + random;
  }

  // 저장된 목록을 꺼내서, 새 신청을 맨 앞에 넣고, 다시 저장
  var list = loadApps();
  list.unshift({ no: no, type: type, name: name, at: new Date().toLocaleString() });
  saveApps(list);

  // 완료 팝업
  document.getElementById('doneType').textContent = typeName;
  document.getElementById('doneNo').textContent = no;
  openModal('doneModal');
  setStep(5);

  // 입력칸 비우기
  form.reset();
  for (var i = 0; i < textareas.length; i++) {
    updateCount(textareas[i]);
  }
  drawMyApps();
}


/* ---------- 6. 이 기기에서 접수한 신청 ---------- */
// localStorage에는 글자만 저장할 수 있어서 JSON 글자로 바꿔서 저장하고, 꺼낼 때 다시 배열로 바꾼다
function loadApps() {
  var saved = localStorage.getItem('autumnBuskingApps');
  if (saved == null) {
    return [];
  }
  return JSON.parse(saved);
}

function saveApps(list) {
  localStorage.setItem('autumnBuskingApps', JSON.stringify(list));
}

function drawMyApps() {
  var list = loadApps();
  var ul = document.getElementById('myApps');

  if (list.length == 0) {
    ul.innerHTML = '<li><span>아직 접수한 신청이 없어요.</span></li>';
    return;
  }

  ul.innerHTML = '';
  for (var i = 0; i < list.length; i++) {
    var app = list[i];

    var badge = '<span class="badge">버스킹</span>';
    if (app.type == 'booth') {
      badge = '<span class="badge yellow">부스</span>';
    }

    var li = document.createElement('li');
    li.innerHTML = '<span>' + badge + ' <b></b><br><small>' + app.no + ' · ' + app.at + '</small></span>'
      + '<button onclick="deleteApp(' + i + ')">삭제</button>';
    li.querySelector('b').textContent = app.name;   // 사용자가 쓴 글은 textContent로 넣기
    ul.appendChild(li);
  }
}

// 삭제 버튼: num번째 신청 지우기
function deleteApp(num) {
  var list = loadApps();
  list.splice(num, 1);   // num번째부터 1개 지우기
  saveApps(list);
  drawMyApps();
  toast('신청 내역을 삭제했어요.');
}

drawMyApps();
