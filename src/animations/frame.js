// The desktop phone is a uniform scale of a 390 × 844 viewport.
// Convert DOM measurements back to device pixels before animating its children.
export function frameRect(element) {
  const box = element.getBoundingClientRect();
  const frame = element.closest('.device-frame');
  const scale = frame && parseFloat(getComputedStyle(frame).scale);
  if (!scale || scale === 1) return box;
  return new DOMRect(box.x / scale, box.y / scale, box.width / scale, box.height / scale);
}

export function fitPhone(frame) {
  const fit = () =>
    frame.style.setProperty('--phone-scale', Math.min(1, (window.innerHeight - 32) / 868));
  fit();
  window.addEventListener('resize', fit);
}
