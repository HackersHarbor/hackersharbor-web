
"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

import styles from "./article-share-button.module.css";

interface ArticleShareButtonProps {
  title: string;
}

export default function ArticleShareButton({
  title,
}: ArticleShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  }

  function handleShareOnX() {
    const url = new URL("https://twitter.com/intent/tweet");

    url.searchParams.set("url", window.location.href);
    url.searchParams.set("text", title);

    window.open(url.toString(), "_blank", "noopener,noreferrer");
    setIsOpen(false);
  }

  function handleShareOnLinkedIn() {
    const url = new URL(
      "https://www.linkedin.com/sharing/share-offsite/"
    );

    url.searchParams.set("url", window.location.href);

    window.open(url.toString(), "_blank", "noopener,noreferrer");
    setIsOpen(false);
  }

  return (
    <div className={styles.wrapper} ref={menuRef}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label="Share this article"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        title="Share article"
      >
        <Share2 size={17} strokeWidth={1.8} />
      </button>

      {isOpen && (
        <div className={styles.menu} role="menu">
          <div className={styles.menuHeader}>Share article</div>

          <button
            type="button"
            className={styles.menuItem}
            onClick={handleCopyLink}
            role="menuitem"
          >
            {copied ? (
              <Check size={16} className={styles.successIcon} />
            ) : (
              <Copy size={16} />
            )}
            <span>{copied ? "Link copied" : "Copy link"}</span>
          </button>

          <button
            type="button"
            className={styles.menuItem}
            onClick={handleShareOnX}
            role="menuitem"
          >
            <span className={styles.xIcon}>𝕏</span>
            <span>Share on X</span>
          </button>

          <button
            type="button"
            className={styles.menuItem}
            onClick={handleShareOnLinkedIn}
            role="menuitem"
          >
            <span className={styles.linkedinIcon}>in</span>
            <span>Share on LinkedIn</span>
          </button>
        </div>
      )}
    </div>
  );
}
