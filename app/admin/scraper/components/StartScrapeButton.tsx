interface Props {
  isLoading: boolean;
  locationsCount: number;
  onClick: () => void;
}

export function StartScrapeButton({
  isLoading,
  locationsCount,
  onClick,
}: Props) {
  return (
    <div>
      <button
        disabled={isLoading || locationsCount === 0}
        onClick={onClick}
        className={`w-full py-4 rounded-xl font-bold text-lg text-white ${
          isLoading
            ? "bg-slate-400"
            : "bg-gradient-to-r from-orange-600 to-red-600"
        }`}
      >
        {isLoading
          ? "⚙️ RUNNING GLOBAL SCAN..."
          : `🚀 START MARKET SCAN (${locationsCount})`}
      </button>
    </div>
  );
}
