import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import csharp from 'react-syntax-highlighter/dist/esm/languages/hljs/csharp';
import json from 'react-syntax-highlighter/dist/esm/languages/hljs/json';
import typescript from 'react-syntax-highlighter/dist/esm/languages/hljs/typescript';
import xml from 'react-syntax-highlighter/dist/esm/languages/hljs/xml';

SyntaxHighlighter.registerLanguage('csharp', csharp);
SyntaxHighlighter.registerLanguage('html', xml);
SyntaxHighlighter.registerLanguage('json', json);
SyntaxHighlighter.registerLanguage('typescript', typescript);

type NoteCodeProps = {
  language: 'csharp' | 'html' | 'json' | 'typescript';
  children: string;
};

export function NoteCode({ language, children }: NoteCodeProps) {
  return (
    <SyntaxHighlighter className="lens-code" language={language} useInlineStyles={false} wrapLongLines>
      {children}
    </SyntaxHighlighter>
  );
}
