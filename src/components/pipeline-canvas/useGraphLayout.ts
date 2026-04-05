import dagre from '@dagrejs/dagre';
import type { Node, Edge } from '@vue-flow/core';
import { Position } from '@vue-flow/core';

const NODE_WIDTH = 240;
const NODE_HEIGHT = 48;
const SUBDAG_WIDTH = 280;
const SUBDAG_HEIGHT = 96;

export type NodeState = 'NEW' | 'RUNNING' | 'COMPLETE' | 'CACHED' | 'FAILED' | 'CANCELED' | 'PENDING' | 'SKIPPED';

export interface PipelineTask {
  id: string;
  label: string;
  type: 'execution' | 'artifact' | 'subdag';
  state?: NodeState;
  dependsOn?: string[];
}

export interface PipelineDefinition {
  tasks: PipelineTask[];
}

export function buildPipelineGraph(pipeline: PipelineDefinition): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  for (const task of pipeline.tasks) {
    const nodeType =
      task.type === 'execution' ? 'executionNode' :
      task.type === 'artifact' ? 'artifactNode' :
      'subDagNode';

    nodes.push({
      id: task.id,
      type: nodeType,
      position: { x: 0, y: 0 },
      data: {
        label: task.label,
        state: task.state,
      },
    });

    if (task.dependsOn) {
      for (const dep of task.dependsOn) {
        edges.push({
          id: `edge-${dep}-${task.id}`,
          source: dep,
          target: task.id,
          markerEnd: 'arrowclosed',
          style: { strokeWidth: 2 },
          animated: task.state === 'RUNNING',
        });
      }
    }
  }

  return applyDagreLayout(nodes, edges);
}

function applyDagreLayout(nodes: Node[], edges: Edge[]): { nodes: Node[]; edges: Edge[] } {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: 'TB', ranksep: 80, nodesep: 50 });

  for (const node of nodes) {
    const isSubDag = node.type === 'subDagNode';
    g.setNode(node.id, {
      width: isSubDag ? SUBDAG_WIDTH : NODE_WIDTH,
      height: isSubDag ? SUBDAG_HEIGHT : NODE_HEIGHT,
    });
  }

  for (const edge of edges) {
    g.setEdge(edge.source, edge.target);
  }

  dagre.layout(g);

  const layoutNodes = nodes.map((node) => {
    const pos = g.node(node.id);
    const isSubDag = node.type === 'subDagNode';
    const width = isSubDag ? SUBDAG_WIDTH : NODE_WIDTH;
    const height = isSubDag ? SUBDAG_HEIGHT : NODE_HEIGHT;

    return {
      ...node,
      position: {
        x: pos.x - width / 2,
        y: pos.y - height / 2,
      },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top,
    };
  });

  return { nodes: layoutNodes, edges };
}
