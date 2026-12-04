# portfolio

Vite + React 로 만든 우주 영화 분위기의 포트폴리오입니다.

## 실행

Node.js 20.19 이상 (또는 22.12 이상)이 필요합니다.

```bash
npm install
npm run dev              # http://localhost:5173
npm run dev -- --host    # 같은 Wi-Fi의 휴대폰에서 확인
npm run build            # dist/ 생성
npm run preview
```

## 내용 수정

화면에 보이는 소개, 프로젝트, 기술, 경력, 연락처는 대부분 `src/data.js` 에 있습니다.
브라우저 탭 제목과 설명은 `index.html`, 색상은 `src/styles.css` 상단의 `:root` 에서 바꿉니다.

## 프로젝트 화면과 영상

`public/projects/<프로젝트>/` 에 파일을 넣고 `src/data.js` 의 해당 프로젝트에 `media` 를 지정합니다.
공개 저장소에 올리기 전에 이름, 이메일, 연락처가 보이지 않는지 확인하세요.

## 안내

기술 로고는 `react-icons` 패키지의 아이콘이며, 각 로고와 이름의 상표권은 해당 소유자에게 있습니다.


특정 영화와 무관하며, 영화의 로고·캐릭터·장면 이미지를 사용하지 않습니다.
