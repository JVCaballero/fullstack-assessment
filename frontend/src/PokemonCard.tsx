import type { Pokemon } from "./types";

export default function PokemonCard({ pokemon }: { pokemon: Pokemon }) {
  const { name, hp, image_url, element, abilities } = pokemon;

  return (
    <div style={{
      border: `3px solid ${element.color}`,
      borderRadius: "12px",
      padding: "1rem",
      background: "#fff",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
    }}>
      <img 
        src={image_url}
        alt={name}
        style={{
          width: "100%",
          height: "160px",
          objectFit: "contain"
        }}
      />
      <h2>{name}</h2>
      <p>
        <strong>Type:</strong> {element.name} • <strong>HP:</strong> {hp}
      </p>
      <div>
        <strong>Abilities:</strong>
        <ul>
          {abilities.map((a) => (
            <li key={a.id}>
              <strong>{a.name}:</strong> {a.description} ({a.power})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
