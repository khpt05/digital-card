/* =====================================================================
   명함 정보: 이 부분만 고치면 화면이 바뀝니다.
   - 비워 둔 항목('')은 화면에 나타나지 않습니다.
   - 전화번호·이메일 등을 바꾸면 contact.vcf도 같이 고쳐 주세요.
   ===================================================================== */
const CARD = {
  ko: { name: '김기현', altName: 'Kim, Ki Hyun', org: '경운대학교', dept: '물리치료학과', title: '조교수, 이학박사', address: '경상북도 구미시 산동읍 강동로 730', zip: '39160' },
  en: { name: 'Kim, Ki Hyun', altName: '김기현', org: 'Kyungwoon University', dept: 'Department of Physical Therapy', title: 'Ph.D.', address: '730, Gangdong-ro, Sandong-eup, Gumi-si, Gyeongsangbuk-do, Korea', zip: '39160' },

  mobile: '010-9505-0734',
  office: '054-479-1335',
  main:   '054-479-1111',        // 대표전화 (1111~3)
  fax:    '0504-033-0734',
  email:  'khpt05@ikw.ac.kr',

  homepage:  'https://www.ikw.ac.kr',
  blog:      '',                 // 예: 'https://blog.naver.com/아이디'
  instagram: '',
  youtube:   '',
  linkedin:  '',

  mapQuery: '경운대학교',         // 지도 앱에서 검색할 이름
  siteUrl:  '',                  // 비워 두면 현재 접속 주소로 공유·QR코드를 만듭니다
};

/* 화면 문구 */
const TEXT = {
  ko: {
    save: '연락처에 저장', call: '전화', sms: '문자', mail: '이메일', share: '공유',
    contact: '연락처', mobile: '휴대전화', office: '연구실', main: '대표전화', fax: '팩스', email: '이메일',
    place: '오시는 길', naver: '네이버 지도', kakao: '카카오맵', copyAddr: '주소 복사',
    links: '홈페이지', homepage: '경운대학교', blog: '블로그', instagram: '인스타그램', youtube: '유튜브', linkedin: '링크드인',
    shareCard: '명함 공유', shareDo: '공유하기', copyUrl: '링크 복사', saveQr: 'QR코드 저장',
    qrOk: '카메라로 비추면 이 명함이 열립니다', qrNo: 'GitHub Pages에 올리면 이 자리에 QR코드가 나타납니다', qrAlt: '온라인 명함 QR코드',
    home: '홈 화면에 추가', install: '홈 화면에 추가', iosT: '아이폰', andT: '안드로이드',
    ios1: 'Safari에서 공유 버튼을 누릅니다.', ios2: '‘홈 화면에 추가’를 선택합니다.', ios3: '오른쪽 위의 ‘추가’를 누릅니다.',
    and1: 'Chrome에서 오른쪽 위 메뉴를 누릅니다.', and2: '‘홈 화면에 추가’를 선택합니다.', and3: '‘설치’ 또는 ‘추가’를 누릅니다.',
    foot: '이 명함은 방문 기록이나 개인정보를 수집하지 않습니다.',
    hintIos: '열리는 화면에서 연락처 추가를 누르세요', hintAnd: '내려받은 파일을 열면 연락처에 저장됩니다', hintKakao: '카카오톡 밖의 브라우저에서 열립니다',
    copiedUrl: '링크를 복사했습니다', copiedAddr: '주소를 복사했습니다', copyFail: '복사하지 못했습니다. 길게 눌러 복사하세요',
  },
  en: {
    save: 'Save contact', call: 'Call', sms: 'Text', mail: 'Email', share: 'Share',
    contact: 'Contact', mobile: 'Mobile', office: 'Office', main: 'Main line', fax: 'Fax', email: 'Email',
    place: 'Location', naver: 'Naver Map', kakao: 'KakaoMap', copyAddr: 'Copy address',
    links: 'Websites', homepage: 'Kyungwoon Univ.', blog: 'Blog', instagram: 'Instagram', youtube: 'YouTube', linkedin: 'LinkedIn',
    shareCard: 'Share this card', shareDo: 'Share', copyUrl: 'Copy link', saveQr: 'Save QR code',
    qrOk: 'Scan with a camera to open this card', qrNo: 'The QR code appears once this page is online', qrAlt: 'QR code for this card',
    home: 'Add to Home Screen', install: 'Add to Home Screen', iosT: 'iPhone', andT: 'Android',
    ios1: 'Tap the Share button in Safari.', ios2: 'Choose “Add to Home Screen”.', ios3: 'Tap “Add” at the top right.',
    and1: 'Open the menu at the top right in Chrome.', and2: 'Choose “Add to Home screen”.', and3: 'Tap “Install” or “Add”.',
    foot: 'This card does not collect visit records or personal data.',
    hintIos: 'Tap the add-contact option on the next screen', hintAnd: 'Open the downloaded file to save the contact', hintKakao: 'Opens in a browser outside KakaoTalk',
    copiedUrl: 'Link copied', copiedAddr: 'Address copied', copyFail: 'Could not copy. Press and hold to copy',
  },
};

/* ===== 아래는 기능 코드입니다. 보통은 고치지 않아도 됩니다. ===== */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const UA = navigator.userAgent;
const IS_KAKAO = /KAKAOTALK/i.test(UA);
const IS_ANDROID = /Android/i.test(UA);
const IS_IOS = /iPhone|iPad|iPod/i.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
let lang = 'ko';

const intl = (n) => '+82' + n.replace(/\D/g, '').replace(/^0/, '');
const shown = (n) => (lang === 'en' ? '+82-' + n.replace(/^0/, '') : n);

/* 공유용 주소: 내 컴퓨터에서 미리 볼 때는 빈 값 */
function pageUrl() {
  if (CARD.siteUrl) return CARD.siteUrl;
  const local = !/^https?:$/.test(location.protocol) || /^(localhost|127\.|\[::1\])/.test(location.hostname);
  return local ? '' : location.origin + location.pathname.replace(/index\.html$/, '');
}

function row(label, value, href, external) {
  const li = document.createElement('li');
  const box = document.createElement(href ? 'a' : 'div');
  if (href) box.href = href; else box.className = 'plain';
  if (external) { box.target = '_blank'; box.rel = 'noopener'; }
  for (const [c, t] of [['k', label], ['v', value]]) {
    const s = document.createElement('span');
    s.className = c; s.textContent = t; box.append(s);
  }
  if (external) box.insertAdjacentHTML('beforeend', '<svg aria-hidden="true"><use href="#i-out"/></svg>');
  li.append(box);
  return li;
}

function render() {
  const t = TEXT[lang], c = CARD[lang];
  document.documentElement.lang = lang;
  $$('[data-t]').forEach((e) => { e.textContent = t[e.dataset.t]; });
  $$('[data-f]').forEach((e) => { e.textContent = c[e.dataset.f]; });
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));

  const phone = CARD.mobile || CARD.office;
  $('#qCall').href = 'tel:' + intl(phone);
  $('#qSms').hidden = !CARD.mobile;
  $('#qSms').href = 'sms:' + intl(CARD.mobile);
  $('#qMail').hidden = !CARD.email;
  $('#qMail').href = 'mailto:' + CARD.email;

  const list = [];
  for (const k of ['mobile', 'office', 'main']) if (CARD[k]) list.push(row(t[k], shown(CARD[k]), 'tel:' + intl(CARD[k])));
  if (CARD.fax) list.push(row(t.fax, shown(CARD.fax)));
  if (CARD.email) list.push(row(t.email, CARD.email, 'mailto:' + CARD.email));
  $('#contacts').replaceChildren(...list);

  const links = ['homepage', 'blog', 'instagram', 'youtube', 'linkedin'].filter((k) => CARD[k]);
  $('#linkBox').hidden = !links.length;
  $('#links').replaceChildren(...links.map((k) => row(t[k], new URL(CARD[k]).hostname.replace(/^www\./, ''), CARD[k], true)));

  $('#placeBox').hidden = !c.address;
  const q = encodeURIComponent(CARD.mapQuery);
  $('#naver').href = 'https://map.naver.com/p/search/' + q;
  $('#kakao').href = 'https://map.kakao.com/link/search/' + q;

  $('#saveHint').textContent = IS_KAKAO ? t.hintKakao : IS_IOS ? t.hintIos : t.hintAnd;
  $('#qr').alt = t.qrAlt;
  $('#qrNote').textContent = pageUrl() ? t.qrOk : t.qrNo;
}

let toastTimer;
function toast(msg) {
  $('#toast').textContent = msg;
  $('#toast').classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('on'), 2200);
}

async function copy(text, done) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch {
    const a = document.createElement('textarea');
    a.value = text; a.readOnly = true; a.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(a); a.select();
    try { ok = document.execCommand('copy'); } catch { /* 아래에서 안내 */ }
    a.remove();
  }
  toast(ok ? done : TEXT[lang].copyFail);
}

const copyLink = () => copy(pageUrl() || location.href, TEXT[lang].copiedUrl);

async function share() {
  if (!navigator.share) return copyLink();
  try {
    await navigator.share({ title: document.title, url: pageUrl() || location.href });
  } catch (e) {
    if (e.name !== 'AbortError') copyLink();   // 사용자가 공유 창을 닫은 경우는 그대로 둡니다
  }
}

function drawQr(url) {
  const qr = qrcode(0, 'M');
  qr.addData(url); qr.make();
  const n = qr.getModuleCount(), quiet = 4, size = n + quiet * 2, cell = Math.ceil(1024 / size);
  const cv = document.createElement('canvas');
  cv.width = cv.height = size * cell;
  const g = cv.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height);
  g.fillStyle = '#000';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) g.fillRect((x + quiet) * cell, (y + quiet) * cell, cell, cell);
  const png = cv.toDataURL('image/png');
  $('#qr').src = png; $('#qr').hidden = false;
  $('#saveQr').href = png; $('#saveQr').download = 'digital-card-qr.png'; $('#saveQr').hidden = false;
}

$$('[data-lang]').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.lang === lang) return;
  lang = b.dataset.lang;
  render();
  const h = $('#hero');
  h.classList.remove('flip'); void h.offsetWidth; h.classList.add('flip');
}));
$$('.js-share').forEach((b) => b.addEventListener('click', share));
$('#copyUrl').addEventListener('click', copyLink);
$('#copyAddr').addEventListener('click', () => copy(`${CARD[lang].address} (${CARD[lang].zip})`, TEXT[lang].copiedAddr));

/* 카카오톡 내부 브라우저는 파일 내려받기가 막힐 수 있어 기본 브라우저로 엽니다 */
$('#save').addEventListener('click', (e) => {
  if (!IS_KAKAO) return;
  e.preventDefault();
  location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent($('#save').href);
});

/* 홈 화면 추가 */
if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) $('#homeBox').hidden = true;
if (IS_IOS) $('#ios').open = true;
if (IS_ANDROID) $('#android').open = true;
addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  $('#install').hidden = false;
  $('#install').onclick = async () => { e.prompt(); await e.userChoice; $('#install').hidden = true; };
});

if (new URLSearchParams(location.search).get('lang') === 'en') lang = 'en';   // 영문 명함 바로 열기: ?lang=en
render();
if (pageUrl()) drawQr(pageUrl());
