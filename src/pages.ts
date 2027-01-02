import { chapters } from './essay';

const intro = chapters[0];

export const pages = {
  home: {
    path: '/',
    title: 'Software factories for the Power Platform',
    description: 'Build a software factory for Dataverse and Dynamics 365. Technical sessions, workshops and field notes on working with coding agents by Magnus Gether Sørensen.',
    image: 'home',
    type: 'website',
  },
  notes: {
    path: '/field-notes',
    title: 'Field notes',
    description: 'Magnus Gether Sørensen writes about working with coding agents, the experiments that changed his mind and the advice he’s taken back.',
    image: 'field-notes',
    type: 'website',
  },
  query: {
    path: '/field-notes/dataverse-query',
    title: 'That shouldn’t compile',
    description: 'You’ve taken a column out of a Dataverse query. I’ve got a method that still reads it. Why do I have to spot that in a code review?',
    image: 'dataverse-query',
    type: 'article',
  },
  appStore: {
    path: '/field-notes/dataverse-is-my-app-store',
    title: 'Dataverse is my app store',
    description: 'I built a mobile inspection app with a coding agent and two Dataverse web resources. Could I get an update onto a phone that was offline when I deployed it?',
    image: 'dataverse-is-my-app-store',
    type: 'article',
  },
  dataverse: {
    path: '/field-notes/dataverse-mcp-and-the-missing-layer',
    title: 'Dataverse MCP and the missing layer',
    description: 'Why I put a CLI between my coding agent and Dataverse, and how I can review a change today and apply exactly that plan tomorrow.',
    image: 'dataverse-mcp',
    type: 'article',
  },
  essay: {
    path: '/field-notes/the-signal-in-the-noise',
    title: `${intro.title} ${intro.em}`,
    description: `${intro.label} by Magnus Gether Sørensen. ${intro.paragraphs[0].replace('\n', ' ')}`,
    image: 'the-signal-in-the-noise',
    type: 'article',
  },
};

export const feedPath = `${pages.notes.path}/rss.xml`;

export function pageFor(pathname: string) {
  const path = pathname.replace(/\/$/, '');
  return Object.values(pages).find(page => page.path === path) ?? pages.home;
}
