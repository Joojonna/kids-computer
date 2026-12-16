# 우리아이 컴퓨터

아이패드를 아이 전용 학습 컴퓨터처럼 쓰게 해 주는 웹앱(PWA)이에요. GitHub Pages에 올려서 씁니다.

## 파일

| 파일 | 하는 일 |
| --- | --- |
| index.html | 아이패드 앱 화면 전체 |
| admin.html | PC에서 여는 관리 페이지 (스킨, 놀이 시간, 영상, 아이 나이·캐릭터) |
| config.json | 관리 페이지가 고치는 설정 파일. 아이패드 앱이 켜질 때 읽어요 |
| sw.js | 인터넷이 끊겨도 앱이 켜지게 하고, 새 버전을 받아요 |
| manifest.webmanifest, icons/ | 홈 화면에 추가할 때 쓰는 이름과 아이콘 |
| skins/ | 관리 페이지에서 올린 캐릭터 그림이 저장되는 곳 (처음엔 없어요) |

## 주소

- 아이패드 앱: https://아이디.github.io/kids-computer/
- PC 관리 페이지: https://아이디.github.io/kids-computer/admin.html

## 처음 설치 순서

1. GitHub에 Public 저장소 kids-computer를 만들어요.
2. 이 폴더 안의 파일과 icons 폴더를 저장소 맨 위에 올려요 (Add file > Upload files).
3. Settings > Pages에서 Deploy from a branch, main, /(root)로 저장해요.
4. 아이패드 Safari에서 앱 주소를 열고 공유 > 홈 화면에 추가를 눌러요.
5. GitHub에서 토큰(Contents: Read and write, 이 저장소만)을 만들어 PC 관리 페이지에 넣어요.

## 주의

- 공개 저장소라 누구나 파일을 볼 수 있어요. 아이 실명, 사진, 비밀번호는 올리지 마세요. 아이 이름과 부모 비밀번호는 아이패드에만 저장돼요.
- 토큰은 비밀번호처럼 다뤄 주세요. 저장소에 올리지 말고, 새면 GitHub 설정에서 바로 지우세요.
