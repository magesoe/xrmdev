import { useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Menu,
  Check,
  Clock,
  X,
} from 'lucide-react';
import { Wave } from './components/Atmosphere';
import { chapters } from './essay';

const sessions = [
  {
    title: 'Brain Drain',
    time: '1 hour',
    price: '1,500',
    art: 6,
    text: 'You’ve got me for an hour. Whether you want feedback on your development setup or your software factory, I’m here to help.',
    outcomes: [
      'Ask about your factory, your tools or anything else you like.',
      'I’ll tell you what I’d try and why.',
      'Plenty of time to pick holes in my answer.',
    ],
  },
  {
    title: 'Team session',
    time: '3 hours',
    price: '3,500',
    art: 2,
    text: 'I’ll show you how I work with coding agents. I’m particularly interested in the bit where somebody says, “That wouldn’t work here.”',
    outcomes: [
      'Live Dataverse examples. We look at my code, not yours.',
      'We compare how we build, test and review changes.',
      'Bring your questions. We’ll talk through what gets in your way.',
    ],
  },
  {
    title: 'Deep workshop',
    time: '6 hours',
    price: '7,000',
    unit: 'per workshop',
    art: 4,
    text: 'We start as we would in the team session. Then we close my project, open yours and see how much of my advice holds up.',
    outcomes: [
      'A review of your code and development setup.',
      'What I’d fix first and how I’d build out your software factory.',
      'Book as many as you need. Leave weeks or months between workshops to try the changes.',
    ],
  },
];

function Brand() {
  return (
    <a href="#home" className="brand">
      <img src="./favicon.svg" alt="" />
      xrm.dev
    </a>
  );
}

function Header({ inNotes = false }) {
  const [menu, setMenu] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setMenu(false);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) setMenu(false);
      }}
    >
      <Brand />
      <nav className={menu ? 'open' : ''} aria-label="Main">
        <a href="#factory">The factory</a>
        <a href="#sessions">Sessions</a>
        <a href="#field-notes" aria-current={inNotes ? 'page' : undefined}>
            Field notes
          </a>
        <a href="#about">About me</a>
      </nav>
      <a className="outline" href="#about">
        Get in touch <ArrowUpRight size={17} />
      </a>
      <button
        className="menu"
        aria-expanded={menu}
        aria-label="Toggle navigation"
        onClick={() => setMenu(!menu)}
      >
        {menu ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Home() {
  return (
    <main id="home">
      <section className="hero">
        <Wave />
        <Header />
        <div className="intro">
          <div className="label">Agentic engineering</div>
          <h1>
            Software factories
            <br />
            <em>for the Power Platform</em>
          </h1>
          <p>
            I help teams build software for Dataverse and Dynamics 365 with
            coding agents. The sort of software they’ll still be happy to
            maintain six months from now.
          </p>
          <div className="actions">
            <a className="primary" href="#sessions">
              Explore sessions <ArrowRight size={18} />
            </a>
            <a href="#field-notes">
              <BookOpen size={18} />
              Read field notes
            </a>
          </div>
        </div>
        <div className="bottom">
          <a className="scroll" href="#factory">
            <span>
              <ArrowDown size={19} />
            </span>{' '}
            Scroll to explore
          </a>
        </div>
      </section>
      <section className="split block" id="factory">
        <div>
          <div className="label">The factory</div>
          <h2>
            “It’s only
            <br />
            <em>one field.”</em>
          </h2>
        </div>
        <div>
          <p>
            It is. And I’m quite happy to let a coding agent add it to the
            account form in Dynamics 365. I’m a little more interested in what
            happens next.
          </p>
          <p>
            Who regenerates the types from Dataverse? Who checks the plug-in
            that runs when you save the account? And how do we know the field
            made it into the solution we’re about to ship?
          </p>
          <p>
            If I can give you a perfectly good answer to all three questions, it
            seems a bit silly to have you ask them every time.
          </p>
          <p>
            So we give the agent a command to regenerate the types. We run the
            tests and check the solution on every change. You get to review what
            changed and decide whether it makes sense.
          </p>
          <p>That’s what I mean by a software factory.</p>
        </div>
      </section>
      <section id="sessions" className="block">
        <div className="label">Sessions & workshops</div>
        <h2>
          How much time <em>have you got?</em>
        </h2>
        <Wave />
        <div className="offers">
          {sessions.map(({ title, time, price, unit, text, outcomes, art }) => (
            <article key={title} className="offer">
              <img src={`./${art}.webp`} alt="" loading="lazy" />
              <span className="duration">
                <Clock size={16} />
                {time}
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
              <h4>What you get</h4>
              <ul>
                {outcomes.map((item) => (
                  <li key={item}>
                    <Check size={17} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="price">
                <strong>€{price}</strong> {unit}
              </div>
              <a
                className="outline"
                aria-label={`Enquire about ${title}`}
                href={`mailto:mgs@contextand.com?subject=${encodeURIComponent('Agentic engineering: ' + title)}`}
              >
                Get in touch <ArrowUpRight size={17} />
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="feature block">
        <img src="./4.webp" loading="lazy" alt="" />
        <h2>Field <em>notes</em></h2>
        <p>
          This is where I blog about working with coding agents on the Power
          Platform. I write down what worked, what went wrong and the bits of
          my own advice I’ve had to take back.
        </p>
        <a href="#field-notes" className="outline">
          Read field notes <ArrowRight size={17} />
        </a>
      </section>
      <footer className="block split" id="about">
        <div>
          <div className="label">About me</div>
          <h2>
            Magnus
            <br />
            <em>Gether Sørensen</em>
          </h2>
          <p>Principal Specialist, AI Business Solutions · Context&</p>
        </div>
        <div>
          <p>
            I spend my days working with coding agents and teaching other people
            how to work with them.
          </p>
          <p>
            If you’re wondering how any of this would work on your project, tell
            me about the last change that was supposed to take ten minutes.
          </p>
          <a className="primary" href="mailto:mgs@contextand.com">
            mgs@contextand.com <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="signoff">
          <Brand />
          <a className="scroll" href="#home">Back to top <span><ArrowUp size={19} /></span></a>
        </div>
      </footer>
    </main>
  );
}

function FieldNotes() {
  const { id, title, em, label, paragraphs } = chapters[0];
  return (
    <main id="field-notes">
      <Header inNotes />
      <div className="notes-heading">
        <h1>Field <em>notes</em></h1>
        <p>By Magnus Gether Sørensen</p>
      </div>
      <article className="feature block">
        <img src="./4.webp" alt="" />
        <div className="label">{label}</div>
        <h2>
          {title}
          <br />
          <em>{em}</em>
        </h2>
        <p>{paragraphs[0]}</p>
        <a href={'#' + id} className="outline">
          Read the essay <ArrowRight size={17} />
        </a>
      </article>
    </main>
  );
}

function Essay() {
  const [current, setCurrent] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const sections = document.querySelectorAll('.essay section');
    function update() {
      let index = 0;
      sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top <= innerHeight / 2) index = i;
      });
      setCurrent(index);
    }
    update();
    window.addEventListener('scroll', update);
    return () => window.removeEventListener('scroll', update);
  }, []);
  const end = current === chapters.length;
  return (
    <main className="essay">
      <Header inNotes />
      <dialog ref={dialog} aria-label="Chapters">
        <button aria-label="Close" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        {chapters.map((c, i) => (
          <a
            key={c.id}
            aria-current={current === i ? 'location' : undefined}
            onClick={() => dialog.current?.close()}
            href={'#' + c.id}
          >
            0{i} &nbsp; {c.title} {c.em}
          </a>
        ))}
        <a href="#field-notes">Back to field notes</a>
      </dialog>
      <div className="backdrop">
        {!current ? (
          <Wave />
        ) : (
          !end && <img key={current} src={`./${current}.webp`} alt="" />
        )}
      </div>
      {chapters.map(({ id, title, em, label, paragraphs }, i) => {
        const Title = i === 0 ? 'h1' : 'h2';
        return (
          <section key={id} id={id}>
            <div>
              <div className="label">{label}</div>
              <Title>
                {title}
                <br />
                <em>{em}</em>
              </Title>
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        );
      })}
      <section id="note-end">
        <div>
          <h2>
            <em>Sorry about the noise.</em>
          </h2>
          <a className="outline" href="#field-notes">
            Back to field notes <ArrowRight size={17} />
          </a>
        </div>
      </section>
      {!end && (
        <div className="bottom">
          <a
            className="scroll"
            href={'#' + (chapters[current + 1]?.id ?? 'note-end')}
          >
            <span>
              <ArrowDown size={19} />
            </span>
            {!current
              ? 'Scroll to read'
              : current === 6
                ? 'Closing note'
                : 'Next chapter'}
          </a>
          <button onClick={() => dialog.current?.showModal()}>
            Chapters <BookOpen size={18} />
          </button>
          <nav aria-label="Reading progress">
            0{current}
            {chapters.map((c, i) => (
              <a
                aria-label={c.title + ' ' + c.em}
                key={c.id}
                href={'#' + c.id}
                aria-current={i === current ? 'location' : undefined}
              />
            ))}
            06
          </nav>
        </div>
      )}
    </main>
  );
}

function currentPage(): keyof typeof titles {
  if (location.hash.startsWith('#note-')) return 'essay';
  return location.hash === '#field-notes' ? 'notes' : 'home';
}

const titles = {
  home: 'Software factories for the Power Platform · xrm.dev',
  notes: 'Field notes · xrm.dev',
  essay: 'The Signal in the Noise · Field notes · xrm.dev',
};

export default function App() {
  const [page, setPage] = useState(currentPage);
  useLayoutEffect(() => {
    const change = () => setPage(currentPage());
    window.addEventListener('hashchange', change);
    document.title = titles[page];
    document
      .getElementById(location.hash.slice(1) || 'home')
      ?.scrollIntoView({ behavior: 'instant' });
    return () => window.removeEventListener('hashchange', change);
  }, [page]);
  if (page === 'essay') return <Essay />;
  if (page === 'notes') return <FieldNotes />;
  return <Home />;
}
