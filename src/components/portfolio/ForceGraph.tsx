"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { spiralLayout, tick, type Bounds, type SimLink, type SimNode } from "@/lib/forceLayout";
import type { GraphData, GraphNodeKind } from "@/lib/graph";

type Props = {
  data: GraphData;
  /** Node kept in the centre and highlighted until another node is hovered. */
  focusId: string;
  label: string;
};

const ALPHA_MIN = 0.004;
const ALPHA_DECAY = 0.985;
const DRAG_ALPHA = 0.3;
/** Steps computed at once when the user prefers reduced motion. */
const STATIC_STEPS = 300;
/** Labels closer than this to a side edge are aligned to that edge instead of centred. */
const LABEL_EDGE = 80;

type Point = { x: number; y: number };

const RADIUS: Record<GraphNodeKind, number> = { olympiad: 9, project: 7, tech: 5 };

const NODE_CLASS: Record<GraphNodeKind, string> = {
  olympiad: "fill-zinc-900 dark:fill-zinc-100",
  project: "fill-zinc-500 dark:fill-zinc-400",
  tech: "fill-white stroke-zinc-400 dark:fill-zinc-900 dark:stroke-zinc-500",
};

export default function ForceGraph({ data, focusId, label }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState<Bounds | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  // The simulation mutates nodes in a ref; every step publishes a copy of the coordinates for rendering.
  const nodesRef = useRef<SimNode[]>([]);
  const [positions, setPositions] = useState<Point[]>([]);
  const alphaRef = useRef(1);
  const draggedRef = useRef<number | null>(null);
  const wakeRef = useRef<() => void>(() => {});

  const index = useMemo(() => new Map(data.nodes.map((node, i) => [node.id, i])), [data]);
  const links = useMemo<SimLink[]>(
    () => data.links.map(([a, b]) => ({ source: index.get(a) ?? 0, target: index.get(b) ?? 0 })),
    [data, index],
  );

  const active = hovered ?? focusId;
  const neighbours = useMemo(() => {
    const set = new Set([active]);
    for (const [a, b] of data.links) {
      if (a === active) set.add(b);
      if (b === active) set.add(a);
    }
    return set;
  }, [active, data]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setSize({ width, height });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!size) return;

    if (nodesRef.current.length !== data.nodes.length) {
      nodesRef.current = spiralLayout(data.nodes.length, size);
    }
    const nodes = nodesRef.current;
    const focus = nodes[index.get(focusId) ?? -1];
    if (focus) {
      focus.x = size.width / 2;
      focus.y = size.height / 2;
      focus.pinned = true;
    }

    const publish = () => setPositions(nodes.map(({ x, y }) => ({ x, y })));
    let raf = 0;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // No animation: settle the layout in one go; dragging moves only the dragged node.
      raf = requestAnimationFrame(() => {
        for (let i = 0; i < STATIC_STEPS; i++) tick(nodes, links, size, 1 - i / STATIC_STEPS);
        publish();
      });
      wakeRef.current = publish;
      return () => cancelAnimationFrame(raf);
    }

    const loop = () => {
      tick(nodes, links, size, alphaRef.current);
      publish();
      if (draggedRef.current === null) alphaRef.current *= ALPHA_DECAY;
      raf = alphaRef.current > ALPHA_MIN ? requestAnimationFrame(loop) : 0;
    };
    wakeRef.current = () => {
      alphaRef.current = Math.max(alphaRef.current, DRAG_ALPHA);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    alphaRef.current = 1;
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [size, data, links, index, focusId]);

  const moveDragged = (e: PointerEvent<SVGSVGElement>) => {
    const i = draggedRef.current;
    const svg = svgRef.current;
    if (i === null || !svg || !size) return;
    const rect = svg.getBoundingClientRect();
    const node = nodesRef.current[i];
    node.x = Math.min(Math.max(e.clientX - rect.left, 0), size.width);
    node.y = Math.min(Math.max(e.clientY - rect.top, 0), size.height);
    wakeRef.current();
  };

  const stopDrag = () => {
    const i = draggedRef.current;
    if (i === null) return;
    // The focused node stays where it was dropped; the others rejoin the simulation.
    if (data.nodes[i].id !== focusId) nodesRef.current[i].pinned = false;
    draggedRef.current = null;
  };

  const ready = size !== null && positions.length === data.nodes.length;

  return (
    <div ref={containerRef} className="absolute inset-0">
      {ready && (
        <svg
          ref={svgRef}
          role="img"
          aria-label={label}
          viewBox={`0 0 ${size.width} ${size.height}`}
          className="h-full w-full touch-none select-none"
          onPointerMove={moveDragged}
          onPointerUp={stopDrag}
          onPointerCancel={stopDrag}
        >
          <g className="stroke-zinc-300 dark:stroke-zinc-700">
            {links.map(({ source, target }, i) => {
              const lit = neighbours.has(data.nodes[source].id) && neighbours.has(data.nodes[target].id);
              return (
                <line
                  key={i}
                  x1={positions[source].x}
                  y1={positions[source].y}
                  x2={positions[target].x}
                  y2={positions[target].y}
                  strokeWidth={lit ? 1.5 : 1}
                  className={`transition-opacity duration-200 ${lit ? "opacity-100" : "opacity-30"}`}
                />
              );
            })}
          </g>
          {data.nodes.map((node, i) => {
            const { x, y } = positions[i];
            const r = RADIUS[node.kind];
            const lit = neighbours.has(node.id);
            return (
              <g
                key={node.id}
                transform={`translate(${x} ${y})`}
                className={`cursor-grab transition-opacity duration-200 active:cursor-grabbing ${lit ? "opacity-100" : "opacity-35"}`}
                onPointerEnter={() => setHovered(node.id)}
                onPointerLeave={() => setHovered(null)}
                onPointerDown={(e) => {
                  e.currentTarget.ownerSVGElement?.setPointerCapture(e.pointerId);
                  draggedRef.current = i;
                  nodesRef.current[i].pinned = true;
                  wakeRef.current();
                }}
              >
                {node.id === focusId && (
                  <circle r={r + 5} className="fill-none stroke-amber-500" strokeWidth={2} />
                )}
                {/* Invisible wider target so small nodes are easy to grab. */}
                <circle r={r + 10} className="fill-transparent" />
                <circle r={r} className={NODE_CLASS[node.kind]} strokeWidth={1.5} />
                <text
                  y={r + 13}
                  textAnchor={x < LABEL_EDGE ? "start" : x > size.width - LABEL_EDGE ? "end" : "middle"}
                  className={`fill-zinc-700 stroke-white text-[11px] dark:fill-zinc-200 dark:stroke-zinc-900 ${node.kind === "tech" ? "" : "font-semibold"}`}
                  strokeWidth={3}
                  style={{ paintOrder: "stroke" }}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}
