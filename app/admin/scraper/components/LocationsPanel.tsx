import { useState } from "react";

interface Props {
  locations: string[];
  onChange: (locations: string[]) => void;
}

export function LocationsPanel({ locations, onChange }: Props) {
  const [input, setInput] = useState("");

  const addLocation = () => {
    const parsed = input
      .split(",")
      .map(l => l.trim())
      .filter(l => l && !locations.includes(l));

    if (parsed.length) {
      onChange([...locations, ...parsed]);
    }
    setInput("");
  };

  return (
    <div className="bg-white p-6 rounded-xl border shadow-sm">
      <h2 className="text-lg font-bold mb-4">📍 Target Locations</h2>

      <div className="flex gap-2 mb-4">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addLocation()}
          className="flex-1 border p-2 rounded-lg"
          placeholder="e.g. LAX Airport"
        />
        <button
          onClick={addLocation}
          className="bg-gray-800 text-white px-4 rounded-lg"
        >
          +
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {locations.map(loc => (
          <span
            key={loc}
            className="bg-orange-50 px-3 py-1 rounded-lg flex items-center gap-2 text-sm"
          >
            {loc}
            <button
              onClick={() =>
                onChange(locations.filter(l => l !== loc))
              }
              className="font-bold hover:text-red-600"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
