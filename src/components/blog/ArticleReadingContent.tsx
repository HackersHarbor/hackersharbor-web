
import { Children, isValidElement } from "react";
import type { ReactNode } from "react";
import { MarkdownAsync } from "react-markdown";
import type { Components } from "react-markdown";
import rehypePrettyCode from "rehype-pretty-code";

import ArticleCodeBlock from "./ArticleCodeBlock";
import styles from "./article-reading.module.css";

interface ArticleReadingContentProps {
  content: string;
}

interface CodeElementProps {
  "data-language"?: string;
  className?: string;
  children?: ReactNode;
}

function getCodeLanguage(children: ReactNode): string | undefined {
  let language: string | undefined;

  Children.forEach(children, (child) => {
    if (!isValidElement<CodeElementProps>(child)) {
      return;
    }

    const childLanguage = child.props["data-language"];

    if (typeof childLanguage === "string" && childLanguage.trim()) {
      language = childLanguage;
      return;
    }

    const className = child.props.className;

    if (typeof className === "string") {
      const languageClass = className
        .split(/\s+/)
        .find((classNamePart) => classNamePart.startsWith("language-"));

      if (languageClass) {
        language = languageClass.slice("language-".length);
      }
    }
  });

  return language;
}

const markdownComponents: Components = {
  pre({ children, node, ...props }) {
    void node;

    const language = getCodeLanguage(children);

    return (
      <ArticleCodeBlock
        {...props}
        data-language={language}
      >
        {children}
      </ArticleCodeBlock>
    );
  },
};

const prettyCodeOptions = {
  theme: {
    light: "github-light",
    dark: "github-dark",
  },
  keepBackground: false,
};

export default function ArticleReadingContent({
  content,
}: ArticleReadingContentProps) {
  return (
    <div
      className={styles.content}
      data-article-markdown
    >
      <MarkdownAsync
        rehypePlugins={[[rehypePrettyCode, prettyCodeOptions]]}
        components={markdownComponents}
      >
        {content}
      </MarkdownAsync>
    </div>
  );
}
