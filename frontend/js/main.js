// ===== 1. 캔버스 준비 =====
const canvas=document.getElementById('game');
const ctx=canvas.getContext('2d');
ctx.imageSmoothingEnabled=false;   // 도트 그림을 크게 그려도 흐려지지 않게

// ===== 2. 이미지 불러오기 =====
const bgImg=new Image();
bgImg.src='assets/background.png';

const playerImg=new Image();
playerImg.src='assets/characters/player.png';

// ===== 3. 캐릭터 정보 =====
const player={
    x: 300,       // 가로 위치
    y: 220,       // 세로 위치
    size: 16,     // 화면에 그릴 크기 (16x16 그림을 3배로)
    speed: 2      // 한 번에 움직이는 픽셀 수
};

// ===== 4. 키보드 입력 =====
const keys={};   // 지금 눌려 있는 키 목록

document.addEventListener('keydown', function(e) {
    keys[e.key]=true;      // 누르면 true
});

document.addEventListener('keyup', function(e) {
    keys[e.key]=false;     // 떼면 false
});

// ===== 5. 위치 계산 =====
function update() {
    if (keys['ArrowUp'])    player.y-=player.speed;
    if (keys['ArrowDown'])  player.y+=player.speed;
    if (keys['ArrowLeft'])  player.x-=player.speed;
    if (keys['ArrowRight']) player.x+=player.speed;

    // 화면 밖으로 못 나가게
    if (player.x < 0) player.x=0;
    if (player.y < 0) player.y=0;
    if (player.x > canvas.width-player.size)  player.x=canvas.width-player.size;
    if (player.y > canvas.height-player.size) player.y=canvas.height-player.size;
}

// ===== 6. 화면 그리기 =====
function draw() {
    ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);                // 배경
    ctx.drawImage(playerImg, player.x, player.y, player.size, player.size); // 캐릭터
}

// ===== 7. 게임 루프 =====
function gameLoop() {
    update();                          // 위치 계산
    draw();                            // 그리기
    requestAnimationFrame(gameLoop);   // 다음 화면에서 또 실행 (1초에 약 60번)
}

// 이미지가 다 로드되면 시작
playerImg.onload=function() {
    gameLoop();
};