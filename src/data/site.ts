export type Project = {
  id: string
  number: string
  name: string
  category: string
  status: string
  statusTone: 'active' | 'paused' | 'concept'
  summary: string
  opportunity: string
  direction: string
  contribution: string
  considerations: string[]
  link?: string
  linkLabel?: string
}

export const site = {
  name: 'Hamja Shaikh',
  descriptor: 'Computer Science & Engineering · Pune, India',
  github: 'https://github.com/Imhamza86',
  email: '',
  linkedin: '',
}

export const projects: Project[] = [
  {
    id: 'lekha', number: '01', name: 'Lekha',
    category: 'Voice-first assistant / AI / Product exploration',
    status: 'Prototype · evolving', statusTone: 'active',
    summary: 'Exploring a more natural way for small businesses in India to interact with everyday digital workflows: through voice, familiar language, and practical assistance.',
    opportunity: 'Many small-business tools assume users are comfortable navigating dense interfaces and typing structured information. Lekha explores whether voice-led interactions and Indian-language support can make routine workflows feel more approachable.',
    direction: 'A voice-first assistant for shopkeeping workflows, with conversational help, customer and business context, and a longer-term path across web, mobile, and desktop.',
    contribution: 'Product direction, concept development, interface feedback, and iterative prototype work. The existing prototype has exposed important reliability and usability challenges that still need engineering attention.',
    considerations: ['Reliable speech input and language handling', 'Correct interpretation of amounts, quantities, and dates', 'Grounded responses instead of unpredictable chat output', 'Clear customer and business context', 'Accessible workflows for real shop environments'],
    link: 'https://github.com/Imhamza86/lekha', linkLabel: 'Explore repository',
  },
  {
    id: 'blue-blaze-chess', number: '02', name: 'Blue Blaze Chess',
    category: 'Chess / Software product / Game technology',
    status: 'Early exploration · rebuild direction', statusTone: 'active',
    summary: 'A long-term product direction focused on what makes a chess experience feel clear, responsive, and worth returning to.',
    opportunity: 'Chess products bring together rules, interaction design, analysis, learning, and community. Building one well means understanding how these systems fit together rather than simply reproducing a board.',
    direction: 'Develop the initial experiment into a thoughtfully engineered chess product, using established platforms as quality benchmarks rather than claiming feature parity.',
    contribution: 'Initial experimentation and product direction. The next phase is a deliberate rebuild, with architecture, interaction quality, and a realistic feature scope established before expansion.',
    considerations: ['Correct chess rules and state management', 'Board interaction and responsive layouts', 'Separation of game logic from interface', 'A maintainable path toward analysis and online play'],
  },
  {
    id: 'loom', number: '03', name: 'The Loom of Unspoken Things',
    category: 'Narrative puzzle game / Interactive storytelling',
    status: 'Concept & design exploration', statusTone: 'concept',
    summary: 'An interactive storytelling concept where memory, environmental clues, and puzzle mechanics shape how a story is uncovered.',
    opportunity: 'The project explores how a player can understand a narrative through observation and interaction, rather than relying only on exposition.',
    direction: 'Build a world in which environmental details and puzzle-solving gradually reveal the emotional and narrative structure of the experience.',
    contribution: 'Original concept direction, idea development, documentation, and iterative creative decisions. The project is currently at the concept and design stage rather than a completed playable release.',
    considerations: ['Narrative structure and pacing', 'Environmental storytelling', 'Clue readability and puzzle fairness', 'A consistent relationship between mechanics and theme'],
  },
  {
    id: 'bhashashield', number: '04', name: 'BhashaShield',
    category: 'Multilingual digital safety / AI / Dataset exploration',
    status: 'Paused · research and dataset work', statusTone: 'paused',
    summary: 'Exploring how multilingual message classification could help surface potentially suspicious digital messages across languages commonly used in India.',
    opportunity: 'Scam messages move across scripts, languages, and mixed-language writing. Detection systems need to account for that variation while being careful about false positives and uncertainty.',
    direction: 'Investigate scam-risk classification for SMS, messaging apps, and email, beginning with English, Hindi, Hinglish, and Marathi, with broader language coverage as a research direction.',
    contribution: 'Dataset-oriented development and exploration of an AI/ML workflow. The project is paused for now and has not been presented as a deployed protection tool or validated production detector.',
    considerations: ['Dataset quality, balance, and representativeness', 'Code-mixed and transliterated language', 'Evaluation beyond a single aggregate score', 'False-positive costs and responsible user messaging'],
  },
]

export const interests = [
  { title: 'Software engineering', note: 'Understanding how reliable software is designed and built.' },
  { title: 'Artificial intelligence', note: 'Exploring practical AI systems, data, and their limitations.' },
  { title: 'Product development', note: 'Connecting real problems, useful interfaces, and sound engineering.' },
  { title: 'Application architecture', note: 'Learning to structure systems that can evolve without becoming fragile.' },
  { title: 'Interactive experiences', note: 'The space where software, design, and play meet.' },
  { title: 'Technology entrepreneurship', note: 'Learning how useful products move from idea to reality.' },
]
