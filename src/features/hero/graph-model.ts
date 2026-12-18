/**
 * OrgGraph data. A toy model of the hierarchy operations shipped at work: two root orgs,
 * their units and role assignments. All names and ids are invented (docs/CONTENT.md).
 *
 * Coordinates live in a 572 × 420 canvas, measured from 01-main.png; the component
 * scales them to the panel's real width.
 */

export const CANVAS = { width: 572, height: 420 } as const;
/** Half the node height in canvas units: edges start/end on node borders. */
export const NODE_HALF_H = 16;

export type NodeKind = 'org' | 'unit' | 'role';
export type NodeId =
  'nova' | 'rota' | 'spNorth' | 'spSouth' | 'rjCentro' | 'niteroi' | 'admin12' | 'admin4';

export type GraphNode = {
  id: NodeId;
  /** Shown as "<prefix>: <name>" in mono, e.g. "unit: sp-north". */
  name: string;
  orgUnitId: string;
};

export const NODES: readonly GraphNode[] = [
  { id: 'nova', name: 'nova-fleet', orgUnitId: 'ou_7f3a_nova' },
  { id: 'rota', name: 'rota-fleet', orgUnitId: 'ou_7f3a_rota' },
  { id: 'spNorth', name: 'sp-north', orgUnitId: 'ou_7f3a_spn' },
  { id: 'spSouth', name: 'sp-south', orgUnitId: 'ou_7f3a_sps' },
  { id: 'rjCentro', name: 'rj-centro', orgUnitId: 'ou_7f3a_rjc' },
  { id: 'niteroi', name: 'niteroi', orgUnitId: 'ou_7f3a_nit' },
  { id: 'admin12', name: 'admin ×12', orgUnitId: 'ou_7f3a_spn' },
  { id: 'admin4', name: 'admin ×4', orgUnitId: 'ou_7f3a_rjc' },
];

export type Layout = 'split' | 'merged';

type Placement = { x: number; y: number; kind: NodeKind; parent: NodeId | null };

/** Where each node sits and who manages it, per layout. */
export const LAYOUTS: Record<Layout, Record<NodeId, Placement>> = {
  // 01-main.png: two roots side by side. Units are spaced by label width, not evenly: a 14-unit
  // gap between every pair of full labels ("unit: rj-centro" is the widest), so they never
  // touch at desktop; ≤12 units off the mockup. Under 34rem of panel the prefixes drop (OrgGraph).
  split: {
    nova: { x: 154, y: 69, kind: 'org', parent: null },
    rota: { x: 421.5, y: 69, kind: 'org', parent: null },
    spNorth: { x: 88, y: 189, kind: 'unit', parent: 'nova' },
    spSouth: { x: 220, y: 189, kind: 'unit', parent: 'nova' },
    rjCentro: { x: 355.5, y: 189, kind: 'unit', parent: 'rota' },
    niteroi: { x: 487.5, y: 189, kind: 'unit', parent: 'rota' },
    admin12: { x: 88, y: 309, kind: 'role', parent: 'spNorth' },
    admin4: { x: 355.5, y: 309, kind: 'role', parent: 'rjCentro' },
  },
  // After merge(rota → nova): one root, rota-fleet becomes a unit under nova-fleet.
  merged: {
    nova: { x: 286, y: 50, kind: 'org', parent: null },
    spNorth: { x: 106, y: 150, kind: 'unit', parent: 'nova' },
    spSouth: { x: 236, y: 150, kind: 'unit', parent: 'nova' },
    rota: { x: 426, y: 150, kind: 'unit', parent: 'nova' },
    admin12: { x: 106, y: 250, kind: 'role', parent: 'spNorth' },
    rjCentro: { x: 356, y: 250, kind: 'unit', parent: 'rota' },
    niteroi: { x: 488, y: 250, kind: 'unit', parent: 'rota' },
    admin4: { x: 356, y: 350, kind: 'role', parent: 'rjCentro' },
  },
};

export type Edge = { id: string; from: NodeId; to: NodeId };

/** Parent → child edges of a layout (6 when split, 7 when merged). */
export function edgesOf(layout: Layout): Edge[] {
  return NODES.flatMap((node) => {
    const parent = LAYOUTS[layout][node.id].parent;
    return parent ? [{ id: `${parent}-${node.id}`, from: parent, to: node.id }] : [];
  });
}

export function rootsOf(layout: Layout): number {
  return NODES.filter((node) => LAYOUTS[layout][node.id].parent === null).length;
}

/** Straight edge from the parent's bottom border to the child's top border. */
export function edgePath(layout: Layout, edge: Edge): string {
  const a = LAYOUTS[layout][edge.from];
  const b = LAYOUTS[layout][edge.to];
  return `M ${String(a.x)} ${String(a.y + NODE_HALF_H)} L ${String(b.x)} ${String(b.y - NODE_HALF_H)}`;
}

/** Name shown in the tooltip's managed_by line. */
export function managedBy(layout: Layout, id: NodeId): string {
  const parent = LAYOUTS[layout][id].parent;
  if (!parent) return 'directory';
  return NODES.find((node) => node.id === parent)?.name ?? 'directory';
}
