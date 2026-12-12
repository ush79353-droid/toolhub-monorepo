import assert from 'node:assert/strict';
import test from 'node:test';
import { markdownHeadingToc, parseMarkdownBlocks, stripArticleFaqSection } from './markdown-blocks';

test('parses headings, a list, and a size-chart table', () => {
  const blocks = parseMarkdownBlocks(`## How to use

Enter the frame width.

- Measure in millimeters
- Check the chart

## Size chart

| Size | Width |
| --- | --- |
| M | 131-139 mm |
`);
  assert.equal(blocks[0]?.type, 'heading');
  assert.equal(blocks[1]?.type, 'paragraph');
  assert.equal(blocks[2]?.type, 'list');
  const table = blocks.find((block) => block.type === 'table');
  assert.ok(table && table.type === 'table');
  assert.deepEqual(table.headers, ['Size', 'Width']);
  assert.deepEqual(table.rows[0], ['M', '131-139 mm']);
  assert.deepEqual(markdownHeadingToc(`## How to use\n\nText\n\n## Size chart\n`), [
    { id: 'how-to-use', label: 'How to use' },
    { id: 'size-chart', label: 'Size chart' },
  ]);
});

test('removes an FAQ heading from article markdown', () => {
  const markdown = stripArticleFaqSection('## Worked example\n\nOne result.\n\n## FAQs\n\n1. What?\n\nAnswer.\n');
  assert.equal(markdown, '## Worked example\n\nOne result.');
});
