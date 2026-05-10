import Markdown from "react-markdown"
import "@/styles/markdown.css"

export default function PostRenderer({ content }: { content: string }) {
  return (
    <div className="markdown-body">
      <Markdown>{content}</Markdown>
    </div>
  );
}
