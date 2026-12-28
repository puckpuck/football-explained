import { nextStep } from "@football/content";
import { viewHref } from "../lib/url";

const LEAD = { page: "Next: ", topic: "Next section: ", home: "" };

/** The text and the address of the link. */
export function nextLink(topic: string, id?: string): [text: string, href: string] {
  const { view, name, leads } = nextStep(topic, id);
  return [LEAD[leads] + name, viewHref(view)];
}

/** The link at the end of a page. Leave out `id` on the first page of a topic. Render it in the page and not in an
    interactive component, because it needs all the content. */
export default function NextLink({ topic, id }: { topic: string; id?: string }) {
  const [text, href] = nextLink(topic, id);
  return (
    <a className="onward" href={href}>
      {text}
    </a>
  );
}
