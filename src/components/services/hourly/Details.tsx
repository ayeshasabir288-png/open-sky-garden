import { comparison } from "./content";
import styles from "./Hourly.module.css";
const types = ["Hourly taxi hire", "Airport taxi", "City-to-City Taxi"];
export function Comparison() {
  return (
    <section className={styles["wrap"]}>
      <h2 className={styles["title"]}>Hourly Taxi Hire vs Point-to-Point Taxi</h2>
      <p className="mx-auto mb-8 max-w-3xl text-center leading-7">
        If you only need a ride from arrivals to your hotel, request a point-to-point fare. If you
        need the driver again after check-in, lunch and a client visit, compare the total for
        separate rides with one hourly quote.
      </p>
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
          Airport Taxi Service
        </a>{" "}
        and{" "}
        <a className={styles["link"]} href="/services/city-to-city-taxi/">
          City-to-City Taxi
        </a>
        .
      </p>
    </section>
  );
}
