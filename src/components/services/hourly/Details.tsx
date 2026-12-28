import { comparison } from "./content";
import styles from "./Hourly.module.css";
const types = ["Hourly chauffeur hire", "Airport transfer", "City-to-city transfer"];
export function Comparison() {
  return (
    <section className={styles["wrap"]}>
      <h2 className={styles["title"]}>Hourly Chauffeur Hire or a Private Transfer?</h2>
      <table className={styles["table"]}>
        <thead>
          <tr>
            {["Compare", ...types].map((t) => (
              <th key={t} scope="col">
                {t}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.map(([name, ...values]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {values.map((v, i) => (
                <td key={v}>
                  <span aria-hidden className="mb-1 block font-semibold text-primary md:hidden">
                    {types[i]}
                  </span>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-6 text-center">
        Confirm actual charges and service conditions before booking. For a single journey, compare{" "}
        <a className={styles["link"]} href="/airports/">
          airport transfers
        </a>{" "}
        and{" "}
        <a className={styles["link"]} href="/services/city-to-city-transfers/">
          City-to-City Transfers
        </a>
        .
      </p>
    </section>
  );
}
