export default function Rows({ data }) {
  return <ul className="rows">{data.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ul>
}
