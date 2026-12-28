import { comparison, cities } from "./content";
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
export function Credits() {
  return (
    <details className="mx-auto max-w-6xl px-6 py-7 text-sm leading-7">
      <summary className="cursor-pointer font-semibold">Photography credits</summary>
      <p className="my-3">
        The hotel, planning, shopping, sightseeing, corporate and family scenes are AI illustrations
        created with OpenAI for Europe Airport Taxi. The business and wedding scenes are cropped
        Lovable AI illustrations from our{" "}
        <a className={styles["link"]} href="/services/">
          Services directory
        </a>
        . These scenes and fleet examples are illustrative and do not identify actual staff,
        passengers or guaranteed vehicles.
      </p>
      <p>
        City photographs from Wikimedia Commons, cropped or resized for WebP display under the
        licences below.
      </p>
      <ul>
        {(
          [
            ...cities,
            [
              "London at night",
              "",
              "",
              "",
              "Westminster Bridge and Big Ben",
              "William Warby",
              "by/2.0",
              "Westminster_Bridge_and_Big_Ben_in_London.jpg",
            ],
          ] as const
        ).map(([name, , , , alt, author, licence, file]) => (
          <li key={name}>
            <a className={styles["link"]} href={"https://commons.wikimedia.org/wiki/File:" + file}>
              {alt}
            </a>{" "}
            — {author} ·{" "}
            <a
              className={styles["link"]}
              href={"https://creativecommons.org/licenses/" + licence + "/"}
            >
              CC {licence.toUpperCase().replace("/", " ")}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
