// Preserve the original study artwork, in canvas coordinates.
const {sin, cos, PI, hypot} = Math;
const turn = 2 * PI;
const lineCounts = [25, 15, 15, 19, 52, 8, 23, 12, 17, 14];

export function draw(ctx, index, progress) {
  const w = ctx.canvas.width / 2, h = ctx.canvas.height / 2;
  const t = turn * progress, q = (1 - cos(t)) / 2;
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgb(48 63 212)';
  ctx.fillRect(0, 0, 2*w, 2*h);
  ctx.strokeStyle = 'white';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';

  const count = lineCounts[index];
  for (let j = 0; j < count; j++) {
    const v = 2*j/(count-1) - 1, y = v*h*.64;
    ctx.beginPath();
    if (index === 4) {
      const a = turn*j/count, r = 180 - 135*q;
      ctx.moveTo(w + r*cos(a), h + r*sin(a));
      ctx.lineTo(w + (r+96)*cos(a), h + (r+96)*sin(a));
    } else if (index === 5) {
      const f = (j + progress) % count / count;
      ctx.globalAlpha = sin(PI*f)**.6;
      ctx.arc(w, h, 295*f, 0, turn);
    } else {
      let left = 0, right = 1;
      if (index === 7) {
        const f = (progress + 1 - j*.018) % 1;
        left = Math.max(0, (f-.54)/.46);
        right = Math.min(1, f/.46);
      }
      for (let k = 0; k <= 360; k++) {
        const u = left + (right-left)*k/360, x = (2*u-1)*w, a = turn*u;
        let X = x, Y = y;
        switch (index) {
          case 0: {
            const m = sin(PI*u)**2;
            Y = y*(1-.87*q*m) + m*(42*sin(2*a-t+.32*v) + 19*sin(3*a-2*t+.21*v));
            break;
          }
          case 1: Y += 55*sin(2*a-t); break;
          case 2: Y += 55*sin(2*a-t-j*.39); break;
          case 3: Y *= 1-.88*q; break;
          case 6: {
            const angle = 3.8*q*Math.max(0, 1-hypot(x,y)/305)**2;
            X = x*cos(angle) - y*sin(angle);
            Y = x*sin(angle) + y*cos(angle);
            break;
          }
          case 7: Y += 52*sin(a+v); break;
          case 8: Y += 60*sin(a-t+v) + 26*sin(2*a+2*t-v*1.6) + 13*cos(3*a-t+v); break;
          case 9: {
            const f = t/PI % 1;
            Y = y*.65 + (t<PI ? 1 : -1)*95*(1-2*(1-f)**5*(1+5*f)*cos(6*PI*f))*sin(PI*u)**2;
            break;
          }
        }
        ctx.lineTo(w+X, h+Y);
      }
    }
    ctx.stroke();
  }
}
