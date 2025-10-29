
const canvas = document.getElementById('smileyCanvas');
const ctx = canvas.getContext('2d');


ctx.beginPath();
ctx.arc(200, 200, 150, 0, Math.PI * 2);
ctx.fillStyle = 'yellow';
ctx.fill();
ctx.stroke();

// eyes
ctx.beginPath();
ctx.arc(150, 180, 20, 0, Math.PI * 2);
ctx.fillStyle = 'black';
ctx.fill();
ctx.beginPath();
ctx.arc(250, 180, 20, 0, Math.PI * 2);
ctx.fill();

//nose
ctx.beginPath();
ctx.moveTo(200, 200);
ctx.lineTo(200, 250);
ctx.stroke();

// smile line
ctx.beginPath();
ctx.arc(200, 220, 80, 0, Math.PI);
ctx.stroke();

ctx.font = '25px Arial bold';
ctx.fillStyle = 'green';
ctx.fillText('The Canvas brought me to life!', 46, 380);