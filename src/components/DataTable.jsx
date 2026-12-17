export const Chip = ({ tone = 'grey', children }) => <span className={`pill2 ${tone}`}>{children}</span>;

// cols: [{ key, label, render?(row) }]
export default function DataTable({ cols, rows, empty = 'Nothing here yet.' }) {
  return (
    <div className="card scroll dtable">
      <table>
        <thead><tr>{cols.map((c) => <th key={c.key}>{c.label}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r.id}>{cols.map((c) => <td key={c.key}>{c.render ? c.render(r) : r[c.key]}</td>)}</tr>)}</tbody>
      </table>
      {!rows.length && <p className="muted pad">{empty}</p>}
    </div>
  );
}
