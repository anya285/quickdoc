import { ALL_BACKDROP_FLAGS, CountryFlag } from './CountryFlag';

export function FlagBackdrop() {
  const tiles = [...ALL_BACKDROP_FLAGS, ...ALL_BACKDROP_FLAGS];
  return (
    <div className="flag-backdrop" aria-hidden="true">
      <div className="flag-backdrop-grid">
        {tiles.map((code, i) => (
          <div key={`${code}-${i}`} className="flag-tile">
            <CountryFlag code={code} />
          </div>
        ))}
      </div>
    </div>
  );
}
