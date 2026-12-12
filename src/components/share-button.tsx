"use client";

import { useState } from "react";
import styles from "./share-button.module.css";

type ShareButtonProps = {
  title: string;
  text: string;
};

export function ShareButton({ title, text }: ShareButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function share() {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className={styles.share}>
      <button type="button" onClick={share}>Share lesson</button>
      <span aria-live="polite">
        {status === "copied" && "Link copied"}
        {status === "error" && "Copy the URL from your browser"}
      </span>
    </div>
  );
}
