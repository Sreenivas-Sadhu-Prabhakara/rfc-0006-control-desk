import test from 'node:test';
import assert from 'node:assert/strict';
import { topics, searchTopics, worksheet } from '../core.mjs';
test('archive retains all nine HOST and seven IMP source entries', () => {
  const h = searchTopics({direction:'HOST → IMP'}), i = searchTopics({direction:'IMP → HOST'});
  assert.equal(h.length,9); assert.equal(i.length,7);
  assert.deepEqual(h.map(t=>t.item),[1,2,3,4,5,6,7,8,9]); assert.deepEqual(i.map(t=>t.item),[1,2,3,4,5,6,7]);
  assert.equal(new Set(topics.map(t=>t.id)).size,16);
});
test('source spellings and distinctions survive', () => {
  assert.equal(topics.find(t=>t.id==='host-rfnm').title,'Send RFNM');
  assert.equal(topics.find(t=>t.id==='imp-refnm').title,'REFNM Arrived');
  assert.match(topics.find(t=>t.id==='host-state').title,/HOST/); assert.match(topics.find(t=>t.id==='imp-state').title,/IMP/);
});
test('search intersects terms, direction and original scenario', () => {
  assert.deepEqual(searchTopics({query:'  FORMAT  ',direction:'IMP → HOST',scenario:'format'}).map(t=>t.id),['imp-format']);
  assert.equal(searchTopics({query:'HOST responding',scenario:'reachability'})[0].id,'imp-unresponsive');
  assert.equal(searchTopics({query:'unmatchedword'}).length,0); assert.equal(searchTopics({scenario:'conversion'}).length,2);
});
test('worksheet exports selected evidence in source order with honest caveats', () => {
  const output = worksheet(['imp-status','host-status'],'Saw no response.');
  assert.ok(output.indexOf('HOST → IMP, item 9') < output.indexOf('IMP → HOST, item 7'));
  assert.match(output,/not wire opcodes/); assert.match(output,/UNKNOWN/); assert.match(output,/user supplied/); assert.doesNotMatch(output,/item 8:/);
});
test('empty selection and empty notes are explicit', () => {
  const output = worksheet([]); assert.match(output,/No source topics selected/); assert.match(output,/No observations entered/);
});
test('user notes cannot become active HTML or Markdown links', () => {
  const output = worksheet([], '<script>x</script>\n[click](https://example.com)\n# heading');
  assert.doesNotMatch(output,/<script>/); assert.ok(output.includes('&lt;script&gt;')); assert.ok(output.includes('> \\[click\\]\\(')); assert.ok(output.includes('> \\# heading'));
});
test('reject unknown or duplicate IDs, invalid filters, and oversized input', () => {
  for (const ids of [['unknown'],['host-status','host-status'],null]) assert.throws(()=>worksheet(ids));
  assert.throws(()=>worksheet([],'a'.repeat(4001)));
  assert.throws(()=>searchTopics({direction:'reverse'})); assert.throws(()=>searchTopics({scenario:'reset'})); assert.throws(()=>searchTopics({query:'a'.repeat(201)}));
});
