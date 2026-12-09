export type Course = {
  id: string
  title: string
  description: string
  price: number
  dates: string[]
}

export const courses: Course[] = [
  {
    id: 'online-marketing',
    title: 'Online marketing',
    description:
      'Naučíte se základy reklamy na sociálních sítích a ve vyhledávačích. 40 hodin, online.',
    price: 4900,
    dates: ['12. 1. 2027', '9. 2. 2027', '9. 3. 2027'],
  },
  {
    id: 'zaklady-ucetnictvi',
    title: 'Základy účetnictví',
    description:
      'Zorientujete se v účetních dokladech, základech evidence a každodenní agendě účetní.',
    price: 5900,
    dates: ['19. 1. 2027', '16. 2. 2027', '16. 3. 2027'],
  },
  {
    id: 'sprava-socialnich-siti',
    title: 'Správa sociálních sítí',
    description:
      'Naučíte se plánovat obsah, připravovat příspěvky a vyhodnocovat komunikaci na sociálních sítích.',
    price: 4500,
    dates: ['26. 1. 2027', '23. 2. 2027'],
  },
]
