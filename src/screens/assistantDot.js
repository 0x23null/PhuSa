import dot from '../assistant.svg?raw';

// A page can contain the navigation, the full-size illustration and a moving
// copy at once. Scope paint references so hidden SVGs never own another's fill.
export function assistantDot(instance) {
  return dot.replaceAll('id="', `id="${instance}-`).replaceAll('url(#', `url(#${instance}-`);
}
