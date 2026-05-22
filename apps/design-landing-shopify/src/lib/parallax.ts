export const getParallax = (xMove: number, yMove: number, baseScale = 1) => ({
  transform: `scale(${baseScale}) translate(calc(var(--mx, 0) * ${xMove}px), calc(var(--my, 0) * ${yMove}px))`,
});

export const get3DCardStyle = (
  xMove: number,
  yMove: number,
  tiltZ: number,
  tiltX: number,
  tiltY: number,
  rotXMouse = 0,
  rotYMouse = 0,
) => ({
  transform: `translate(calc(var(--mx, 0) * ${xMove}px), calc(var(--my, 0) * ${yMove}px)) rotateZ(${tiltZ}deg) rotateX(calc(${tiltX}deg + var(--my, 0) * ${rotXMouse}deg)) rotateY(calc(${tiltY}deg + var(--mx, 0) * ${rotYMouse}deg))`,
});
