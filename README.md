# 김기현 온라인 명함

앱 설치 없이 링크나 QR코드로 여는 명함입니다. 서버, 유료 서비스, 방문 추적이 없습니다.

## 올리기 전에 확인할 것

GitHub Pages는 누구나 볼 수 있습니다. 무료 계정에서는 저장소도 공개(Public)여야 하므로 파일 안의 전화번호와 이메일도 공개됩니다. 한 번 올린 내용은 나중에 지워도 저장소 변경 기록에 남습니다. 공개하지 않을 항목은 **올리기 전에** `script.js`와 `contact.vcf` 두 곳에서 지우세요.

## 배포 방법

1. `index.html`에서 `GITHUB_ID` 3곳을 본인 GitHub 계정명으로 바꿉니다. 카카오톡 미리보기에 필요합니다.
2. GitHub에서 **New repository**를 누르고 이름은 `digital-card`, 공개 범위는 **Public**으로 만듭니다.
3. **uploading an existing file**을 누르고 이 폴더 **안의** 파일과 `assets` 폴더를 끌어다 놓은 뒤 **Commit changes**를 누릅니다. `index.html`이 저장소 첫 화면에 보여야 합니다.
4. **Settings > Pages**에서 Source는 **Deploy from a branch**, Branch는 **main**과 **/(root)**를 고르고 **Save**를 누릅니다.
5. 잠시 뒤 `https://계정명.github.io/digital-card/`로 접속합니다. QR코드는 접속한 주소로 자동 생성됩니다.

이미 `digital-card` 저장소가 있으면 새로 만들지 말고 그 안의 파일을 교체하세요. 저장소 이름이 같으면 주소와 QR코드가 그대로 유지됩니다.

## 정보 수정

GitHub에서 파일을 열고 연필 버튼을 눌러 고친 뒤 **Commit changes**를 누릅니다.

| 바꿀 내용 | 고칠 파일 |
| --- | --- |
| 전화번호, 이메일, 직위, 주소 | `script.js` 맨 위 `CARD`와 `contact.vcf` |
| 블로그, SNS | `script.js`의 `blog`, `instagram`, `youtube`, `linkedin` (비워 두면 숨김) |
| 소속·직위(카카오톡 미리보기) | `index.html`의 `title`, `description`, `og:` 항목과 `assets/og-image.png` |
| 로고 | `assets/logo.png` |
| 색상 | `style.css` 맨 위 변수 |

`contact.vcf`는 UTF-8로 저장해야 한글이 깨지지 않습니다. GitHub 편집 화면에서 고치면 UTF-8이 유지됩니다.

## 알아 둘 점

- 영문 명함 바로 열기: 주소 뒤에 `?lang=en`을 붙입니다.
- 검색 노출: 기본은 검색엔진 제외(`noindex`)입니다. 노출하려면 `index.html`의 `robots` 줄을 지웁니다.
- 카카오톡 미리보기가 예전 내용이면 카카오 개발자 사이트의 공유 디버거에서 캐시를 초기화합니다.

## 배포 후 휴대폰 확인

- [ ] 아이폰 Safari, 안드로이드 Chrome에서 연락처 저장과 한글 표시
- [ ] 카카오톡 대화방에서 링크를 열어 연락처 저장
- [ ] 전화, 문자, 이메일, 지도 버튼
- [ ] 공유하기, 링크 복사, QR코드 저장과 인식
- [ ] 카카오톡 링크 미리보기
- [ ] 홈 화면에 추가

## 파일 구성

- `index.html` 메인 페이지, `style.css` 디자인, `script.js` 정보와 기능
- `contact.vcf` 연락처 파일, `manifest.webmanifest` 홈 화면 추가 정보
- `assets/` 로고, 아이콘, 공유 이미지, QR코드 생성기(qrcode-generator, Kazuhiko Arase, MIT)
