"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** Corpo do post em Markdown, no visual do site (variáveis de `.pf`). */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="pf-md">
      <style>{`
        .pf-md { color: #cfcdc4; font-size: 17px; line-height: 1.75; overflow-wrap: anywhere; }
        .pf-md h1, .pf-md h2, .pf-md h3, .pf-md h4 {
          color: var(--text); font-weight: 600; line-height: 1.3; letter-spacing: -.01em;
          margin: 2em 0 .6em;
        }
        .pf-md h1 { font-size: 1.6em; }
        .pf-md h2 { font-size: 1.35em; }
        .pf-md h3 { font-size: 1.15em; }
        .pf-md p { margin: 0 0 1.1em; }
        .pf-md strong { color: var(--text); font-weight: 600; }
        .pf-md a { color: var(--accent); text-decoration: underline; text-decoration-color: var(--line-strong); text-underline-offset: 3px; }
        .pf-md a:hover { color: var(--accent-hover); text-decoration-color: var(--accent-hover); }
        .pf-md ul, .pf-md ol { margin: 0 0 1.1em; padding-left: 1.4em; }
        .pf-md ul { list-style: disc; }
        .pf-md ol { list-style: decimal; }
        .pf-md li { margin: .3em 0; }
        .pf-md blockquote { margin: 1.4em 0; padding: 0 0 0 1.1em; border-left: 2px solid var(--accent); color: var(--muted); }
        .pf-md code {
          font-family: var(--mono); font-size: .88em;
          background: var(--surface); border: 1px solid var(--line); padding: .1em .35em; border-radius: 4px;
        }
        .pf-md pre {
          background: var(--surface); border: 1px solid var(--line);
          border-radius: 8px; padding: 16px 18px; overflow-x: auto; margin: 1.4em 0;
        }
        .pf-md pre code { background: transparent; border: 0; padding: 0; font-size: .85em; }
        .pf-md img { max-width: 100%; border-radius: 8px; margin: 1.4em 0; }
        .pf-md hr { border: none; border-top: 1px solid var(--line); margin: 2.2em 0; }
        .pf-md table {
          display: block; width: 100%; max-width: 100%; overflow-x: auto;
          border-collapse: collapse; margin: 1.4em 0; font-size: .92em;
        }
        .pf-md th, .pf-md td { border: 1px solid var(--line); padding: 8px 12px; text-align: left; }
        .pf-md th { color: var(--text); font-weight: 600; }
      `}</style>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  );
}
