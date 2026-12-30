import dot from '../assistant.svg?raw';

// A page can contain the navigation, the full-size illustration and a moving
// copy at once. Scope paint references so hidden SVGs never own another's fill.
export function assistantDot(instance) {
  return dot.replaceAll('id="', `id="${instance}-`).replaceAll('url(#', `url(#${instance}-`);
}

// The same face is touchable on the welcome illustration and in the chat.
export function makeCompanionPlayful(button) {
  let count = 0;
  const face = button.querySelector('.assistant-dot');
  const smile = face.querySelector('.dot-smile');
  const original = smile.getAttribute('d');
  let timeout;
  button.addEventListener('click', () => {
    const mood = count++ % 3;
    clearTimeout(timeout);
    button.querySelectorAll('.dot-spark').forEach(el => el.remove());
    face.getAnimations().filter(a => a.id === 'react').forEach(a => a.cancel());
    smile.setAttribute('d', ['M108 148Q125 177 143 148','M118 155a8 8 0 1 1 16 0a8 8 0 1 1 -16 0','M111 148Q125 173 141 148Z'][mood]);
    button.dataset.reaction = mood;
    timeout = setTimeout(() => {
      delete button.dataset.reaction;
      smile.setAttribute('d', original);
      button.querySelectorAll('.dot-spark').forEach(el => el.remove());
    }, 900);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const moves = [
      ['scale(1.09,.88) translateY(5%)','translateY(-13%) rotate(-9deg)','translateY(1%) scale(1.03,.96)'],
      ['rotate(9deg) scale(.96)','rotate(-14deg) scale(1.1)','rotate(7deg)'],
      ['translateY(5%) scaleY(.89)','translateY(-15%) rotate(15deg)','rotate(-7deg)'],
    ];
    face.animate(['none',...moves[mood],'none'].map(transform => ({ transform, easing:'cubic-bezier(.25,.75,.4,1)' })),
      { id:'react', duration:650 });
    for (const side of [-1,1]) {
      const spark = document.createElement('i');
      spark.className = 'dot-spark';
      spark.textContent = ['✦','✧','♥'][mood];
      spark.style.left = side < 0 ? '4%' : '85%';
      button.append(spark);
      spark.animate([
        { transform:'scale(.2)', opacity:0 }, { opacity:1, offset:.3 },
        { transform:`translate(${side * 19}px,-48px) rotate(${side*20}deg) scale(1.22)`, opacity:0 },
      ], { duration:740, fill:'both' });
    }
  });
  return () => clearTimeout(timeout);
}
