const host = 'HOST → IMP', imp = 'IMP → HOST';
export const topics = Object.freeze([
  ['host-tracing', host, 1, 'Tracing', 'The HOST can specify tracing.', 'Observe a message’s path.', ['inspection']],
  ['host-conversion', host, 2, 'Conversion', 'The HOST can specify conversion.', 'Record the intended character conversion.', ['conversion']],
  ['host-recipient', host, 3, 'Destination IMP or HOST', 'The HOST can specify which kind of destination should receive the message.', 'Separate the network device from the destination computer.', ['reachability']],
  ['host-rfnm', host, 4, 'Send RFNM', 'The HOST list includes a request to send RFNM.', 'Compare this spelling with REFNM in the opposite-direction list.', ['inspection']],
  ['host-state', host, 5, 'HOST up or down', 'The HOST can specify its up/down condition.', 'Record which component is being described.', ['reachability']],
  ['host-sync', host, 6, 'Synchronization', 'The HOST list includes synchronization.', 'Ask what synchronization would require; the note gives no procedure.', ['inspection']],
  ['host-format', host, 7, 'Format Error Messages', 'The HOST list includes format-error messages.', 'Record the direction of an error report.', ['format']],
  ['host-clear', host, 8, 'Master Link Clear', 'The HOST list includes Master Link Clear.', 'Ask what is cleared; do not infer a reset sequence.', ['inspection']],
  ['host-status', host, 9, 'Status Requested', 'The HOST can request status.', 'Distinguish requesting status from receiving a report.', ['reachability', 'inspection']],
  ['imp-conversion', imp, 1, 'Conversion', 'The IMP can give its HOST information about conversion.', 'Compare the request and report directions.', ['conversion']],
  ['imp-refnm', imp, 2, 'REFNM Arrived', 'The IMP list uses the spelling REFNM Arrived.', 'The HOST list says RFNM; the text does not resolve the difference.', ['inspection']],
  ['imp-state', imp, 3, 'IMP up or down', 'The IMP can report its up/down condition.', 'Keep device condition separate from HOST condition.', ['reachability']],
  ['imp-sync', imp, 4, 'Synchronization', 'The IMP list includes synchronization (spelled Synchornization in the source).', 'The source does not give synchronization timing.', ['inspection']],
  ['imp-unresponsive', imp, 5, 'Called HOST not Responding', 'The IMP can report that the called HOST is not responding.', 'A nonresponse report alone does not identify its cause.', ['reachability']],
  ['imp-format', imp, 6, 'Format Error', 'The IMP can report a format error.', 'Record the observation without assuming a repair.', ['format']],
  ['imp-status', imp, 7, 'Status in IMP', 'The IMP can give its HOST status information.', 'Compare this with the HOST status request.', ['reachability', 'inspection']]
].map(([id, direction, item, title, fact, prompt, scenarios]) => Object.freeze({ id, direction, item, title, fact, prompt, scenarios: Object.freeze(scenarios) })));

export function searchTopics({ query = '', direction = 'all', scenario = 'all' } = {}) {
  if (typeof query !== 'string' || query.length > 200) throw new RangeError('Search must contain at most 200 characters.');
  if (!['all', host, imp].includes(direction)) throw new TypeError('Unknown direction.');
  if (!['all', 'reachability', 'conversion', 'format', 'inspection'].includes(scenario)) throw new TypeError('Unknown reading scenario.');
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return topics.filter(t => (direction === 'all' || t.direction === direction) &&
    (scenario === 'all' || t.scenarios.includes(scenario)) &&
    words.every(word => `${t.title} ${t.fact} ${t.prompt}`.toLowerCase().includes(word)));
}

export function worksheet(ids, notes = '') {
  if (!Array.isArray(ids) || ids.length > topics.length || new Set(ids).size !== ids.length || ids.some(id => !topics.some(t => t.id === id))) throw new TypeError('Select distinct known control topics.');
  if (typeof notes !== 'string' || notes.length > 4000) throw new RangeError('Notes must contain at most 4,000 characters.');
  const chosen = topics.filter(t => ids.includes(t.id));
  // Escape Markdown and HTML so notes remain literal observations in exported previews.
  const literal = notes.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/([\\`*_{}\[\]()#+.!|~\-])/g, '\\$1');
  return ['# RFC 6 — control reading worksheet', '',
    'Original educational worksheet. Source status: UNKNOWN (Legacy), April 1969. No protocol conformance or diagnostic result is implied.', '',
    'Source: https://www.rfc-editor.org/rfc/rfc6.txt',
    'Errata: https://www.rfc-editor.org/errata/rfc6', '',
    '## Selected source evidence', '',
    ...(chosen.length ? chosen.flatMap(t => [`- [ ] ${t.direction}, item ${t.item}: ${t.title}`, `  ${t.fact}`, `  Reading prompt (original): ${t.prompt}`]) : ['No source topics selected.']), '',
    '## Your observations (user supplied)', '',
    ...(literal ? literal.split(/\r?\n/).map(line => `> ${line}`) : ['No observations entered.']), '',
    '## Questions the RFC leaves open', '',
    '- What are the actual codes, field positions and message formats?',
    '- Which events cause each message, and in what sequence?',
    '- What timing or recovery rules apply?', '',
    'List numbers above locate source entries; they are not wire opcodes. Scenario groupings are original reading aids. The source uses both RFNM and REFNM; no correction is assumed.', ''
  ].join('\n');
}
