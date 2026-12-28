const figure = document.getElementById('courtyard-ledger');
const slider = document.getElementById('ledger-time');
const number = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 });
const fields = [['infiltration', 'Infiltrated'], ['storage', 'On the surface'], ['discharge', 'Left via outlet']];
const create = tag => document.createElement(tag);

function render(runs) {
  const minute = Number(slider.value);
  document.getElementById('ledger-minute').textContent = `${minute} min`;
  document.getElementById('ledger-runs').replaceChildren(...runs.map(run => {
    const point = run.series[minute];
    const row = create('div');
    row.className = 'ledger-row';
    const label = create('strong');
    label.textContent = run.label;
    const bars = create('div');
    bars.className = 'ledger-bars';
    bars.setAttribute('aria-hidden', 'true');
    const legend = create('dl');
    legend.className = 'ledger-values';
    for (const [key, name] of fields) {
      const bar = create('span');
      bar.className = key;
      bar.style.width = `${(point[key] / 345.6) * 100}%`;
      bars.append(bar);
      const item = create('div');
      const term = create('dt');
      const value = create('dd');
      term.textContent = name;
      value.textContent = `${number.format(point[key])} m³`;
      item.append(term, value);
      legend.append(item);
    }
    row.append(label, bars, legend);
    return row;
  }));
}

try {
  const response = await fetch('/assets/courtyard-series.json');
  if (!response.ok) throw new Error('Ledger data unavailable.');
  const runs = await response.json();
  render(runs);
  slider.addEventListener('input', () => render(runs));
  figure.hidden = false;
} catch {
  // The comparison table above remains available if the enhancement fails.
}
