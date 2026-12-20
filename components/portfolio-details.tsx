"use client";

import { CheckIcon, CopyIcon, GridIcon, RowsIcon } from "@radix-ui/react-icons";
import { useEffect, useState } from "react";

const address = "andreaskrist2004@gmail.com";

export function WorkView({ children }: { children: React.ReactNode }) {
  const [list, setList] = useState(false);
  return (
    <>
      <div className="pf-work-heading">
        <h2>Selected <em>work.</em></h2>
        <div role="group" aria-label="Work layout">
          <button aria-label="Gallery" aria-pressed={!list} onClick={() => setList(false)}><GridIcon /></button>
          <button aria-label="List" aria-pressed={list} onClick={() => setList(true)}><RowsIcon /></button>
        </div>
      </div>
      <div className={list ? "pf-list" : "pf-gallery"}>{children}</div>
    </>
  );
}

export function Email() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 2200);
    return () => clearTimeout(timer);
  }, [message]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setMessage("Copied");
    } catch {
      setMessage("Select the email address to copy it");
    }
  }

  return (
    <div className="pf-email">
      <a href={"mailto:" + address}>{address}</a>
      <button className="pf-circle" aria-label="Copy email address" onClick={copy}>
        {message === "Copied" ? <CheckIcon /> : <CopyIcon />}
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
