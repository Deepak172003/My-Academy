import { Link } from "react-router-dom";
import { inr } from "./Ui.jsx";
import Icon from "./Icons.jsx";
import { CATS } from "../lib/plans.js";
import { assetUrl } from "../lib/assetUrl.js";

const enrol = (p) => `/admissions?plan=${p.id}#apply`;

export default function FeeTable({ plans }) {
  return (
    <div className="card scroll feeTable">
      <table>
        <thead>
          <tr>
            <th>Program</th>
            <th>Class</th>
            <th>Duration</th>
            <th>Batch timing</th>
            <th>Fee</th>
            <th>
              <span className="sr">Pay</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {CATS.map(([id, label]) => [
            <tr key={id} className="grp">
              <td colSpan="6">{label}</td>
            </tr>,
            ...plans
              .filter((p) => p.category === id)
              .map((p) => (
                <tr key={p.id}>
                  <td>
                    <b>{p.name}</b>
                  </td>
                  <td>{p.level}</td>
                  <td>{p.duration}</td>
                  <td>{p.batch}</td>
                  <td>
                    <b>{inr(p.fee)}</b>
                  </td>
                  <td>
                    <Link className="btn sm" to={enrol(p)}>
                      Pay now
                    </Link>
                  </td>
                </tr>
              )),
          ])}
        </tbody>
      </table>
    </div>
  );
}
const BROCHURES = [
  ["IIT-JEE", "MyAcademy-IIT-JEE-Brochure"],
  ["Foundation (8 to 10)", "MyAcademy-Foundation-Class-8-10-Brochure"],
  ["Boards", "MyAcademy-Board-Preparation-Brochure"],
];

export function FeeExtras() {
  return (
    <>
      <div className="card broRow">
        <div>
          <h3>Download the brochures</h3>
          <p className="muted">
            Fees, batch timings, scholarship and admission steps for each
            program.
          </p>
        </div>
        <div className="broBtns">
          {BROCHURES.map(([l, f]) => (
            <a
              key={f}
              className="btn ghost sm"
              href={assetUrl(`/brochures/${f}.pdf`)}
              target="_blank"
              rel="noopener noreferrer"
              download
            >
              {l}
            </a>
          ))}
        </div>
      </div>
      <div className="grid payInfo">
        <div className="card">
          <span className="piIc">
            <Icon name="paper" size={24} />
          </span>
          <h3>Pay in instalments</h3>
          <p className="muted">
            Pay about 40% at admission and the rest in two parts during the
            year.
          </p>
        </div>
        <div className="card">
          <span className="piIc">
            <Icon name="badge" size={24} />
          </span>
          <h3>Scholarship test (MARC)</h3>
          <p className="muted">
            Score well in the admission test and save up to 100% of the fee.
          </p>
          <a href="#scholarship">See the scholarship exam →</a>
        </div>
        <div className="card">
          <span className="piIc">
            <Icon name="check" size={24} />
          </span>
          <h3>Safe online payment</h3>
          <p className="muted">
            Pay by UPI, card or net banking and get your receipt right away.
          </p>
        </div>
      </div>
    </>
  );
}
