
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function MarkdownRenderer({ content }) {
  return (
    <div className="markdown-content prose prose-invert prose-sm max-w-none
      prose-headings:font-bold
      prose-headings:text-white
      prose-h1:text-2xl
      prose-h2:text-xl
      prose-h3:text-lg
      prose-p:text-gray-200
      prose-strong:text-white
      prose-em:text-gray-300
      prose-a:text-blue-400
      prose-a:no-underline
      prose-blockquote:border-l-purple-500
      prose-blockquote:text-gray-400
      prose-hr:border-gray-700
      prose-li:text-gray-200
      prose-img:rounded-xl
      prose-th:text-white
      prose-td:text-gray-300
      prose-table:border-collapse">

      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{

          // Headings
          h1: ({ children }) => (
            <h1 className="text-2xl font-bold text-white mt-6 mb-3">
              {children}
            </h1>
          ),

          h2: ({ children }) => (
            <h2 className="text-xl font-semibold text-white mt-5 mb-3">
              {children}
            </h2>
          ),

          h3: ({ children }) => (
            <h3 className="text-lg font-semibold text-white mt-4 mb-2">
              {children}
            </h3>
          ),

          // Paragraph
          p: ({ children }) => (
            <p className="text-gray-200 leading-7 mb-3">
              {children}
            </p>
          ),

          // Bold
          strong: ({ children }) => (
            <strong className="font-bold text-white">
              {children}
            </strong>
          ),

          // Italic
          em: ({ children }) => (
            <em className="italic text-gray-300">
              {children}
            </em>
          ),

          // Lists
          ul: ({ children }) => (
            <ul className="list-disc pl-6 space-y-2 my-4">
              {children}
            </ul>
          ),

          ol: ({ children }) => (
            <ol className="list-decimal pl-6 space-y-2 my-4">
              {children}
            </ol>
          ),

          li: ({ children }) => (
            <li className="text-gray-200 pl-1 leading-7">
              {children}
            </li>
          ),

          // Code blocks
          pre: ({ children }) => (
            <pre className="bg-[#101016] border border-gray-700 rounded-xl p-4 my-4 overflow-x-auto text-sm leading-6">
              {children}
            </pre>
          ),

          code: ({ children, className }) => {
            const isBlock = className?.startsWith('language-');

            return isBlock ? (
              <code className={`${className} text-purple-300 font-mono`}>
                {children}
              </code>
            ) : (
              <code className="bg-gray-800 text-pink-300 px-1.5 py-0.5 rounded text-[13px] font-mono">
                {children}
              </code>
            );
          },

          // Tables
          table: ({ children }) => (
            <div className="overflow-x-auto my-5 rounded-lg border border-gray-700">
              <table className="w-full text-sm text-left border-collapse">
                {children}
              </table>
            </div>
          ),

          thead: ({ children }) => (
            <thead className="bg-gray-800">
              {children}
            </thead>
          ),

          tbody: ({ children }) => (
            <tbody className="divide-y divide-gray-700">
              {children}
            </tbody>
          ),

          tr: ({ children }) => (
            <tr className="border-b border-gray-700 last:border-0">
              {children}
            </tr>
          ),

          th: ({ children }) => (
            <th className="px-4 py-3 font-semibold text-white whitespace-nowrap">
              {children}
            </th>
          ),

          td: ({ children }) => (
            <td className="px-4 py-3 text-gray-300">
              {children}
            </td>
          ),

          // Links
          a: ({ children, href }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 underline underline-offset-4 hover:text-blue-300"
            >
              {children}
            </a>
          ),

          // Blockquote
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-purple-500 bg-gray-800/40 px-4 py-2 my-4 rounded-r-lg">
              {children}
            </blockquote>
          ),

          // Horizontal line
          hr: () => (
            <hr className="border-gray-700 my-6" />
          ),

          // Images
          img: ({ src, alt }) => (
            <img
              src={src}
              alt={alt || ''}
              loading="lazy"
              className="max-w-full h-auto rounded-xl my-4"
            />
          ),

          // Delete text (GFM)
          del: ({ children }) => (
            <del className="text-gray-500">
              {children}
            </del>
          ),

        }}
      >
        {content || ''}
      </ReactMarkdown>
    </div>
  );
}

export default MarkdownRenderer;
