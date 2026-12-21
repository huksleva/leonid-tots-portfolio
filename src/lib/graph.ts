import { olympiadCatalog, projects, type OlympiadId } from "@/data/portfolio";

export type GraphNodeKind = "olympiad" | "project" | "tech";

export type GraphNode = {
  id: string;
  label: string;
  kind: GraphNodeKind;
};

export type GraphData = {
  nodes: GraphNode[];
  /** Pairs of node ids. */
  links: [string, string][];
};

export const olympiadNodeId = (id: OlympiadId) => `olympiad:${id}`;

/** Part of a name before the separator: "Tramplin — AI Career Platform" → "Tramplin". */
const shortName = (name: string, separator: string) => name.split(separator)[0];

/**
 * Graph of the whole portfolio: olympiads and projects linked through shared technologies.
 * A technology becomes a node if it is used at least twice or belongs to an olympiad,
 * so one-off tags do not clutter the picture.
 */
export function buildPortfolioGraph(olympiadName: (id: OlympiadId) => string): GraphData {
  const entries = [
    ...olympiadCatalog.map(({ id, tags }) => ({
      node: { id: olympiadNodeId(id), label: shortName(olympiadName(id), " · "), kind: "olympiad" as const },
      tags,
    })),
    ...projects.map(({ id, name, tags }) => ({
      node: { id: `project:${id}`, label: shortName(name, " — "), kind: "project" as const },
      tags,
    })),
  ];

  const usage = new Map<string, number>();
  for (const { tags } of entries) {
    for (const tag of tags) usage.set(tag, (usage.get(tag) ?? 0) + 1);
  }
  const olympiadTags = new Set(olympiadCatalog.flatMap(({ tags }) => tags));
  const isShown = (tag: string) => (usage.get(tag) ?? 0) >= 2 || olympiadTags.has(tag);

  const techNodes: GraphNode[] = [...usage.keys()]
    .filter(isShown)
    .map((tag) => ({ id: `tech:${tag}`, label: tag, kind: "tech" }));

  const links: [string, string][] = entries.flatMap(({ node, tags }) =>
    tags.filter(isShown).map((tag): [string, string] => [node.id, `tech:${tag}`]),
  );

  return { nodes: [...entries.map(({ node }) => node), ...techNodes], links };
}
