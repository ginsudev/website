import ReactMarkdown from 'react-markdown'

interface MarkdownContentProps {
  content: string
}

export default function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className='ios-markdown'>
      <ReactMarkdown
        components={{
          a: ({ children, href }) => {
            const isExternal = href ? /^https?:\/\//i.test(href) : false
            return (
              <a
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
              >
                {children}
              </a>
            )
          }
        }}
      >
        {content.replace(/\\n/g, '\n')}
      </ReactMarkdown>
    </div>
  )
}
