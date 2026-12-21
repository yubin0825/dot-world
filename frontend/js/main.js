// 캔버스 준비
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

// 설정 확인용 : 화면에 글자가 보이면 성공
ctx.fillStyle = '#fff';
ctx.font = '20px sans-serif';
ctx.fillText('dot-world 준비 완료!', 20, 40);

// TODO 1단계-1 : 맵 그리기
// TODO 1단계-2 : 캐릭터 이동
// TODO 1단계-3 : 충돌
// TODO 1단계-4 : 상호작용
// TODO 1단계-5 : NPC 대화
