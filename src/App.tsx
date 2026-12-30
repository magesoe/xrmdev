import { useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Rss,
  Menu,
  Check,
  Clock,
  X,
} from 'lucide-react';
import { Wave } from './components/Atmosphere';
import { Current } from './components/Current';
import { PluginSyncNote } from './components/PluginSyncNote';
import { AppStoreNote } from './components/AppStoreNote';
import { DataverseNote } from './components/DataverseNote';
import { chapters } from './essay';
import { feedPath, pageFor, pages } from './pages';

const notesPath = pages.notes.path;
const essayPath = pages.essay.path;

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
      'Live Dataverse examples from a project I can share.',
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
    <a href="/#home" className="brand">
      <img src="/favicon.svg" alt="" />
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
        <a href="/#factory">The factory</a>
        <a href="/#sessions">Sessions</a>
        <a href={notesPath} aria-current={inNotes ? 'page' : undefined}>
            Field notes
          </a>
        <a href="/#about">About me</a>
      </nav>
      <a className="outline" href="/#about">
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

function Factory() {
  return (
    <>
      <section className="split block" id="factory">
        <div>
          <div className="label">The factory</div>
          <h2>
            Take away the agents. <em>I’d keep the factory.</em>
          </h2>
        </div>
        <div>
          <p>
            I’ve spent years building tools to make developing for the Power
            Platform feel like ordinary .NET development. I did it because
            that’s how I like to work.
          </p>
          <p>As it turns out, coding agents rather like it too.</p>
          <p>
            My factory is everything I’ve built around the job of making
            software. Some tools do work we used to do by hand, like creating
            tables, forms and views. Others let us run the whole application
            locally and check every change before it reaches a customer.
          </p>
          <p>
            If an agent struggles with a task, I’m usually more interested in
            what I can improve in the factory than in finding a cleverer agent.
          </p>
        </div>
      </section>
      <div className="factory-practice split block">
        <section>
          <div className="label">Quality & access</div>
          <h2>Instructions are <em>suggestions.</em></h2>
          <p>
            I could delete every instruction I’ve written for my agents tomorrow.
            I’d rather not. Paying an agent to rediscover how the project works
            every morning gets expensive.
          </p>
          <p>
            But if a piece of code breaks an architectural rule, I want the
            build to fail. We’ve written our own checks for Dataverse so the
            same rules apply to me, my colleagues and the cheapest model I can
            find.
          </p>
          <p>
            And if an agent shouldn’t have access to a customer’s environment,
            I don’t ask it to stay out. I don’t give it access.
          </p>
        </section>
        <section>
          <div className="label">Local development</div>
          <h2>Dataverse on <em>my laptop.</em></h2>
          <p>
            I can open a model-driven app in my browser, save a record and
            check what happens all the way through to an Azure integration.
            So can my agent.
          </p>
          <p>
            We built a local renderer for the app and a working simulation of
            Dataverse behind it. That lets us test the whole flow without
            connecting to a Dataverse environment.
          </p>
          <p>
            Everyone on the team can run their own copy. We still have to talk
            to each other when we change the same thing. We don’t have to take
            turns testing it.
          </p>
        </section>
      </div>
      <section className="feature block factory-design">
        <img src="/3.webp" loading="lazy" alt="" />
        <div className="label">The working day</div>
        <h2>More time to <em>change my mind.</em></h2>
        <p>
          I used to put a fairly strict limit on how long I’d spend thinking
          about a data model. We did, after all, have to build the thing as well.
        </p>
        <p>
          Now I can try an idea and often have something to look at in minutes.
          I usually have four or five small changes in progress. That seems to
          be about the size of my own context window.
        </p>
        <p>
          Every check can pass and we can still have built entirely the wrong
          thing. That’s why I like to show a change to the people who’ll use it
          while it’s still cheap to change my mind.
        </p>
      </section>
      <section className="split block factory-outlook">
        <div>
          <div className="label">Where I stand</div>
          <h2>A solved <em>problem.</em></h2>
        </div>
        <div>
          <p>
            Can a team use coding agents to build Power Platform software
            they’ll still be happy to maintain six months from now? As far as
            I’m concerned, we’ve solved that one.
          </p>
          <p>
            I still spend a good part of my week improving the factory. If
            you’d like to work it out for yourself, you can follow the tools
            we build at Context&.
          </p>
          <a href="https://github.com/context-and-oss">
            Explore our open-source tools <ArrowUpRight size={17} />
          </a>
          <p>
            If you’d like a head start, tell me what slows your team down. I’ll tell you
            what I’d change first and why.
          </p>
        </div>
      </section>
    </>
  );
}

function Home() {
  return (
    <main id="home">
      <Current />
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
            I’m Magnus Gether Sørensen. I help teams use coding agents to build
            software for Dataverse and Dynamics 365. My favourite part? We can
            afford to spend more time designing it.
          </p>
          <div className="actions">
            <a className="primary" href="/#sessions">
              Explore sessions <ArrowRight size={18} />
            </a>
            <a href={notesPath}>
              <BookOpen size={18} />
              Read field notes
            </a>
          </div>
        </div>
        <div className="bottom">
          <a className="scroll" href="/#factory">
            <span>
              <ArrowDown size={19} />
            </span>{' '}
            Scroll to explore
          </a>
        </div>
      </section>
      <Factory />
      <section id="sessions" className="block">
        <div className="label">Sessions & workshops</div>
        <h2>
          How much time <em>have you got?</em>
        </h2>
        <Wave />
        <div className="offers">
          {sessions.map(({ title, time, price, unit, text, outcomes, art }) => (
            <article key={title} className="offer">
              <img src={`/${art}.webp`} alt="" loading="lazy" />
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
        <img src="/4.webp" loading="lazy" alt="" />
        <h2>Field <em>notes</em></h2>
        <p>
          The front page is what I think today. When an experiment changes
          how I work, or I have to take back a piece of advice I’ve been giving
          people for years, I write about it here.
        </p>
        <a href={notesPath} className="outline">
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
          <a className="scroll" href="/#home">Back to top <span><ArrowUp size={19} /></span></a>
        </div>
      </footer>
    </main>
  );
}

function FieldNotes() {
  const { title, em, label, paragraphs } = chapters[0];
  return (
    <main id="field-notes">
      <Header inNotes />
      <div className="notes-heading">
        <h1>Field <em>notes</em></h1>
        <p>By Magnus Gether Sørensen</p>
        <a href={feedPath} type="application/rss+xml"><Rss size={16} aria-hidden="true" /> RSS feed</a>
      </div>
      <article className="feature block">
        <img src="/3.webp" alt="" />
        <div className="label">Dataverse / Plugins</div>
        <h2>Register plugins<br />and custom APIs<br /><em>in code</em></h2>
        <p>{pages.pluginSync.description}</p>
        <a href={pages.pluginSync.path} className="outline" aria-label={`Read the note: ${pages.pluginSync.title}`}>
          Read the note <ArrowRight size={17} />
        </a>
      </article>
      <article className="feature block">
        <img src="/6.webp" alt="" />
        <div className="label">Power Apps / Mobile</div>
        <h2>Dataverse is<br /><em>my app store</em></h2>
        <p>{pages.appStore.description}</p>
        <a href={pages.appStore.path} className="outline" aria-label={`Read the note: ${pages.appStore.title}`}>
          Read the note <ArrowRight size={17} />
        </a>
      </article>
      <article className="feature block">
        <img src="/5.webp" alt="" />
        <div className="label">Coding agents / Dataverse</div>
        <h2>Dataverse MCP<br /><em>and the missing layer</em></h2>
        <p>{pages.dataverse.description}</p>
        <a href={pages.dataverse.path} className="outline" aria-label={`Read the note: ${pages.dataverse.title}`}>
          Read the note <ArrowRight size={17} />
        </a>
      </article>
      <article className="feature block">
        <img src="/4.webp" alt="" />
        <div className="label">{label}</div>
        <h2>
          {title}
          <br />
          <em>{em}</em>
        </h2>
        <p>{paragraphs[0]}</p>
        <a
          href={essayPath}
          className="outline"
          aria-label={`Read the essay: ${title} ${em}`}
        >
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
            href={i === 0 ? essayPath : '#' + c.id}
          >
            0{i} &nbsp; {c.title} {c.em}
          </a>
        ))}
        <a href={notesPath}>Back to field notes</a>
      </dialog>
      <Current essay />
      {chapters.map(({ id, title, em, label, paragraphs }, i) => {
        const Title = i === 0 ? 'h1' : 'h2';
        return (
          <section key={id} id={id}>
            {i === 0 ? <Wave /> : <img className="essay-art" src={`/${i}.webp`} alt="" />}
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
          <a className="outline" href={notesPath}>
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
                href={i === 0 ? essayPath : '#' + c.id}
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

export default function App() {
  const page = pageFor(location.pathname);
  useLayoutEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }
  }, [page]);
  if (page === pages.pluginSync) return <main><Header inNotes /><PluginSyncNote /></main>;
  if (page === pages.appStore) return <main><Header inNotes /><AppStoreNote /></main>;
  if (page === pages.dataverse) return <main><Header inNotes /><DataverseNote /></main>;
  if (page === pages.essay) return <Essay />;
  if (page === pages.notes) return <FieldNotes />;
  return <Home />;
}
