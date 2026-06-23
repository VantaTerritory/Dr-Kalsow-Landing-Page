import { procedureGroups } from "@/lib/procedures-config";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Full grouped procedure catalog (Face / Breast / Body / For Men). Each item
 *  scrolls to the lead form — keeps visitors on the LP. */
export function ProcedureMenu() {
  const order: Array<keyof typeof procedureGroups> = ["face", "breast", "body", "men"];
  return (
    <section className="bg-aubergine section-py-lg" id="all-procedures">
      <div className="container">
        <div className="section-header">
          <Eyebrow ornament="diamond" dark>
            The Full Menu
          </Eyebrow>
          <h2 className="h-sec">
            Every procedure, <em>under one surgeon.</em>
          </h2>
        </div>

        <div className="proc-menu-grid">
          {order.map((key) => {
            const group = procedureGroups[key];
            return (
              <div className="proc-menu-col" key={key}>
                <h3 className="proc-menu-col-title">{group.title}</h3>
                <ul className="proc-menu-list">
                  {group.items.map((item) => (
                    <li key={item}>
                      <a href="#consult" className="proc-menu-link">
                        <span>{item}</span>
                        <span className="arrow" aria-hidden>
                          →
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
