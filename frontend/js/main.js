// ===== 1. 캔버스 준비 =====
const canvas=document.getElementById('game');
const ctx=canvas.getContext('2d');
ctx.imageSmoothingEnabled=false;   // 도트 그림을 크게 그려도 흐려지지 않게

// ===== 2. 이미지 불러오기 =====
const bgImg=new Image();
bgImg.src='assets/background.png';

// 방향별 캐릭터 이미지
const playerImgs={
    down: new Image(),
    up: new Image(),
    left: new Image(),
    right: new Image()
};
playerImgs.down.src='assets/characters/player_down.png';
playerImgs.up.src='assets/characters/player_up.png';
playerImgs.left.src='assets/characters/player_left.png';
playerImgs.right.src='assets/characters/player_right.png';

// ===== 3. 캐릭터 정보 =====
let mapWidth=640;    // 배경이 로드되면 실제 크기로 바뀜
let mapHeight=480;

const player={
    x: 300,       // 가로 위치
    y: 220,       // 세로 위치
    size: 16,     // 화면에 그릴 크기 (16x16 그림을 3배로)
    speed: 2,      // 한 번에 움직이는 픽셀 수
    dir: 'down'      // 지금 바라보는 방향 (처음엔 정면)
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
    if (keys['ArrowUp'])    { player.y-=player.speed; player.dir='up'; }
    if (keys['ArrowDown'])  { player.y+=player.speed; player.dir='down'; }
    if (keys['ArrowLeft'])  { player.x-=player.speed; player.dir='left'; }
    if (keys['ArrowRight']) { player.x+=player.speed; player.dir='right'; }

    // 맵 밖으로 못 나가게
    if (player.x < 0) player.x=0;
    if (player.y < 0) player.y=0;
    if (player.x > mapWidth-player.size)  player.x=mapWidth-player.size;
    if (player.y > mapHeight-player.size) player.y=mapHeight-player.size;
}

// ===== 6. 화면 그리기 =====
function draw() {
    // 카메라 위치 : 캐릭터가 화면 가운데 오도록
    let camX=player.x+player.size/2-canvas.width/2;
    let camY=player.y+player.size/2-canvas.height/2;

    // 카메라가 맵 밖을 비추지 않게
    if (camX < 0) camX=0;
    if (camY < 0) camY=0;
    if (camX > mapWidth-canvas.width)   camX=mapWidth-canvas.width;
    if (camY > mapHeight-canvas.height) camY=mapHeight-canvas.height;

    const img=playerImgs[player.dir];   // 지금 방향의 그림 고르기

    ctx.drawImage(bgImg, -camX, -camY);                                                  // 배경을 카메라만큼 반대로 밀어서 그림
    ctx.drawImage(img, player.x-camX, player.y-camY, player.size, player.size);}

// ===== 7. 게임 루프 =====
function gameLoop() {
    update();                          // 위치 계산
    draw();                            // 그리기
    requestAnimationFrame(gameLoop);   // 다음 화면에서 또 실행 (1초에 약 60번)
}

bgImg.onload=function() {
    mapWidth=bgImg.width;     // 배경 원래 크기 = 맵 크기
    mapHeight=bgImg.height;
    gameLoop();
};