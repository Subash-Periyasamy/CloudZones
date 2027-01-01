import { youtube } from "@/lib/site";
import Reveal from "../Reveal";
import YouTubeIcon from "../YouTubeIcon";

export default function YouTube() {
  return (
    <section className="band" id="youtube">
      <Reveal className="wrap">
        <div className="channel" data-reveal>
          <YouTubeIcon />
          <div>
            <h2>{youtube.name} on YouTube</h2>
            <p className="role">
              {youtube.handle} · {youtube.videos} videos
            </p>
            <p className="lead">{youtube.text}</p>
            <ul aria-label="Topics on the channel">
              {youtube.topics.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <a className="button primary" href={youtube.channel} target="_blank" rel="noopener noreferrer">
            Visit Our Channel
            <span className="sr-only"> on YouTube, opens in a new tab</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
