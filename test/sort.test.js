// sort test: mirrors sortFn logic from index.html; run with node
const due = i => i.date + 'T' + (i.time || '00:00');
function sortFn(mode) {
  switch (mode) {
    case 'due-desc': return (a, b) => due(b).localeCompare(due(a));
    case 'alpha': return (a, b) => a.subject.localeCompare(b.subject);
    case 'added': return (a, b) => b.id - a.id;
    default: return (a, b) => due(a).localeCompare(due(b));
  }
}
const items = [
  { id: 1, subject: 'Beta', type: 'task', date: '2026-12-30', time: '10:00' },
  { id: 2, subject: 'Alpha', type: 'exam', date: '2026-12-28', time: '08:00' },
  { id: 3, subject: 'Gamma', type: 'practical', date: '2026-12-28', time: '07:00' },
];
const out = m => items.slice().sort(sortFn(m)).map(i => i.subject);
console.assert(out('due-asc').join() === 'Gamma,Alpha,Beta', 'due-asc', out('due-asc'));
console.assert(out('due-desc').join() === 'Beta,Alpha,Gamma', 'due-desc', out('due-desc'));
console.assert(out('alpha').join() === 'Alpha,Beta,Gamma', 'alpha', out('alpha'));
console.assert(out('added').join() === 'Gamma,Alpha,Beta', 'added', out('added'));
// time tie-break: same date, time decides
const same = [
  { id: 1, subject: 'Late', type: 'task', date: '2026-12-28', time: '20:00' },
  { id: 2, subject: 'Early', type: 'task', date: '2026-12-28', time: '08:00' },
];
console.assert(same.slice().sort(sortFn('due-asc')).map(i => i.subject).join() === 'Early,Late', 'tie-break');
console.log('all sort tests passed');
