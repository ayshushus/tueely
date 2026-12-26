// Emails, phone numbers and names in narrow places. A browser breaks an
// address wherever the line ends, "someone@example." over "com", and a number
// or a name at its hyphen. These keep them readable.
import { Fragment, type ReactNode } from "react";

/** An email address that goes on to the next line at its "@", if it has to. Its parent needs `wrap-anywhere`, for the ones that are too long even then. */
export function EmailText({ children }: { readonly children: string }) {
  const at = children.lastIndexOf("@");
  if (at < 1) return children;
  return (
    <>
      {children.slice(0, at)}
      <wbr />
      {children.slice(at)}
    </>
  );
}

/** Seven digits or more with the marks that go between them: "(555) 555-0123", "+44 20 7946 0958". */
const NUMBER = /(\+?\(?\d(?:[\s().-]{0,2}\d){6,14})/;

/** A text whose phone numbers stay on one line. */
export const keepNumbers = (text: string): ReactNode => keepWhole(text, NUMBER);

/** A word with three letters or fewer in front of its hyphen, "Al-Andalus", "T-shirt", and a short one with its number, "Lesson 3", "part (12)". */
const TOGETHER = /((?<![\p{L}\p{N}-])(?:\p{L}{1,3}[-‐](?=[‘’'ʿʾ]?\p{L})[\p{L}\p{M}‘’'ʿʾ-]+|\p{L}{1,8} \(?\d{1,3}(?![\p{L}\p{N}])\)?))/u;

/** A heading without a line that ends in "Al-" or "Lesson", with the name or the number that belongs to it on the next. */
export const keepNames = (text: string): ReactNode => keepWhole(text, TOGETHER);

/** What the pattern finds, each on one line. It has one group, around all of it. */
function keepWhole(text: string, pattern: RegExp): ReactNode {
  const parts = text.split(pattern);
  if (parts.length === 1) return text;
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}
