# portfolio

Vite + React 로 만든 히어로 슈터 테마의 포트폴리오 샘플입니다.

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

화면에 보이는 이름, 프로젝트, 기술, 경력, 연락처는 대부분 `src/data.js` 에 있습니다.
현재 값은 모두 **샘플**이므로 실제 내용으로 바꿔 주세요.
브라우저 탭 제목과 설명은 `index.html`, 색상은 `src/styles.css` 상단의 `:root` 에서 바꿉니다.

## 안내

블리자드 및 오버워치와 무관하며, 게임의 로고·캐릭터·이미지를 사용하지 않습니다.
