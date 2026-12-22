import { sportCups } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import FlapText from "./FlapText";

const CARD_STAGGER = 100;

export default function CupGallery() {
  const { tr } = useLang();
  const { season: seasonLabel, items } = tr.sport.cups;

  return (
    <ul className="sport-cups">
      {sportCups.map(({ id, team, season, image }, index) => {
        const { detail, alt } = items[id];
        const delay = index * CARD_STAGGER;
        return (
          <li key={id} className="sport-cup">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export serves photos as they are. */}
            <img src={image} alt={alt} width={1200} height={1500} className="sport-cup-photo" />
            <div className="sport-cup-text">
              <h2>
                <FlapText text={tr.sport.teams.items[team].name.toUpperCase()} delay={delay} />
              </h2>
              {season && (
                <p>
                  <FlapText text={`${seasonLabel} ${season.from}–${season.to}`.toUpperCase()} delay={delay} />
                </p>
              )}
              <p className="sport-cup-detail">{detail}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
