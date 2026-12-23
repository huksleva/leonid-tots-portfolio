import FlapText from "./FlapText";

type Props = {
  image: { src: string; alt: string; width: number; height: number };
  title: string;
  /** Second line on the flaps: a season, a date or a rank. */
  subtitle?: string;
  detail: string;
  /** Milliseconds before the text starts to flip. */
  delay: number;
};

/** A photo of an award with its caption; goes inside a list. */
export default function PhotoCard({ image, title, subtitle, detail, delay }: Props) {
  return (
    <li className="sport-cup">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export serves photos as they are. */}
      <img src={image.src} alt={image.alt} width={image.width} height={image.height} className="sport-cup-photo" />
      <div className="sport-cup-text">
        <h2>
          <FlapText text={title.toUpperCase()} delay={delay} />
        </h2>
        {subtitle && (
          <p>
            <FlapText text={subtitle.toUpperCase()} delay={delay} />
          </p>
        )}
        <p className="sport-cup-detail">{detail}</p>
      </div>
    </li>
  );
}
