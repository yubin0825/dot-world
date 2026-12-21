# 2단계부터 사용
from fastapi import FastAPI

app=FastAPI()

@app.get("/")
def root():
    return {"message": "dot-world server"}

# TODO 2단계-6 : 회원가입, 로그인 (DB, JWT)
# TODO 3단계-7 : 채팅 (WebSocket)
# TODO 3단계-8 : 캐릭터 위치 공유 (WebSocket)
