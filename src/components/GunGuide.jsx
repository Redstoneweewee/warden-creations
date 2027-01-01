import { Fragment, useState } from "react";
import Clip from "./Clip";
import Img from "./Img";
import { guns, materials, statNames } from "../data/guns";

const ART = `${import.meta.env.BASE_URL}img/arsenal/`;

// The add-on's own gun guide from the Firearms Workbench, on the page: pick a gun to see it fire, its stats, and what
// it takes to craft (data/guns.js).
export default function GunGuide() {
  const [gun, setGun] = useState(guns[0]);

  return (
    <div className="guide">
      <div className="guide-list" role="group" aria-label="Pick a gun">
        {guns.map((g, i) => (
          <Fragment key={g.key}>
            {g.type !== guns[i - 1]?.type && <span>{g.type}s</span>}
            <button type="button" aria-pressed={g === gun} onClick={() => setGun(g)}>
              <Img src={`${ART}gun-${g.key}.webp`} alt="" />
              {g.name}
            </button>
          </Fragment>
        ))}
      </div>

      <div className="guide-gun">
        {/* key: a new picture per gun, so the last gun's clip doesn't stay up while this one loads */}
        <Clip key={gun.key} name={`gun-${gun.key}`} alt={`Aiming and firing the ${gun.name}`} sizes="(max-width: 900px) 100vw, 720px" />
        <div className="guide-name" aria-live="polite">
          <h3 className="h3">{gun.name}</h3>
          <p><b>{gun.type}.</b> {gun.note}</p>
        </div>
        <ul className="guide-stats" aria-label={`${gun.name} stats, out of 5`}>
          {statNames.map((name, i) => (
            <li key={name}>
              <i style={{ "--icon": i }} />
              <span>{name}</span>
              <span className="blocks" role="img" aria-label={`${gun.stats[i]} of 5`} data-level={gun.stats[i]}>
                {[1, 2, 3, 4, 5].map((n) => <i key={n} data-on={n <= gun.stats[i] || undefined} />)}
              </span>
            </li>
          ))}
        </ul>
        <h4>To craft it</h4>
        <ul className="guide-needs">
          {gun.needs.map(([item, amount]) => (
            <li key={item}>
              <Img src={`${ART}item-${item}.webp`} alt="" />
              <span><b>{amount}</b> {materials[item][amount === 1 ? 0 : 1]}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
