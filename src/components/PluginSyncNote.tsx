import { ArrowLeft } from 'lucide-react';
import accountService from '../../demos/src/Dataverse/Plugins/Logic/AccountService.cs?raw';
import rename from '../../demos/src/Dataverse/Plugins/Registrations/Rename.cs?raw';
import formatLabel from '../../demos/src/Dataverse/Plugins/Registrations/FormatAccountLabel.cs?raw';
import pluginSetup from '../../demos/src/Dataverse/Plugins/Registrations/PluginSetup.cs?raw';
import { pages } from '../pages';
import { NoteCode } from './NoteCode';
import './dataverse.css';

function excerpt(source: string, start: string, end = ';') {
  source = source.replace(/\r\n/g, '\n');
  const first = source.indexOf(start);
  const last = source.indexOf(end, first);
  if (first < 0 || last < 0) throw new Error(`Missing demo excerpt: ${start}`);
  const indent = source.slice(source.lastIndexOf('\n', first) + 1, first);
  return source.slice(first, last + end.length).split(`\n${indent}`).join('\n');
}

export function PluginSyncNote() {
  return (
    <article className="dataverse-note">
      <div className="note-cover feature">
        <img src="/3.webp" alt="" />
        <a className="label" href={pages.notes.path}>Field notes</a>
        <h1>Register plugins<br />and custom APIs<br /><em>in code</em></h1>
        <p>By Magnus Gether Sørensen</p>
      </div>
      <div className="note-copy">
        <p>If you’ve just built a Dataverse plugin and you’re about to open the Plugin Registration Tool, give me five minutes.</p>
        <p>I know. It’s right there in <a href="https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in">Microsoft’s registration guide</a>. You upload the assembly, right-click the plugin and select <strong>Register New Step</strong>. You pick the message, the table and the stage. Then you right-click the step to register an image and choose the columns you want.</p>
        <p>It’s a good way to learn what a step is. I just don’t think you should still be doing it by hand on your fiftieth plugin.</p>
        <p>Say you send me a pull request. Your plugin now reads the account number from the pre-image. Where in the pull request can I see whether you ticked the box for account number?</p>
        <p>And if I run the plugin and get nothing back, was the field empty or did you miss the box?</p>

        <h2>Put the registration <em>in the pull request</em></h2>
        <p>I used to tell people using the Plugin Registration Tool to have a look at <a href="https://github.com/context-and-oss/Daxif">DAXIF Plugin Sync</a>. Write the registration in C# alongside the plugin and let DAXIF register it for you. Now I can review both changes together.</p>
        <p>Quite a few people in the Dataverse community have had a go at this. If you’re choosing between the open source tools, here’s the test I’d use. Take the account number off the pre-image. Leave the line of code that reads it exactly as it was. Does the project still build?</p>

        <h2>What can the compiler <em>actually check?</em></h2>
        <p>Let’s register the same step each time. Run after an update to Account if the update includes Name. Give me the old name and account number. I’ve left out the surrounding classes so you can see exactly where each tool puts those two columns.</p>
        <p><strong>Plugin Registration Tool.</strong> Say I called the image <code>PreImage</code> in the tool. Here’s what you’d see in my pull request.</p>
        <NoteCode language="csharp">{`var before = context.PreEntityImages["PreImage"];
var number = before.GetAttributeValue<string>("accountnumber");`}</NoteCode>
        <p>I could have ticked every box in the window or just the one for Name. Same pull request.</p>
        <p><strong>PPDS: attributes to JSON.</strong> With <a href="https://github.com/joshsmithxrm/power-platform-developer-suite/tree/main/src/PPDS.Plugins">PPDS</a> I can put the step and image on the plugin class.</p>
        <NoteCode language="csharp">{`[PluginStep(
    Message = "Update",
    EntityLogicalName = "account",
    Stage = PluginStage.PostOperation,
    Mode = PluginMode.Synchronous,
    FilteringAttributes = "name")]
[PluginImage(
    ImageType = PluginImageType.PreImage,
    Name = "PreImage",
    Attributes = "name,accountnumber")]`}</NoteCode>
        <p>The CLI extracts the registration from the compiled assembly. Here’s the <a href="https://github.com/joshsmithxrm/power-platform-developer-suite/blob/main/tests/PPDS.LiveTests/TestData/test-registrations.json">image entry</a> in <code>registrations.json</code> for our example.</p>
        <NoteCode language="json">{`{
    "name": "PreImage",
    "imageType": "PreImage",
    "attributes": "name,accountnumber"
}`}</NoteCode>
        <p>Now I can review the list. But if I take <code>accountnumber</code> out of the attribute and rebuild, those two lines that read the image still compile. They’ve already compiled by the time the CLI gets to work.</p>
        <p><strong>spkl: one attribute.</strong> Here’s the same step with <a href="https://github.com/scottdurow/SparkleXrm/blob/master/spkl/SparkleXrm.Tasks/CrmPluginRegistrationAttribute.cs">spkl</a>.</p>
        <NoteCode language="csharp">{`[CrmPluginRegistration(
    "Update", "account",
    StageEnum.PostOperation,
    ExecutionModeEnum.Synchronous,
    "name", "Log account rename", 1,
    IsolationModeEnum.Sandbox,
    Image1Name = "PreImage",
    Image1Type = ImageTypeEnum.PreImage,
    Image1Attributes = "name,accountnumber")]`}</NoteCode>
        <p>The compiler will tell me if I misspell <code>Image1Attributes</code>. Try changing the last line to <code>Image1Attributes = "name,acountnumber"</code>. Did you spot the missing c?</p>
        <p><strong>XrmFramework and DAXIF: column selectors.</strong> Here’s why I used to recommend <a href="https://github.com/delegateas/XrmFramework/blob/master/XrmOrg/XrmOrg.XrmSolution/Plugins/Plugin.cs">Delegate’s XrmFramework</a> with DAXIF Plugin Sync.</p>
        <NoteCode language="csharp">{`RegisterPluginStep<Account>(
    EventOperation.Update,
    ExecutionStage.PostOperation,
    LogRename)
    .AddFilteredAttributes(x => x.Name)
    .AddImage(ImageType.PreImage,
        x => x.Name,
        x => x.AccountNumber);`}</NoteCode>
        <p>And inside <code>LogRename</code>:</p>
        <NoteCode language="csharp">{`var before = localContext.GetPreImage<Account>();
var number = before.AccountNumber;`}</NoteCode>
        <p>Try misspelling <code>AccountNumber</code> now. It won’t build. But if I remove that selector, the <code>Account</code> class still has an <code>AccountNumber</code> property. So the line that reads it still compiles.</p>
        <p>That’s the distinction I care about. Does the column exist on the account? Or did I ask for it on <em>this particular image?</em></p>
        <p><strong>Xrm Tools: generated image types.</strong> <a href="https://github.com/rezanid/xrmtools">Xrm Tools</a> gets us much closer. You still write the registration in C#. The button in Visual Studio just saves you a trip to the Plugin Registration Tool when you want to deploy it.</p>
        <NoteCode language="csharp">{`[Step("Update", "account", "name",
    Stages.PostOperation, ExecutionMode.Synchronous)]
[Image(ImageTypes.PreImage, "name,accountnumber")]`}</NoteCode>
        <p>Its <a href="https://github.com/rezanid/xrmtools/blob/main/src/XrmTools/CodeGenTemplates/Images.sbncs">image template</a> generates a type for the pre-image. Remove <code>accountnumber</code> and regenerate it, and the line that reads the property can fail to compile. That’s exactly what I want.</p>
        <p>But look at the registration. How does the compiler know that <code>accountnumber</code> belongs to <code>account</code>? The <a href="https://github.com/rezanid/xrmtools/blob/main/src/XrmTools.Meta.Attributes/src/StepAttribute.cs">step</a> takes a table name and the <a href="https://github.com/rezanid/xrmtools/blob/main/src/XrmTools.Meta.Attributes/src/ImageAttribute.cs">image</a> takes a list of column names. Both are strings. Xrm Tools can suggest names from Dataverse as I type, but the C# compiler has no reason to check that list against my early-bound <code>Account</code> class.</p>
        <p>I want both checks. When I write the registration, I want to pick properties from <code>Account</code>. When I write the handler, I want to pick from just the properties I registered on that image.</p>
        <p>That’s why I’d use <a href="https://github.com/context-and-oss/XrmPluginCore">XrmPluginCore</a> to write the plugin and <a href="https://github.com/context-and-oss/XrmSync">XrmSync</a> to apply the registration from my laptop or the build pipeline.</p>

        <h2>Who gets called <em>when I rename an account?</em></h2>
        <p>Here’s the whole step from the constructor of my <code>Rename</code> plugin. I’m using <a href="https://github.com/context-and-oss/XrmPluginCore/releases/tag/core-v1.5.1">XrmPluginCore 1.5.1</a>.</p>
        <NoteCode language="csharp">{excerpt(rename, 'RegisterStep<Account, AccountService>')}</NoteCode>
        <p><code>Account</code> is the table. <code>AccountService</code> is the service I want XrmPluginCore to resolve for me. That’s the <code>s</code> in the third argument. I register it once in the plugin assembly’s service setup.</p>
        <NoteCode language="csharp">{excerpt(pluginSetup, 'services.AddScoped<AccountService>')}</NoteCode>
        <p>Notice the missing parentheses after <code>s.LogRename</code>. I’m picking the method, not calling it. The source generator writes the call and supplies the two images. The tracing service comes in through the constructor.</p>
        <NoteCode language="csharp">{excerpt(accountService, 'public class AccountService', '\n    }') + '\n}'}</NoteCode>
        <p>The check on the name is deliberate. The filter tells me the update included the name. It doesn’t tell me anybody changed it.</p>

        <h2>Try typing <em>before.</em></h2>
        <p>I didn’t write either of those image classes. XrmPluginCore’s source generator reads the step registration and gives me two different views of the same account record.</p>
        <p>On the pre-image I can select <code>Name</code>. On the post-image I can select <code>Name</code> and <code>AccountNumber</code>. Now suppose you tell me the account number can change in the same update and you want the old one in the log.</p>
        <NoteCode language="csharp">{`var number = before.AccountNumber; // CS1061`}</NoteCode>
        <p>Lovely. It won’t build.</p>
        <p>If I’d been handed an ordinary early-bound <code>Account</code>, that line would have compiled quite happily. Of course an account has an account number. But I never asked Dataverse for it on the pre-image. So I add the column to the pre-image.</p>
        <NoteCode language="csharp">{`.WithPreImage(
    a => a.Name,
    a => a.AccountNumber)`}</NoteCode>
        <p>Now the generator adds the property and the code builds. The account number can still be empty. That’s a perfectly reasonable thing for the person looking after the account to sort out. Me forgetting to register the field isn’t.</p>

        <h2>What about <em>custom APIs?</em></h2>
        <p>Suppose I also want to let a flow format an account label. Two strings in, one string out. This time, try renaming the output from <code>Label</code> to <code>DisplayName</code> without touching the handler.</p>
        <p><strong>PluginRegistration: parameter attributes.</strong> With <a href="https://github.com/crstPawel/PluginRegistration/blob/main/README.NuGet.md">PluginRegistration</a> I can declare the API on my plugin class.</p>
        <NoteCode language="csharp">{`[CustomApiRegistration("sample_FormatAccountLabel")]
[CustomApiRequestParameter("Name",
    CustomApiParameterTypeEnum.String, IsRequired = true)]
[CustomApiRequestParameter("AccountNumber",
    CustomApiParameterTypeEnum.String, IsRequired = true)]
[CustomApiResponseProperty("Label",
    CustomApiParameterTypeEnum.String)]`}</NoteCode>
        <p>If I use the SDK parameter collections directly, here’s the corresponding handler code.</p>
        <NoteCode language="csharp">{`var name = (string)context.InputParameters["Name"];
var number = (string)context.InputParameters["AccountNumber"];
context.OutputParameters["Label"] = $"{number} – {name}";`}</NoteCode>
        <p>If I rename the output in the attribute, the handler still compiles.</p>
        <p><strong>Xrm Tools: start with the types.</strong> In the <a href="https://github.com/rezanid/xrmtools/blob/main/src/Templates/XrmTools.CustomApiItemTemplate/CustomApi.cs">Xrm Tools template</a> I write the request and response classes inside the plugin. Their properties define the parameters.</p>
        <NoteCode language="csharp">{`[CustomApiRequest]
public class Request
{
    public string Name { get; set; }
    public string AccountNumber { get; set; }
}

[CustomApiResponse]
public class Response
{
    public string Label { get; set; }
}`}</NoteCode>
        <p>It generates the plumbing. Here’s how I use it.</p>
        <NoteCode language="csharp">{`var request = GetRequest(context);
SetResponse(context, new Response
{
    Label = $"{request.AccountNumber} – {request.Name}"
});`}</NoteCode>
        <p>Rename the property and that assignment won’t compile.</p>
        <p><strong>XrmPluginCore: start with the registration.</strong> We do it the other way round. In the constructor of <code>FormatAccountLabel</code> I pick the handler the same way I picked <code>LogRename</code>.</p>
        <NoteCode language="csharp">{excerpt(formatLabel, 'RegisterAPI<AccountService>')}</NoteCode>
        <p>The source generator turns those declarations into the request and response classes I use in <code>AccountService</code>. It also reads <code>InputParameters</code> and writes <code>OutputParameters</code> for me.</p>
        <NoteCode language="csharp">{excerpt(accountService, 'public FormatAccountLabelResponse FormatLabel', '\n    }')}</NoteCode>
        <p>I tried renaming <code>"Label"</code> to <code>"DisplayName"</code> in the registration. The build failed right there in <code>FormatLabel</code>. The generated response constructor no longer had a parameter called <code>label</code>. That’s why I used a named argument.</p>

        <h2>What about <em>the flow?</em></h2>
        <p>Remember the Power Automate flow that asked for the label? Say it puts <code>Label</code> in the subject line of an email. Did the compiler take me to that step as well?</p>
        <p>Of course it didn’t. The flow isn’t part of my C# build. I have to remember to go and check it.</p>
        <p>Now suppose I’d written that same line in C# against the generated response.</p>
        <NoteCode language="csharp">{`var subject = response.Label;`}</NoteCode>
        <p>That line would have failed on the very first build, right alongside the constructor call in <code>FormatLabel</code>.</p>
        <p>That’s why we love code. I can rename an output on an API I wrote two years ago and the compiler will point me to a line of code I’d forgotten I’d ever written.</p>

        <h2>What happens when I <em>merge the pull request?</em></h2>
        <p>Xrm Tools lets me register my plugins from Visual Studio. That’s convenient when I’m sitting in front of Visual Studio.</p>
        <p>My build pipeline isn’t.</p>
        <p>I went looking for the equivalent of that button in the <a href="https://github.com/rezanid/xrmtools/tree/main/src/XrmTools.Cli">Xrm Tools CLI</a>. I couldn’t find a command to sync plugin registrations. There’s also <a href="https://github.com/rezanid/XrmTools.Build">XrmTools.Build</a>, which helps package a Dataverse solution. But how do I know the solution contains the change we just reviewed?</p>
        <p>I want the pipeline to check out the commit, build the assembly and compare the registrations in that assembly with what’s in Dataverse. I want it to pick up the column I added to the pre-image today and the step I removed last Tuesday.</p>
        <p>That’s the job I give XrmSync. Once I’ve configured the project and the target environment, I can preview the changes without applying them:</p>
        <pre className="lens-code"><code>xrmsync plugins --dry-run</code></pre>
        <p>Then the pipeline runs <code>xrmsync plugins</code> to bring the steps, images, custom APIs and their inputs and outputs into line with the code. Nobody has to remember to open Visual Studio and press a button.</p>

        <h2>Who’s going to <em>tick the box?</em></h2>
        <p>I think everybody who writes Dataverse plugins should spend a little time with the Plugin Registration Tool. Register a step. Add an image. Change the execution order and see what happens.</p>
        <p>I also think everybody who writes SQL should know how to create a table. That doesn’t mean I want them opening SQL Server Management Studio every time we deploy an application.</p>
        <p>Now imagine I give a coding agent a checkout of the repository and ask it to log the old account number instead of the new one.</p>
        <p>It changes <code>after.AccountNumber</code> to <code>before.AccountNumber</code>. If we’ve followed Microsoft’s manual registration guide and the only record of which boxes I ticked is in Dataverse, how’s the agent supposed to know it’s only done half the job?</p>
        <p>It builds. That’s the trouble.</p>
        <p>With XrmPluginCore, that same edit fails the build. The agent can see exactly which property is missing, add it to <code>WithPreImage</code> and build again. I get both changes in one pull request.</p>
        <p>The agent never needed access to Dataverse. Only the pipeline did. Once we merge the change, XrmSync updates the registration directly through the Dataverse API.</p>
        <p>That’s why I don’t consider Microsoft’s manual registration workflow agent-ready. Ours is.</p>
        <p>“If it builds, it works” is what we aim for in everything we build. Sometimes the most useful thing we can do to get there is make sure it doesn’t build.</p>
        <a className="outline" href={pages.notes.path}><ArrowLeft size={17} /> Back to field notes</a>
      </div>
    </article>
  );
}
