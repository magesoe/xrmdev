import { ArrowLeft } from 'lucide-react';
import inspectionHtml from '../../demos/src/Dataverse/WebResources/src/html/inspection/index.html?raw';
import { pages } from '../pages';
import { NoteCode } from './NoteCode';
import './dataverse.css';

export function AppStoreNote() {
  return (
    <article className="dataverse-note">
      <div className="note-cover feature">
        <img src="/6.webp" alt="" />
        <a className="label" href={pages.notes.path}>Field notes</a>
        <h1>Dataverse is<br /><em>my app store</em></h1>
        <p>By Magnus Gether Sørensen</p>
      </div>
      <div className="note-copy">
        <p>There’s a fairly simple test for a mobile inspection app. Can you open it in the lift to check which floor you’re going to?</p>
        <p>Say I’ve sent you to a warehouse in Copenhagen to photograph a crack in the south wall. You remember it’s below the stairwell window. Unfortunately, there’s a stairwell window on every floor, and the moment the lift doors close you lose your signal.</p>
        <p>I used to think that if I wanted to build you something that worked in that lift, had access to the camera and felt good to use on a phone, I’d be better off going native. It’s one of the reasons I’d been looking forward to native mobile apps in Power Apps.</p>
        <p>In the time it’s taken to get to preview, though, I’ve started working with coding agents. It’s become so easy to get an agent to build a beautiful little app in HTML, CSS and TypeScript that I wanted to see how far I could get with a Dataverse web resource. I called it Field Lens.</p>
        <figure className="lens-shot lens-pair">
          <img src="/field-lens/updated.webp" width="780" height="1688" loading="lazy" alt="South wall inspection with a map pin at Havnekaj 18, Copenhagen. Fourth floor, facing south." />
          <img src="/field-lens/preview.webp" width="780" height="1688" loading="lazy" alt="A close-up of a crack replaces the map. Retake is in the same spot as Take photo." />
          <figcaption>Fourth floor, facing south. Once you’ve taken the photograph, your thumb is already on Retake. You can still check the map without losing the photograph.</figcaption>
        </figure>
        <p>It’s the second screen I’m particularly fond of. You’ve just taken a photograph and you’re trying to work out whether that’s a hairline crack or whether the photograph is out of focus. Tap it to have a closer look. If you need another go, <strong>Retake</strong> is exactly where your thumb was when you took the first one.</p>
        <p>I can be quite fussy about details like that when it costs me so little to have the agent try a few different layouts. And for all the attention I’ve given the camera button, this is the extent of the camera integration in the HTML:</p>
        <NoteCode language="html">{`<input type="file" accept="image/*"
       capture="environment" hidden
       aria-label="Select photograph">`}</NoteCode>
        <p>The button opens that input. The phone takes care of the photography, with a hint from me that I’d prefer the camera facing the wall. With your permission, the browser gives me your coordinates as well.</p>
        <details className="lens-source">
          <summary>See the full <code>index.html</code> the agent wrote</summary>
          <NoteCode language="html">{inspectionHtml}</NoteCode>
        </details>
        <p>That left me with the one requirement I couldn’t see in either screenshot. How do I get the app onto your phone in the first place, and who’s going to serve you the page when you’re in the lift?</p>

        <h2>From Dataverse to <em>your home screen</em></h2>
        <p>If you’ve worked with Dataverse for a while, you’ve probably put an HTML web resource on a form. The useful thing about a web resource in this particular case is that it has its own address. I can send you straight to it and leave the form out of it altogether.</p>
        <p>Here’s the entire page as it sits in the WebResources project in XrmBedrock:</p>
        <pre className="lens-code"><code>{`src/html/inspection/
├── index.html
├── main.ts
├── styles.css
└── site-map.svg`}</code></pre>
        <p>XrmBedrock compiles the TypeScript and bundles everything in that folder into <code>inspection.html</code>. That includes the little map of the warehouse, which means that if I can get the browser to keep a copy of that one file, you’ve got your directions.</p>
        <p>There’s a slight snag with putting the code that retrieves the offline copy inside the page itself. You’d have to load the page to run it. That’s the job of a service worker, a script the browser can run before the page opens. It needs its own URL, so I put it alongside the page in my Power Platform solution.</p>
        <pre className="lens-code"><code>{`fnp_FieldLens/html/
├── inspection.html
└── worker.js`}</code></pre>
        <p>While you’re still at the office, you open the link to <code>inspection.html</code> and sign in to Dataverse. I’ve made the page installable as a progressive web app by giving it a web app manifest. That’s where I tell the browser what to call the app, which icon to use and what to open when you tap it. The start address is simply <code>location.href</code>, the very link you’ve just opened.</p>
        <details className="lens-source">
          <summary>How <code>main.ts</code> adds the manifest, with icon generation omitted</summary>
          <NoteCode language="typescript">{`const settings = {
  name: 'Field Lens',
  start_url: location.href,
  scope: new URL('.', location.href).href,
  display: 'standalone'
};

const link = document.createElement('link');
link.rel = 'manifest';
link.href = 'data:application/manifest+json,'
  + encodeURIComponent(JSON.stringify(settings));
document.head.append(link);`}</NoteCode>
        </details>
        <p>You install Field Lens from the browser and open it from your home screen. The icon saves you having to find my email again. What saves you a wasted trip in the lift is this bit of TypeScript that runs when the page opens:</p>
        <NoteCode language="typescript">{`await navigator.serviceWorker.register(
  './worker.js',
  { updateViaCache: 'none' }
);`}</NoteCode>
        <p>That registers the service worker. As it installs, it fetches the HTML from Dataverse, checks that it got the version it was expecting and saves it in the browser’s cache. Once Field Lens says <strong>Offline copy ready</strong>, you can close it and head out.</p>
        <p>Now you’re in the lift. You tap the icon and the browser asks for the very same address it did at the office. This time the service worker answers with the copy on your phone.</p>
        <figure className="lens-shot">
          <img src="/field-lens/offline.webp" width="780" height="1688" loading="lazy" alt="Installed Field Lens opening offline on V1 with the map and fourth-floor directions visible." />
          <figcaption>Fourth floor. Face south. The app opened offline, right down to the pin on the map.</figcaption>
        </figure>
        <h2>On the way <em>back down</em></h2>
        <p>You find the window, take the photograph and head back to the lift. Just as you’re about to press the button, you notice you’ve lost your signal again. Do you get in, or do you stand by the window holding your phone up in the air?</p>
        <p>I’d quite like you to get in. So here’s how I’d handle the photographs.</p>
        <p>Before you leave the office, the app downloads the day’s inspections into IndexedDB, a database the browser keeps on your phone. Alongside those inspections we keep an outbox. Every photograph goes straight into it, together with the inspection it belongs to, the time and your coordinates. Even if you’ve got five bars of signal.</p>
        <p>That last bit matters. Five bars tell me you’ve got a connection when you take the photograph. They tell me absolutely nothing about whether you’ll still have one by the time I’ve finished uploading it. As soon as the photograph is safely in the outbox, I can tell you <strong>Saved on this device</strong> and you can get on with your day.</p>
        <p>While you’re walking to the lift, the app is already trying to send the photograph to Dataverse in the background through the Web API. If the connection drops, it picks up where it left off when you’re back in range, or the next time you open the app.</p>
        <p>My favourite case is the one where Dataverse gets the photograph just as the lift doors close, but your phone never gets the reply. As far as the phone’s concerned, there’s still a photograph in the outbox. Send it again and we could end up with two perfectly good photographs of the same crack.</p>
        <p>That’s why we give the photograph an ID on the phone and use that same ID for its record in Dataverse. When the doors open downstairs, the app can check whether the file is already there. In this case it is, so all that’s left to do is clear the entry from the outbox and change <strong>Saved on this device</strong> to <strong>Synced</strong>.</p>
        <p>Of course, your photograph isn’t the only thing that can make the trip. While you’ve been upstairs, I may have put a new version of the app in Dataverse.</p>

        <h2>The next time you <em>tap the icon</em></h2>
        <p>In the first version of Field Lens I put the camera button on the right. It’s a lovely place for it if you happen to be holding the phone in your right hand.</p>
        <p>Moving it to the middle gave me a change I could spot at a glance. I wanted to know whether I could get that change onto a phone that was offline when I deployed it, without sending a new link or asking anyone to reinstall the app.</p>
        <p>Once I’d seen Field Lens open offline from its Dataverse URL, I used a local installation in Chromium to try the update. I took it offline, switched the server over to version two and opened Field Lens again. The button was still on the right, exactly where it ought to have been.</p>
        <p>Both releases use the same two web resource addresses. Before I package the two files for the next solution import, I change the cache name in the worker as well as the contents of the page. That gives the browser a change to look for and the new worker somewhere to put the updated page without disturbing the old one. Here’s how version one knows to look when the connection returns:</p>
        <NoteCode language="typescript">{`const registration =
  await navigator.serviceWorker.ready;

window.addEventListener('online', () => {
  registration.update().catch(() => {
    cacheLabel.textContent = 'Using offline copy';
  });
});`}</NoteCode>
        <p>When I restored the connection, the browser found the new worker and it downloaded the page into its own cache. I could carry on using version one for as long as I kept it open. Once I’d closed the last window using it, the new worker took over.</p>
        <figure className="lens-shot lens-pair lens-controls">
          <img src="/field-lens/offline.webp" width="780" height="1688" loading="lazy" alt="Version one still has Take photo on the right." />
          <img src="/field-lens/updated.webp" width="780" height="1688" loading="lazy" alt="Version two after reconnecting and reopening. Take photo is centred." />
          <figcaption>Same address. Version one opened offline. Version two opened after the update was ready.</figcaption>
        </figure>
        <p>I took the app offline again and reopened it. The button was still in the middle. That’s the test I like. It tells me which version you get to take to the next job.</p>

        <h2>Why I care about <em>the second version</em></h2>
        <p>There are 111 lines of TypeScript in Field Lens and another 17 in the service worker. The two files I put in Dataverse come to just over 13 KB, map and all. I didn’t need React Native for this app. I didn’t even need React.</p>
        <p>I’m happy to wait a bit for a more convenient camera button. I’m rather less happy to wait for a bug fix. Suppose you ring me from the warehouse because every time you get out of the lift, the same photograph turns up twice in Dataverse. I can give the agent a fairly precise test to write. Let the upload succeed, lose the reply and try again. How many photographs have we got?</p>
        <p>If the fault is in the code on your phone, there’s a fair chance we can reproduce it, fix it and run that test again while I’ve still got you on the line. I’d quite like to be able to get you the fix in much the same time.</p>
        <p>If that means shipping a new native build through Apple’s App Store or Google Play, I can tell you when I submitted it for review. I can’t tell you when you’ll be able to install it. If it’s rejected, we get to sort that out and submit it again.</p>
        <p>With Field Lens, once we’ve reviewed and tested the change, I can deploy the fix to your environment in the same Power Platform solution I’d use to change the inspection table. You keep the icon you installed at the office.</p>
        <p>That’s why Dataverse is my app store. I’d much rather spend the rest of that phone call asking you to try the lift again.</p>
        <a className="outline" href={pages.notes.path}><ArrowLeft size={17} /> Back to field notes</a>
      </div>
    </article>
  );
}
