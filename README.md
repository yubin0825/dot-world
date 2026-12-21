# dot-world

도트 그래픽으로 된 가상 웹 공간에서 캐릭터가 돌아다니고, 다른 사람과 실시간으로 대화하는 2D 웹 프로젝트.

## 사용 기술
- **Frontend**: HTML, CSS, JavaScript (Canvas)
- **Backend**: Python, FastAPI, WebSocket, DB
- **AI**: Hugging Face pipeline (감정 분석, zero-shot 분류)
- **Map**: Tiled 맵 에디터 + Kenney 에셋 (CC0)
- **배포**: Linux (Rocky)

## 폴더 구조
```
dot-world/
├── frontend/          게임 화면 (브라우저에서 실행)
│   ├── index.html
│   ├── css/           스타일
│   ├── js/            게임 코드
│   ├── assets/        이미지 (tiles: 맵 타일, characters: 캐릭터)
│   └── maps/          Tiled에서 내보낸 맵 JSON
├── backend/           FastAPI 서버 (로그인, 채팅, WebSocket)
├── ai/                AI 관련 코드, 코랩 노트북
└── docs/              개발 일지
```

## 실행 방법
### Frontend
VS Code 확장 **Live Server** 설치 → `frontend/index.html` 우클릭 → **Open with Live Server**

### Backend (2단계부터)
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
브라우저에서 http://127.0.0.1:8000 접속

## 진행 상황
### 1단계: 혼자 노는 맵
- [ ] 1. 맵 그리기 (Tiled JSON 불러와서 캔버스에 그리기)
- [ ] 2. 캐릭터 이동 (방향키, 걷는 애니메이션, 카메라)
- [ ] 3. 충돌 (벽, 물, 건물)
- [ ] 4. 상호작용 (NPC, 물건 앞에서 스페이스바)
- [ ] 5. NPC 대화 (대화창)

### 2단계: 서버
- [ ] 6. FastAPI 서버 + 로그인 (DB, JWT)

### 3단계: 여러 명이 함께
- [ ] 7. 채팅 (WebSocket)
- [ ] 8. 다른 사람 캐릭터 보이기

### 4단계: AI
- [ ] 9. 채팅 감정 말풍선 / 채팅 필터
- [ ] 10. 질문을 알아듣는 NPC (선택)

### 5단계: 배포
- [ ] 11. 리눅스 서버에 배포

## 에셋 출처
- [Kenney](https://kenney.nl) — CC0 License
