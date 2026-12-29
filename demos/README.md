# Adding a demo to a field note

Build the code the reader will see in `FieldNotes.slnx`, the shared
[XrmBedrock](https://github.com/context-and-oss/XrmBedrock/tree/c6ca1a73f7cdc2c2c5642b7412e8d03a49c06216)
solution. Reuse the existing projects rather than generating a new solution for each note.
Paths and commands below are relative to `demos/`.

## Choose where the code belongs

| Demo code | Location |
| --- | --- |
| HTML pages | `src/Dataverse/WebResources/src/html/<page-name>/` |
| Form scripts | `src/Dataverse/WebResources/src/fnp_FieldLens/` |
| Plugins and custom APIs | `src/Dataverse/Plugins/` |
| Console jobs | `src/Dataverse/ConsoleJobs/` |
| XrmMockup tests | `test/Tests/` |

For an HTML page, provide `index.html`, `main.ts` and `styles.css`. Put exactly one
`<!--STYLE-->` and one `<!--SCRIPT-->` marker in the HTML shell.

Keep note-specific fixtures, rehearsal scripts and instructions in `<note-slug>/`.
Use its README to explain how to reproduce the result and what the demo simulates.
Keep the implementation in the shared projects.

## Show the tested code in the article

When displaying a source file in a React article, import it with Vite’s `?raw`
suffix. For an excerpt, select the relevant lines from that import using stable
markers. Avoid maintaining a second copy of the code in the article. Check that
anything the site embeds is safe to publish.

## Verify the demo

Run the checks that apply to the change. For web resources, use Node.js 24:

```sh
npm --prefix src/Dataverse/WebResources ci --include=dev
npm --prefix src/Dataverse/WebResources test
npm --prefix src/Dataverse/WebResources run build
```

For .NET work, use the .NET 10 SDK and Node.js 24. On first setup or after a schema
change, generate the context, typings and test metadata from the development
environment. The unmanaged solution is `FieldLens` (publisher prefix `fnp`).
With a managed Dataverse connection, run:

```sh
aviary-connect status
aviary-connect run dataverse -- env DataverseCredentialType=broker dotnet run --project Setup/PostSetup
```

Outside the managed workspace, set `DataverseUrl` to your development environment
and run `dotnet run --project Setup/PostSetup`. Keep generated metadata and credentials
out of Git. Reuse the checked-in `FieldNotes.snk` and `plugincert.pfx` for demos only.

```sh
dotnet build -c Release
dotnet test -c Release --no-build
```

Run the demo and confirm the result described in the note. If you changed the article,
run `npm run lint` and `npm run build` from the repository root and inspect the rendered
code. Report any steps you couldn’t verify.

Builds are local. Only deploy when explicitly requested. Check the target and scope
first: the default XrmSync profile includes both plugins and web resources.
