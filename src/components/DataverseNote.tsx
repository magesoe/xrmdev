import { ArrowLeft, Bot, Database, GitPullRequest, Network, Terminal, FileCheck2 } from 'lucide-react';
import { pages } from '../pages';
import './dataverse.css';

const learn = 'https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp';

const direct = [
  { icon: Bot, name: 'Agent', action: 'Interprets instructions' },
  { icon: Network, name: 'Dataverse MCP', action: 'Runs a tool call' },
  { icon: Database, name: 'Dataverse', action: 'Schema changes' },
];
const planned = [
  { icon: Bot, name: 'Agent', action: 'Proposes a plan' },
  { icon: Terminal, name: 'Our CLI', action: 'Validates the plan' },
  { icon: GitPullRequest, name: 'Reviewers', action: 'Approve a revision' },
  { icon: FileCheck2, name: 'Our CLI', action: 'Applies it to Dataverse' },
];

function Flow({ review = false }) {
  return (
    <figure className="change-flow">
      <figcaption className="label">{review ? '02   /   Reviewed plan' : '01   /   Direct write'}</figcaption>
      <ol>
        {(review ? planned : direct).map(({ icon: Icon, name, action }) => (
          <li key={action}>
            <span><Icon aria-hidden="true" /></span>
            <strong>{name}</strong>
            <small>{action}</small>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function DataverseNote() {
  return (
    <article className="dataverse-note">
      <div className="note-cover feature">
        <picture>
          <source media="(max-width: 760px)" srcSet="/cover-960.webp" />
          <img src="/cover-1600.webp" alt="" />
        </picture>
        <a className="label" href={pages.notes.path}>Field notes</a>
        <h1>Dataverse MCP<br /><em>and the missing layer</em></h1>
        <p>By Magnus Gether Sørensen</p>
      </div>
      <div className="note-copy">
        <p>Say I’ve spent an hour with a coding agent working out how we’re going to model inspections in Dataverse. We’ve agreed on the tables, the relationships, even the order of the columns in the view.</p>
        <p>I’d quite like to be able to go home at this point.</p>
        <p>Tomorrow I’ll show it to the person who actually does the inspections. And if she’s happy with it, I want to apply what we agreed on. Why on earth would I ask the agent to work out how to build it all over again?</p>

        <h2>What Microsoft <em>gave us</em></h2>
        <p>Microsoft took the most straightforward route with the <a href={learn}>Dataverse MCP server</a>. Connect your agent and it gets a set of tools it can call. It can query data, create records and, if you have the permissions, create a table or change an existing one.</p>
        <Flow />
        <p>For “show me last month’s overdue inspections”, I can see the appeal. For building the application, I think they’ve left the most interesting bit up to me.</p>
        <p>Take the person doing the inspection. At one company that’s always an employee. At another it could be any one of a dozen subcontractors, and we need to know which company they represented on the day. Good luck coming up with a sensible default for that lookup.</p>
        <p>And then there’s all the stuff we’ve already settled. How we choose schema names for tables and columns. Which fields go in the first section of the main form. What the inspector sees in the open inspections view, and in what order.</p>
        <p>I can write all of that down for the agent. I do. But where in that create table call do I get to say, “Reject this if it doesn’t follow our naming convention”?</p>
        <p>By the time it gets to table number twelve, my lovely instructions are somewhere near the beginning of a very long conversation. I can hardly blame the agent for missing one. I’m the one who gave it permission to make the change anyway.</p>

        <h2>Where I put <em>the rules</em></h2>
        <p>I’ve put a command-line tool, a CLI, between the agent and the Dataverse Web API. The agent can write a plan. It doesn’t get a second route into the environment to make the changes itself.</p>
        <p>There’s a schema for that plan. It tells the agent how to describe a table, a relationship, a form or a view. The CLI checks the shape of the plan first. Then I can run our own checks against the contents.</p>
        <p>Take the date an inspection is due. Dataverse will quite happily let me choose “Date only” for the format and “User local” for the behaviour. So I pick Monday, and my colleague in another time zone opens the very same inspection and sees Sunday.</p>
        <p>It’s such a lovely combination that <a href="https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field">Microsoft advises against using it</a>. I’d rather just take it off the menu.</p>
        <p>In my CLI the agent gets three choices: a date and time that’s the same wherever you are, a local date and time that adjusts to the user’s time zone, or a date. The CLI takes care of the underlying Dataverse settings. There’s no way to ask for a date and then sneak a time zone conversion in with it.</p>
        <p>I can do the same with cascading behaviour. If we’ve agreed that reassigning a site should never reassign its inspections, why would I give the agent the option to cascade that change?</p>
        <p>Or take a lookup. Whether we need one in the first place is a perfectly good question for the design review. Once we’ve decided we do, should the form suggest records I’ve used recently? I can have the CLI inspect the lookup definition, right down to its description, and apply our rule. For instance, if the lookup is filtered by site, we can turn off recent suggestions.</p>
        <p>And I can check the name of every form, tab and section before the plan gets anywhere near Dataverse. I only have to write each of those rules once.</p>
        <Flow review />
        <p>Now I can put the plan in a pull request. The person responsible for the data model can review the relationships. The inspector can look at the proposed view and tell me that the first column ought to be the address because that’s how she finds the next job.</p>
        <p>That’s a much better use of her time than asking her to check whether we’ve used the right prefix on every column.</p>
        <p>Execution is the bit I want to make deterministic. Once the plan is approved, I want the CLI to take that exact revision and execute it against the intended environment. If the underlying table has changed since we made the plan, stop and show me the difference. I don’t want the agent quietly coming up with an alternative that nobody’s seen.</p>

        <h2>What am I <em>paying for?</em></h2>
        <p>I could expose the same checks through an MCP server of my own. My objection is to giving the agent Microsoft’s general-purpose tools for this job and leaving our rules in the prompt.</p>
        <p>There’s a bit of administration I’d happily do without, too. Microsoft has you <a href={`${learn}-disable`}>enable MCP client records</a> in the environment. That controls which clients can connect. It’s separate from <a href={`${learn}-other-clients`}>signing in with Microsoft Entra</a>.</p>
        <p>I’d much rather have the CLI talk directly to the Dataverse <a href="https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/authenticate-web-api">Web API</a>. When I’m working on my laptop, I just sign in through the browser. For the pipeline I’d use <a href="https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation">workload identity federation</a> so I don’t have to remember when the client secret expires.</p>
        <p>Whether MCP calls cost you <a href={`${learn}-faq`}>Copilot Credits</a> depends on your licence and how you connect. And obviously somebody has to build and maintain the CLI.</p>
        <p>But even if Microsoft gave me every one of those calls for free, I’d still put the CLI in between. How many tokens do I want to spend getting a model to decide, for the twelfth time, what we call a relationship?</p>
        <p>I’m quite happy to pay for the hour we spent figuring out who an inspector can be.</p>

        <h2>Where I’d like Microsoft <em>to go next</em></h2>
        <p>I’m glad Microsoft built the Dataverse MCP server. Giving me a set of tools for operations I’d otherwise have to wire up against the Web API myself was a perfectly sensible first step. I just don’t think we’ve come much further on the bit I care about.</p>
        <p>I’d love to be able to give Microsoft’s tools our rules for a project and have them come back with a plan that’s already passed our checks. I could take that plan home tonight, sit down with the inspector tomorrow morning and go through it with her.</p>
        <p>And if the only thing she wants changed is the order of the columns, I’d quite like that to be the only difference between the two plans.</p>
        <a className="outline" href={pages.notes.path}><ArrowLeft size={17} /> Back to field notes</a>
      </div>
    </article>
  );
}
