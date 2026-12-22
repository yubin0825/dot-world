// ===== 1. 캔버스 준비 =====
const canvas=document.getElementById('game');
const ctx=canvas.getContext('2d');
ctx.imageSmoothingEnabled=false;   // 도트 그림을 크게 그려도 흐려지지 않게

// ===== 2. 이미지 불러오기 =====
// 타일맵
const TILE=16;      // 타일 원래 크기
const SCALE=1;      // 화면에 3배로 키워서 그리기 (16 -> 48)
let map=null;       // 맵 JSON이 들어갈 변수

const tilesetImg=new Image();
tilesetImg.src='assets/tiles/tilemap_packed.png';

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
let mapWidth=640;   // 맵 JSON이 로드되면 실제 크기로 바뀜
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

function drawMap(camX, camY) {
    const tileset=map.tilesets[0];
    const columns=tileset.columns;        // 타일셋 그림 한 줄에 타일이 몇 개인지
    const size=TILE*SCALE;                // 화면에 그릴 타일 크기 (48)

    for (const layer of map.layers) {     // ground -> objects 순서로
        for (let row=0; row < map.height; row++) {
            for (let col=0; col < map.width; col++) {
                const gid=layer.data[row*map.width+col];   // 이 칸에 찍힌 타일 번호
                if (gid === 0) continue;                    // 0 = 빈 칸

                const id=gid-tileset.firstgid;              // 타일셋 안에서 몇 번째 타일인지
                const sx=(id % columns)*TILE;               // 타일셋 그림에서 잘라올 위치
                const sy=Math.floor(id/columns)*TILE;

                ctx.drawImage(
                    tilesetImg,
                    sx, sy, TILE, TILE,                     // 타일셋에서 잘라올 부분
                    col*size-camX, row*size-camY, size, size   // 화면에 그릴 위치와 크기
                );
            }
        }
    }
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
    
    drawMap(camX, camY);
    ctx.drawImage(img, player.x-camX, player.y-camY, player.size, player.size);}

// ===== 7. 게임 루프 =====
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

fetch('maps/town.json')
    .then(res => res.json())
    .then(data => {
        map=data;
        mapWidth=map.width*TILE*SCALE;
        mapHeight=map.height*TILE*SCALE;
        gameLoop();
    });