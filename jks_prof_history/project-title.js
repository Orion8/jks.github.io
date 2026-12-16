// Round 2's suffix describes its genre, not a platform.
export function splitProjectTitle(work, lang) {
  const title = lang === 'ko' && work.titleKo ? work.titleKo : work.title;
  const divider = title.indexOf(' · ');
  if (divider < 0 || work.id === 'round-2') return [title, ''];
  return [title.slice(0, divider), title.slice(divider + 3)];
}
