import { ScraperWindow } from "@/lib/types/scraper";

interface Props {
  windows: ScraperWindow[];
  onChange: (windows: ScraperWindow[]) => void;
}

export function WindowsPanel({ windows, onChange }: Props) {
  const toggleWindow = (label: string) => {
    onChange(
      windows.map(w =>
        w.label === label
          ? { ...w, active: !w.active }
          : w
      )
    );
  };

  return (
    <div className="bg-white p-6 rounded-xl border shadow-sm">
      <h2 className="text-lg font-bold mb-4">📅 Booking Rules</h2>

      <div className="space-y-3">
        {windows.map(win => (
          <div
            key={win.label}
            className="flex justify-between p-3 bg-gray-50 rounded-lg"
          >
            <div>
              <p className="font-bold text-sm capitalize">
                {win.label.replace("_", " ")}
              </p>
              <p className="text-xs text-gray-500">
                {win.daysOut}D lead • {win.duration}D trip
              </p>
            </div>

            <input
              type="checkbox"
              checked={win.active}
              onChange={() => toggleWindow(win.label)}
              className="w-5 h-5 accent-orange-600"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
