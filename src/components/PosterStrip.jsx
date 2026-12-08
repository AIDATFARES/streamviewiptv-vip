import Image from 'next/image';

const posters = [
  ['sv-poster-01', 'Poster of a crime drama about a feud between two men'],
  ['sv-poster-02', 'Poster of a horror film about a haunted ice cream truck'],
  ['sv-poster-03', 'Poster of a political thriller with two men in suits'],
  ['sv-poster-04', 'Poster of a series about a park ranger in a wide-brimmed hat'],
  ['sv-poster-05', 'Poster of an action film with a man on a storm-lashed ship'],
  ['sv-poster-06', 'Poster of a teen adventure series on a sunlit beach'],
  ['sv-poster-07', 'Poster of a superhero film with a hero crouched on a rooftop'],
  ['sv-poster-08', 'Poster of a romance drama with a couple at sunset'],
  ['sv-poster-09', 'Poster of an animated anime feature in bright colours'],
  ['sv-poster-10', 'Poster of a horror film with a dark red title'],
  ['sv-poster-11', 'Poster of a mystery film with a family at a window'],
  ['sv-poster-12', 'Poster of a series about a man standing before a yellow haze'],
  ['sv-poster-13', 'Poster of a fantasy series with a crowned queen'],
  ['sv-poster-14', 'Poster of a series about a green-lit sci-fi duo'],
];

/** Slow, sideways-moving strip of VOD posters. Pauses on hover, stays still (scrollable) under reduced motion. */
export default function PosterStrip() {
  const row = (suffix, hidden) => (
    <ul className="posters__row" aria-hidden={hidden ? 'true' : undefined} key={suffix}>
      {posters.map(([name, alt]) => (
        <li key={name} className="posters__item">
          <Image src={`/images/posters/${name}.webp`} alt={hidden ? '' : alt} width={180} height={270} sizes="180px" loading="lazy" unoptimized />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="posters" role="region" aria-label="Movie and series posters from the VOD library">
      <div className="posters__track">
        {row('a', false)}
        {row('b', true)}
      </div>
    </div>
  );
}
