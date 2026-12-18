import { IndustriesTabs } from "./IndustriesTabs";
import { IndustriesBento } from "./IndustriesBento";
import { IndustriesList } from "./IndustriesList";

/*
 * TEMPORARY: three Industries designs to compare. Open /?ind=1, /?ind=2 or /?ind=3,
 * or use the switcher at the bottom of the page. Once one is chosen, render it
 * directly from home.tsx and delete the others and this file.
 */
const OPTIONS = [
  { id: "1", name: "Tabs", Component: IndustriesTabs },
  { id: "2", name: "Bento", Component: IndustriesBento },
  { id: "3", name: "List", Component: IndustriesList },
];

export function IndustriesChooser() {
  const param = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("ind") : null;
  const current = OPTIONS.find((o) => o.id === param) ?? OPTIONS[0];
  const { Component } = current;

  // The floating design switcher was removed; ?ind=2 or ?ind=3 still previews the other layouts.
  return <Component />;
}
