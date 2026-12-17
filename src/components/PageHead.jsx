export default function PageHead({ title, text, children }) {
  return <div className="pHead"><div><h1>{title}</h1>{text && <p className="muted">{text}</p>}</div><div className="pActions">{children}</div></div>;
}
