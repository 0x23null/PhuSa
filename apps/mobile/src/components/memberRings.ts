// Match the off-centre rings on the web pass. A single static path avoids
// mounting or animating dozens of individual ellipses during launch.
export const rings = Array.from({ length: 50 }, (_, i) => {
  const rx = 7 + i * 9;
  const ry = rx * 1.08;
  return `M${399 - rx} 304a${rx} ${ry} 0 0 1 ${rx * 2} 0`;
}).join(' ');
