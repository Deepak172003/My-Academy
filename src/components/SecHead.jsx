export default function SecHead({ title, text }) {
  return <div className="secHead"><div><h2>{title}</h2>{text && <p className="muted">{text}</p>}</div></div>;
}
