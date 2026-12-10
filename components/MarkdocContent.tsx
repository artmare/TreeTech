import Markdoc, { type Config, type Node, type RenderableTreeNode } from '@markdoc/markdoc';
import React from 'react';

/** Section numbering + ids for the table of contents. */
export function extractHeadings(node: Node) {
  const out: { id: string; title: string }[] = [];
  for (const child of node.walk()) {
    if (child.type === 'heading' && child.attributes.level === 2) {
      const title = [...child.walk()]
        .filter((n) => n.type === 'text')
        .map((n) => String(n.attributes.content))
        .join('');
      out.push({ id: `abschnitt-${out.length + 1}`, title });
    }
  }
  return out;
}

function buildConfig(): Config {
  let h2 = 0;
  return {
    nodes: {
      heading: {
        children: ['inline'],
        attributes: { level: { type: Number, required: true } },
        transform(node, config) {
          const children = node.transformChildren(config);
          const level = node.attributes.level as number;
          if (level !== 2) return new Markdoc.Tag(`h${level}`, {}, children);
          h2 += 1;
          return new Markdoc.Tag('SectionHeading', { id: `abschnitt-${h2}`, no: String(h2).padStart(2, '0') }, children);
        },
      },
      table: {
        transform(node, config) {
          return new Markdoc.Tag('div', { className: 'tbl' }, [new Markdoc.Tag('table', {}, node.transformChildren(config))]);
        },
      },
    },
    tags: {
      callout: {
        render: 'Callout',
        attributes: { title: { type: String } },
      },
    },
  };
}

function Callout({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="box">
      {title ? <h3>{title}</h3> : null}
      {children}
    </div>
  );
}

function SectionHeading({ id, no, children }: { id: string; no: string; children: React.ReactNode }) {
  return (
    <h2 id={id}>
      <span className="no">{no}</span>
      {children}
    </h2>
  );
}

export function MarkdocContent({ node }: { node: Node }) {
  const tree: RenderableTreeNode = Markdoc.transform(node, buildConfig());
  return <>{Markdoc.renderers.react(tree, React, { components: { Callout, SectionHeading } })}</>;
}
