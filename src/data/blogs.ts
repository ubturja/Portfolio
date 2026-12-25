export interface BlogSection {
  heading: string;
  paragraphs: string[];
  callout?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  isDraftPlaceholder: boolean;
  excerpt: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'from-competitive-programming-to-robot-learning',
    title: 'From Competitive Programming Puzzles to Robot Learning',
    subtitle:
      'Placeholder story draft — how solving math-like problems turned into a fascination with intelligent physical systems.',
    date: '2026-11-18',
    readTime: '4 min read',
    category: 'Journey',
    tags: ['Competitive Programming', 'Robot Learning', 'Reflections'],
    isDraftPlaceholder: true,
    excerpt:
      'I never planned to work on robotics or machine learning at the start. I just liked competitive programming problems because they felt like math puzzles that actually talked back.',
    sections: [
      {
        heading: 'The Puzzle Phase',
        paragraphs: [
          'My earliest memories of coding have nothing to do with web frameworks or servers. They were small algorithmic puzzles — figuring out a cleaner loop, spotting a hidden invariant, or watching a solution finally pass every edge case.',
          'What hooked me was the immediate feedback loop. You think like a mathematician, write a few lines of logic, and instantly find out whether your intuition matches reality.',
        ],
      },
      {
        heading: 'When Code Started Feeling Real',
        paragraphs: [
          'Somewhere during my Software Engineering degree at INTI, the problems stopped being purely abstract. Courses in Artificial Intelligence and Machine Learning showed that math could learn from messy data, while hackathons pushed me to ship full prototypes under time pressure.',
          'Then came embedded ideas and physics simulations. Watching two simulated robots in PyBullet try to move a rigid U-shaped object together — and seeing how tiny placement changes completely altered stability — gave me the same thrill those early programming puzzles did, only louder.',
        ],
        callout:
          'Draft note: Swap in a specific personal memory here — your first solved contest problem or the moment your PyBullet robots finally stopped spinning out.',
      },
      {
        heading: 'Where This Goes Next',
        paragraphs: [
          'Now I am leaning into that overlap: robot learning, cooperative manipulation, and embedded systems where software meets real-world constraints. I still enjoy building fun side projects along the way — because curiosity is usually the best compass.',
        ],
      },
    ],
  },
  {
    slug: 'lessons-from-shipping-fedauthentichain-and-medmarket',
    title: 'Shipping Research & Software Together: Notes from MedMarket',
    subtitle:
      'Placeholder story draft — what building a federated learning marketplace taught me about trade-offs and honest scoping.',
    date: '2026-10-02',
    readTime: '5 min read',
    category: 'Research & Engineering',
    tags: ['Federated Learning', 'Healthcare AI', 'Final Year Project'],
    isDraftPlaceholder: true,
    excerpt:
      'Turning a research idea into both a working multi-layer prototype and a published article meant learning when to simplify, measure honestly, and keep moving.',
    sections: [
      {
        heading: 'Too Many Moving Parts at Once',
        paragraphs: [
          'MedMarket started with an ambitious stack: PyTorch and Flower for federated training, Opacus for differential privacy, FastAPI and PostgreSQL for orchestration, Solidity smart contracts for provenance, IPFS for storage, and React for the interface.',
          'The biggest early lesson was that complexity compounds fast. Before optimizing accuracy, I had to make sure every boundary was explicit, reproducible, and easy to debug when something broke late at night.',
        ],
      },
      {
        heading: 'Speeding Up the Bottleneck',
        paragraphs: [
          'One moment that stuck with me was contribution valuation. Monte Carlo permutation estimation gave decent intuition, but at 1.033 seconds per round for 10 clients, iterating across seeds felt painful. Switching to leave-one-out valuation brought it down to 0.028 seconds per round — roughly a 36.3× speedup.',
          'Just as important was being transparent about scope: our principal experiments used manifest-label surrogate features rather than claiming clinical hospital validation.',
        ],
        callout:
          'Draft note: Add a short behind-the-scenes story about preparing the CMC submission, juggling FYP deadlines, or celebrating the acceptance email.',
      },
      {
        heading: 'Honest Engineering Beats Hype',
        paragraphs: [
          'Whether I am writing a research paper, interning on a Laravel CRM/HRMS, or building a weekend prototype, the pattern stays the same: measure what actually changed, document what is simulated versus verified, and leave clean foundations for the next iteration.',
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
