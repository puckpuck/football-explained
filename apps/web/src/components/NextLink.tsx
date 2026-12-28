import { nextStep } from "@football/content";
import { viewHref } from "../lib/url";

const LEAD = { page: "Next: ", topic: "Next section: ", home: "" };

/** The link at the end of a page. Leave out `id` on the first page of a topic. */
export default function NextLink({ topic, id }: { topic: string; id?: string }) {
  const { view, name, leads } = nextStep(topic, id);
  return (
    <a className="onward" href={viewHref(view)}>
      {LEAD[leads]}
      {name}
    </a>
  );
}
