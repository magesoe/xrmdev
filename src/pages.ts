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
  essay: {
    path: '/field-notes/the-signal-in-the-noise',
    title: `${intro.title} ${intro.em}`,
    description: `${intro.label} by Magnus Gether Sørensen. ${intro.paragraphs[0].replace('\n', ' ')}`,
    image: 'the-signal-in-the-noise',
    type: 'article',
  },
};

export function pageFor(pathname: string) {
  const path = pathname.replace(/\/$/, '');
  return Object.values(pages).find(page => page.path === path) ?? pages.home;
}
