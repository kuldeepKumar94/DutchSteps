export const RESOURCES = {
  bruzz: {
    title: 'BRUZZ',
    dutchStories: 'https://www.bruzz.be/eenvoudig-nederlands',
    englishContext: 'https://www.bruzz.be/?lang=en',
    listening: 'https://www.bruzz.be/luister',
  },
  duolingo: { title: 'Duolingo', home: 'https://www.duolingo.com/' },
  brulingua: { title: 'Brulingua', home: 'https://brulingua.be/en/' },
  nedbox: { title: 'NedBox', home: 'https://www.nedbox.be/', descriptor: 'Belgian Dutch' },
  nt2TaalMenu: { title: 'NT2 TaalMenu', home: 'https://nt2taalmenu.nl/', descriptor: 'A1–B2' },
  oefenen: { title: 'Oefenen.nl', home: 'https://oefenen.nl/' },
  nos: { title: 'NOS easy news', home: 'https://nos.nl/programmas' },
  linkedIn: { title: 'LinkedIn', feed: 'https://www.linkedin.com/feed/' },
} as const;

export const HABIT_PLATFORM_RESOURCES = {
  Duolingo: RESOURCES.duolingo,
  Brulingua: RESOURCES.brulingua,
} as const;

export const FREE_RESOURCE_LINKS = [
  { id: 'nedbox', label: 'NedBox', description: 'Belgian Dutch', href: RESOURCES.nedbox.home },
  { id: 'nt2', label: 'NT2 TaalMenu', description: 'A1–B2', href: RESOURCES.nt2TaalMenu.home },
  { id: 'oefenen', label: 'Oefenen.nl', description: 'Practice', href: RESOURCES.oefenen.home },
  { id: 'nos', label: 'NOS easy news', description: 'Listening', href: RESOURCES.nos.home },
] as const;
