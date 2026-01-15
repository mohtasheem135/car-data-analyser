import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Info } from "lucide-react"; // Install lucide-react if not present

export const InsightCards = ({ insights }: { insights: any }) => {
  if (!insights) return null;

  const definitions = {
    occupancy: {
      title: "Estimated Occupancy",
      content: "Calculated by tracking 'missing' segments. If the car was expected in a scan but didn't appear, we assume it was booked by a customer."
    },
    elasticity: {
      title: "Price Elasticity",
      content: "The percentage difference between the 'Last Minute' price and the 'Planner' price. A negative value suggests the host is discounting to attract late bookings."
    },
    volatility: {
      title: "Price Volatility",
      content: "The variance between the lowest and highest price recorded for this vehicle. High volatility indicates frequent manual price adjustments."
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      <StatCard 
        label="Est. Occupancy" 
        value={`${insights.occupancyRate.toFixed(0)}%`} 
        subText={insights.isHighDemand ? 'HIGH DEMAND' : 'STABLE'}
        highlight={insights.isHighDemand}
        info={definitions.occupancy}
      />
      <StatCard 
        label="Price Elasticity" 
        value={`${insights.priceElasticity > 0 ? '+' : ''}${insights.priceElasticity.toFixed(1)}%`} 
        subText="vs Planner Window"
        isNegative={insights.priceElasticity < 0}
        info={definitions.elasticity}
      />
      <StatCard 
        label="Market Volatility" 
        value={`${insights.volatility.toFixed(0)}%`} 
        subText="Price Swing Range"
        info={definitions.volatility}
      />
    </div>
  );
};

const StatCard = ({ label, value, subText, highlight, isNegative, info }: any) => (
  <div className={`p-6 rounded-3xl border relative group transition-all ${
    highlight ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20' : 'bg-white border-slate-200 shadow-sm'
  }`}>
    <div className="flex justify-between items-start mb-2">
      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{label}</p>
      
      <Popover>
        <PopoverTrigger asChild>
          <button className="text-slate-400 hover:text-blue-500 transition-colors">
            <Info size={14} strokeWidth={3} />
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-64 rounded-2xl p-4 shadow-2xl border-slate-100">
          <p className="font-black text-xs uppercase mb-1 text-slate-900">{info.title}</p>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            {info.content}
          </p>
        </PopoverContent>
      </Popover>
    </div>

    <div className="flex items-end gap-2">
      <span className={`text-4xl font-black tracking-tighter ${isNegative ? 'text-emerald-500' : ''}`}>
        {value}
      </span>
      <span className={`text-[10px] font-bold mb-1 uppercase ${highlight ? 'text-slate-400' : 'text-slate-500'}`}>
        {subText}
      </span>
    </div>
  </div>
);