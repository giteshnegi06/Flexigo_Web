// Long text written in the admin panel (About, policies). Markdown keeps it simple to write: a blank line starts
// a new paragraph, "- " makes a list, **bold**, [link](https://...) and | tables |. Raw HTML is not allowed.
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={className}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href = "", children }) =>
            href.startsWith("/") ? (
              <Link href={href}>{children}</Link>
            ) : (
              <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {children}
              </a>
            ),
          table: ({ children }) => (
            <div className="overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-left text-sm sm:text-base">{children}</table>
            </div>
          ),
          thead: ({ children }) => <thead className="bg-stone text-heading">{children}</thead>,
          tbody: ({ children }) => <tbody className="divide-y divide-line">{children}</tbody>,
          th: ({ children }) => <th scope="col" className="px-4 py-3 font-semibold">{children}</th>,
          td: ({ children }) => <td className="px-4 py-3">{children}</td>,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
