import { ArrowLeft } from 'lucide-react';
import job from '../../demos/src/Dataverse/ConsoleJobs/Jobs/TeamDirectoryJob.cs?raw';
import { pages } from '../pages';
import { NoteCode } from './NoteCode';
import './dataverse.css';

function Example({ name }: { name: string }) {
  const excerpt = job.replace(/\r/g, '').split(`// example: ${name}\n`)[1]?.split('        // end', 2);
  if (!excerpt || excerpt.length < 2) throw new Error(`Missing TeamDirectoryJob example: ${name}`);
  return <NoteCode language="csharp">{excerpt[0].replace(/^ {8}/gm, '').trimEnd()}</NoteCode>;
}

export function QueryNote() {
  return (
    <article className="dataverse-note query-note">
      <div className="note-cover feature">
        <img src="/2.webp" alt="" />
        <a className="label" href={pages.notes.path}>Field notes</a>
        <h1>That shouldn’t<br /><em>compile</em></h1>
        <p>By Magnus Gether Sørensen</p>
      </div>
      <div className="note-copy">
        <p>You’ve taken a column out of a Dataverse query. I’ve got a method that still reads it.</p>
        <p>We’ve got a bug. We’ve also got a green build.</p>
        <p>Say the column is <code>TeamType</code>. Your query used to give me the name and type of each team. Now it only gives me the name.</p>
        <p>As far as C# is concerned, you’re still passing me a <code>Team</code>. And a <code>Team</code> has a perfectly good property called <code>TeamType</code>.</p>
        <p>So when you ask me to review your pull request, I have a little job to do. I need to find out where we use the teams that come out of <em>your</em> query. Find All References will very kindly show me every use of <code>TeamType</code> in the entire solution.</p>
        <p>Mind you, I’m sitting here complaining that Find All References gives me too much to read. I’ve made a fairly generous assumption about your code.</p>
        <p>I’ve assumed there’s a property I can right-click on.</p>

        <h2>Try that with <em>FetchXML</em></h2>
        <p>I’ve never liked writing FetchXML. I can see how it ends up in the code, though. You hardly ever have to write it.</p>
        <p>Suppose I want the names of all the owner teams and Microsoft Entra security group teams. You tell me there’s already a view in the app that shows exactly those teams.</p>
        <p>Well, why on earth would I sit down and work out how to write that query? I can get the FetchXML straight from the view. And if the view is only <em>nearly</em> right, there’s some very good tooling for changing it.</p>
        <p>By the time I open Visual Studio, all I have left to do is paste it into a <code>FetchExpression</code>.</p>
        <Example name="fetch" />
        <p>Now put the cursor on <code>"name"</code> on the last line. What am I going to ask Visual Studio to find all references to?</p>
        <p>I can do a text search, of course. For the word “name”.</p>
        <p>And I’ve got a bigger problem than the one I started with. Say we’ve added a custom column to the team table and used it in half a dozen bits of FetchXML. A year later we decide we can do without it and delete it from the <em>table</em>.</p>
        <p>I can regenerate all my early-bound classes and build the entire solution. Every one of those strings is still a perfectly good C# string. Unless I’ve found and fixed them all by hand, I’ll get an error when Dataverse runs the first query that still asks for the column.</p>
        <p>Take a column out of just the <em>query</em> and I might not even get that error. Change the example above to retrieve <code>description</code> instead of <code>name</code>. The query runs. The last line quietly gives me a null for the name.</p>
        <p>I’m rather fond of build errors. I’d like to have had one on both occasions.</p>

        <h2>Early binding gets me <em>one of them</em></h2>
        <p>Here’s the same query as a <code>QueryExpression</code>. The SDK still wants the column names as strings, but I can get XrmContext to supply them for me.</p>
        <Example name="expression" />
        <p>I type <code>t.</code>, pick <code>TeamType</code> in IntelliSense and <code>GetColumnName</code> gives me <code>teamtype</code>.</p>
        <p>If I’d used that little trick with our custom column, the moment I regenerated the classes after deleting it, the property would be gone. The next build would give me a list of places to fix, right down to the line numbers.</p>
        <p>Which brings me back to your pull request. You haven’t changed the table at all.</p>
        <p>Now go down to the last line, delete <code>.Name</code> and type the full stop again.</p>
        <p>There’s <code>TeamType</code>.</p>
        <p>I can see it in the query, too. It’s just that I’ve used it in the filter. Dataverse needs to know the type of each team to decide whether to send it to me. I haven’t asked it to send me the type.</p>
        <p>We’ve told the compiler exactly what a team looks like. We haven’t told it what comes out of the query.</p>

        <h2>It depends what you <em>select</em></h2>
        <p>If you sent me a pull request with a LINQ query in it, I’d start the review at the <code>Select</code>.</p>
        <p>There’s quite a difference between <code>new {'{ t.Name }'}</code> and <code>new Team {'{ Name = t.Name }'}</code>. Particularly if you’re the one writing the next method.</p>
        <p>In the first case you’ve got one property to choose from. In the second you’ve got every property on <code>Team</code>. We’ve only populated one of them.</p>
        <p>LINQ will quite happily let me return the entire entity as well. So “we use LINQ” tells me very little about whether we’ve solved the problem in your pull request.</p>
        <p>My preference is to project into an anonymous type if I’m using the result locally. If I’m passing it on to another method, I’ll generally write a record for it. And if all I need is the name, I’ll take the string.</p>
        <Example name="linq" />
        <p>There’s a lot to like about that query. Now suppose I change the signature of the method slightly. Instead of always looking for owner teams and security group teams, I let you pass in the team types you’re interested in.</p>
        <p>With <code>QueryExpression</code> I already had an <code>In</code> condition. I’d just pass it your list. In LINQ I’d replace the two comparisons with <code>types.Contains(t.TeamType)</code>.</p>
        <p>That compiles. The Dataverse LINQ provider throws a <code>NotSupportedException</code>.</p>
        <p>It’s one of those quirks you get to know if you write enough LINQ against Dataverse. I run into the same limitation when I want to use <code>Any</code> or <code>All</code> over the members of a team in my <code>Where</code> clause. The SDK has join operators for both.</p>
        <p>What bothers me is that you’ve only asked me to change the filter. Why should I have to rewrite the bit that gives you a strongly typed result?</p>

        <h2>Have a look at <em>the last line</em></h2>
        <p>Here’s how I’d write it with <a href="https://github.com/context-and-oss/DataverseQuery">DataverseQuery</a>.</p>
        <Example name="project" />
        <p>If you’ve used a fluent builder for <code>QueryExpression</code> before, I doubt you’re terribly impressed that I can write <code>t =&gt; t.Name</code>. We could do that with <code>GetColumnName</code>.</p>
        <p>It’s <code>row.Name</code> at the bottom I’m rather pleased with.</p>
        <p>Put the cursor over <code>row</code> and Visual Studio will tell you it’s a <code>TeamName</code>. Ask it to take you to the definition and you’ll end up in a file I haven’t written.</p>
        <p>I chose the name in <code>Build&lt;TeamName&gt;()</code>. A C# source generator worked out the properties from my <code>Select</code> and wrote the record for me.</p>
        <p>I can pass that record to another method in the same <code>partial</code> class, just as I could with the record I’d write for my LINQ query. The difference is that when I change the <code>Select</code>, I don’t have a record to go back and edit.</p>
        <p>Give me a <code>Team</code> in that method and I have to go and read your query to see which properties I can use. Give me a <code>TeamName</code> and I can type a full stop.</p>

        <h2>Three columns <em>called Name</em></h2>
        <p>Mind you, I’m quite capable of mapping a string myself. Where I’d like some help is a few joins further in.</p>
        <p>Let’s have the team’s name, the name of its business unit and, for each member, the name of <em>their</em> business unit. If you’re already thinking about what to call the two aliases for <code>businessunit</code>, you’ve probably written the other half of this query a few times as well.</p>
        <Example name="directory" />
        <p>That’s both halves.</p>
        <p>Normally this is where I start digging <code>AliasedValue</code> out of the attributes collection. Then I need to work out whether I’ve seen this team before and, if I have, find it and add the member to it.</p>
        <p>That’s what <code>map</code> does. Dataverse sends me ten rows for a team with ten members. I get one <code>DirectoryRow</code> with a collection of ten members. Each member has its own business unit. A team with no members gets an empty collection.</p>
        <p>That last bit matters. Suppose I put a <code>Where</code> inside the expansion to leave out disabled users. How many teams have I removed?</p>
        <p>None. I’ve filtered the contents of a collection.</p>
        <details className="lens-source">
          <summary>Turn the query round and filter the teams instead</summary>
          <p>Here I get every enabled user. Under each user I get only their security group teams. The users who don’t belong to any are still in the result.</p>
          <Example name="users" />
        </details>

        <h2>I didn’t ask for <em>the members</em></h2>
        <p>Suppose you ask me for the names of teams with at least one enabled member. How much of that directory query do I need to keep?</p>
        <p>I can get rid of both business units, obviously. I can also get rid of the one expansion you might have expected me to keep.</p>
        <Example name="names" />
        <p>There’s no <code>Expand</code>. I need Dataverse to look at the members. I don’t need it to send me any of them.</p>
        <p>That’s the <code>Any</code> I wanted in my LINQ query. To do it by hand with <code>QueryExpression</code> I’d have to join the team to the membership table and join that to the user. Here I can pick the relationship off <code>Team</code> and go straight to <code>IsDisabled</code> on the user.</p>
        <p>Now you change your mind. You’d like teams where <em>all</em> the members are enabled.</p>
        <p>I’m going to ask you a question before I change <code>WhereAny</code> to <code>WhereAll</code>. Do you want the empty teams?</p>
        <p>There isn’t a single disabled user in an empty team. So, just as with LINQ’s <code>All</code>, you’ll get every one of them. If you want at least one member and you want them all enabled, I’d write both requirements down.</p>
        <Example name="all" />
        <p>Remember how I had to give up my LINQ projection just to change the filter? I’ve now changed the filter twice and I haven’t touched the <code>Select</code>. Looking at <code>label.Name</code>, you’d have no idea I’d joined anything at all.</p>

        <h2>What about <em>the next query?</em></h2>
        <p>I can put “Use DataverseQuery” in the instructions for my coding agent. That still leaves the question of who’s going to remind me when I paste in a bit of FetchXML from a view.</p>
        <p><a href="https://github.com/context-and-oss/DataverseAnalyzer">DataverseAnalyzer</a> has three rules to steer us both towards DataverseQuery. We’ve set all three to warnings.</p>
        <p>If the agent writes a LINQ query against <code>xrm.TeamSet</code>, it gets CT0015. If I write <code>new QueryExpression</code>, I get CT0016. And the moment I wrap my pasted XML in <code>new FetchExpression</code>, there’s CT0017.</p>
        <details className="lens-source">
          <summary>Read the full C# source</summary>
          <NoteCode language="csharp">{job}</NoteCode>
        </details>

        <h2>Back to <em>your pull request</em></h2>
        <p>Take <code>TeamType</code> out of the <code>Select</code> in the directory query. Leave it in the <code>Where</code>.</p>
        <p>As far as XrmContext is concerned, nothing’s changed. <code>Team</code> still has a <code>TeamType</code> property. That’s why the filter still compiles.</p>
        <p>As far as DataverseQuery is concerned, you’ve just removed a property from <code>DirectoryRow</code>.</p>
        <p>Further down the file, my <code>CheckUsers</code> method reads <code>t.TeamType</code> to pick out the security group teams. You haven’t changed a line of that method, so it doesn’t show up in the diff.</p>
        <p>But you do get a build error on that very line.</p>
        <p>That shouldn’t compile. And now it doesn’t.</p>
        <a className="outline" href={pages.notes.path}><ArrowLeft size={17} /> Back to field notes</a>
      </div>
    </article>
  );
}
