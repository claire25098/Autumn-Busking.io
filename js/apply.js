/* apply.js - 참가 신청 페이지
   ※ 실제 서버로는 전송되지 않고, 이 브라우저(localStorage)에만 저장되는 시연용이에요. */

/* ---------- 1. 진행 단계 표시 ---------- */
// n번째 단계까지 색칠하기
function setStep(n) {
  const steps = document.querySelectorAll('.steps li');
  for (let i = 0; i < steps.length; i++) {
    steps[i].classList.toggle('on', i < n);
  }
}

// 개인정보 동의에 체크하면 4단계
function agreeChanged(checkbox) {
  setStep(checkbox.checked ? 4 : 3);
}


/* ---------- 2. 버스킹 / 부스 탭 ---------- */
function showTab(type) {   // type은 'busking' 또는 'booth'
  markTab('applyTabs', type);

  // 신청서 바꾸기
  document.getElementById('panel-busking').classList.toggle('on', type == 'busking');
  document.getElementById('panel-booth').classList.toggle('on', type == 'booth');

  // 왼쪽 안내문 바꾸기
  for (const guide of document.querySelectorAll('.guide-set')) {
    guide.hidden = guide.dataset.for != type;
  }
  setStep(2);
}

// 메인에서 apply.html#booth 로 들어오면 부스 신청 탭부터
showTab(location.hash == '#booth' ? 'booth' : 'busking');


/* ---------- 3. 글자 수 세기 ---------- */
function updateCount(textarea) {
  const counter = textarea.parentElement.querySelector('.counter');
  counter.textContent = `${textarea.value.length} / ${textarea.maxLength}자`;
}

function updateAllCounts() {
  for (const textarea of document.querySelectorAll('textarea')) {
    updateCount(textarea);
  }
}
updateAllCounts();


/* ---------- 4. 입력 검사 ---------- */
// 연락처가 010-1234-5678 모양인지 (\d는 숫자 한 글자)
function isPhone(tel) {
  return /^01\d-\d{3,4}-\d{4}$/.test(tel);
}

// 신청서 한 칸(.f-row)이 틀렸는지 검사
function isWrong(row) {
  const input = row.querySelector('input, select, textarea');
  const value = input.value.trim();

  if (input.type == 'radio') return !row.querySelector('input:checked');   // 하나도 안 골랐을 때
  if (input.type == 'checkbox') return input.required && !input.checked;   // 필수 동의를 안 했을 때
  if (input.required && value == '') return true;                          // 필수 칸이 비었을 때
  if (input.type == 'tel') return !isPhone(value);
  if (input.type == 'number') return value < 1 || value > 10;
  if (input.type == 'url') return value != '' && !value.startsWith('http');
  return value.length < input.minLength;                                   // 10자 이상 써야 하는 칸
}

// 틀린 칸에는 err 클래스를 붙여서 빨간 안내 문구 보여주기
function checkForm(form) {
  let allOk = true;
  for (const row of form.querySelectorAll('.f-row')) {
    const wrong = isWrong(row);
    row.classList.toggle('err', wrong);
    if (wrong) allOk = false;
  }
  return allOk;
}


/* ---------- 5. 제출하기 ---------- */
function submitForm(type) {
  const form = document.getElementById('panel-' + type);
  if (!checkForm(form)) {
    toast('필수 항목을 확인해 주세요.');
    return;
  }

  const isBusking = type == 'busking';
  const name = document.getElementById(isBusking ? 'b-team' : 't-booth').value;
  const random = Math.floor(Math.random() * 900000) + 100000;   // 6자리 숫자
  const no = (isBusking ? 'BK-' : 'BT-') + random;

  // 저장된 목록 맨 앞에 새 신청을 넣고 다시 저장
  const list = loadApps();
  list.unshift({ no: no, type: type, name: name, at: new Date().toLocaleString() });
  saveApps(list);

  // 완료 팝업
  setText('doneType', isBusking ? '버스킹 공연' : '부스 운영');
  setText('doneNo', no);
  openModal('doneModal');
  setStep(5);

  // 입력칸 비우기
  form.reset();
  updateAllCounts();
}


/* ---------- 6. 이 기기에서 접수한 신청 ---------- */
// localStorage에는 글자만 저장할 수 있어서 JSON 글자로 바꿔서 저장해요
function loadApps() {
  return JSON.parse(localStorage.getItem('autumnBuskingApps')) || [];
}

function saveApps(list) {
  localStorage.setItem('autumnBuskingApps', JSON.stringify(list));
  drawMyApps();
}

function drawMyApps() {
  const list = loadApps();
  const ul = document.getElementById('myApps');
  ul.innerHTML = list.length ? '' : '<li><span>아직 접수한 신청이 없어요.</span></li>';

  for (let i = 0; i < list.length; i++) {
    const app = list[i];
    const badge = app.type == 'booth' ? '<span class="badge yellow">부스</span>' : '<span class="badge">버스킹</span>';

    const li = document.createElement('li');
    li.innerHTML = `
      <span>${badge} <b></b><br><small>${app.no} · ${app.at}</small></span>
      <button onclick="deleteApp(${i})">삭제</button>`;
    li.querySelector('b').textContent = app.name;   // 사용자가 쓴 글은 textContent로 넣기
    ul.append(li);
  }
}

// num번째 신청 지우기
function deleteApp(num) {
  const list = loadApps();
  list.splice(num, 1);
  saveApps(list);
  toast('신청 내역을 삭제했어요.');
}

drawMyApps();
