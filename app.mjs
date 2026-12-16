import { searchTopics, worksheet } from './core.mjs';
import './share.mjs';
const $ = id => document.getElementById(id);
const selected = new Set();
let shown = [], report = '';
function renderReport() {
  try {
    report = worksheet([...selected], $('notes').value);
    $('error').textContent = ''; $('worksheet').textContent = report;
    const hidden = [...selected].filter(id => !shown.some(t => t.id === id)).length;
    $('status').textContent = `${selected.size} topics selected${hidden ? `; ${hidden} hidden by current filters` : ''}. All selected topics appear in the export.`;
    $('download').disabled = false;
  } catch (error) {
    report = ''; $('error').textContent = error.message; $('worksheet').textContent = '';
    $('status').textContent = 'Correct the input to rebuild the worksheet.'; $('download').disabled = true;
  }
}
function renderTopics() {
  try {
    shown = searchTopics({ query: $('query').value, direction: $('direction').value, scenario: $('scenario').value });
    $('matches').textContent = `${shown.length} of 16 source topics shown. Scenario groupings are original reading aids.`;
    $('topics').replaceChildren(...shown.map(topic => {
      const row = document.createElement('div'); row.className = 'topic';
      const input = document.createElement('input'); input.type = 'checkbox'; input.id = topic.id; input.checked = selected.has(topic.id);
      input.addEventListener('change', () => { if (input.checked) selected.add(topic.id); else selected.delete(topic.id); renderReport(); });
      const label = document.createElement('label'); label.htmlFor = topic.id;
      const direction = document.createElement('span'); direction.className = 'direction'; direction.textContent = `${topic.direction} · source item ${topic.item}`;
      const title = document.createElement('span'); title.style.display = 'block'; title.textContent = topic.title;
      const fact = document.createElement('small'); fact.textContent = topic.fact;
      const prompt = document.createElement('small'); prompt.textContent = `Reading prompt (original): ${topic.prompt}`;
      label.append(direction, title, fact, prompt); row.append(input, label); return row;
    }));
    if (!shown.length) { const p = document.createElement('p'); p.textContent = 'No matching topics. Clear the search or choose another filter.'; $('topics').append(p); }
    renderReport();
  } catch (error) { $('error').textContent = error.message; $('topics').replaceChildren(); }
}
for (const id of ['query', 'direction', 'scenario']) $(id).addEventListener('input', renderTopics);
$('notes').addEventListener('input', renderReport);
$('clear').addEventListener('click', () => { selected.clear(); renderTopics(); });
$('example').addEventListener('click', () => {
  selected.clear(); selected.add('host-status'); selected.add('imp-unresponsive');
  $('query').value = ''; $('direction').value = 'all'; $('scenario').value = 'reachability';
  $('notes').value = 'Example observation: a status request was made and the called HOST was reported unresponsive. The note does not specify a waiting time.'; renderTopics();
});
$('download').addEventListener('click', () => {
  if (!report) return;
  const url = URL.createObjectURL(new Blob([report], { type: 'text/markdown;charset=utf-8' }));
  const link = document.createElement('a'); link.href = url; link.download = 'rfc-0006-control-worksheet.md'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
});
renderTopics();
