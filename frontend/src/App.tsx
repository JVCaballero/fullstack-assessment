import { useEffect, useState } from "react";
import type { Pokemon } from "./types";
import PokemonCard from "./PokemonCard";


function App() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  //   const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  useEffect(() => {
    fetch("http://localhost:3000/pokemons")
      .then((res)=> {
        console.log("Fetching pokemons succeedd...????");
        console.log(res);
        if (!res.ok) {
          throw new Error(`Error fetching pokemons: ${res.statusText}`);
        }
        return res.json();
      })
      .then((data: Pokemon[]) => setPokemons(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = pokemons.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div>Loading Pokémon…</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Pokémon</h1>
      <div className="flex justify-center mb-12"
        style={{ marginBottom: "3rem", display: "flex", justifyContent: "center" }}
      >
        <input
          style={{
            padding: "0.1rem 1rem",
            width: "500px",
            height: "48px",
            borderRadius: "999px",
            border: "1px solid #ccc",
            color: "#6b7280",
            boxShadow: "0 1px 2px rgba(0,0,0,0.05)"
          }}
          placeholder="Search Pokémon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem" }}>
        {filtered.map(p => (
          <PokemonCard key={p.id} pokemon={p} />
        ))}
      </div>
    </div>
  );
}
export default App;
