import { Fragment } from "react";

// Splits text into word spans that ScrollFX fades in and out with the scroll.
export default function Words({ children, className = "" }) {
  const parts = String(children).split(" ");
  return (
    <span data-sw className={className}>
      {parts.map((w, i) => (
        <Fragment key={i}>
          <span data-w className="inline-block will-change-[opacity,transform]">{w}</span>
          {i < parts.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
