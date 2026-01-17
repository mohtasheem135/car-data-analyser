import { ScraperSegment } from "@/lib/types/scraper";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Props {
  segments: ScraperSegment[];
}

export function SegmentList({ segments }: Props) {
  // Group segments by location
  const segmentsByLocation = segments.reduce<Record<string, ScraperSegment[]>>(
    (acc, segment) => {
      acc[segment.location] ||= [];
      acc[segment.location].push(segment);
      return acc;
    },
    {}
  );

  return (
    <section>
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
        📍 Performance by Location ({Object.keys(segmentsByLocation).length})
      </h2>

      <Accordion
        type="multiple"
        className="space-y-3"
      >
        {Object.entries(segmentsByLocation).map(
          ([location, locationSegments]) => {
            const totalForLocation = locationSegments.reduce(
              (acc, s) => acc + s.count,
              0
            );

            return (
              <AccordionItem
                key={location}
                value={location}
                className="border rounded-xl bg-white shadow-sm"
              >
                <AccordionTrigger className="px-4 py-3 hover:no-underline">
                  <div className="flex w-full items-center justify-between">
                    <div className="text-left">
                      <p className="text-sm font-bold text-slate-900">
                        {location}
                      </p>
                      <p className="text-[10px] uppercase text-gray-400 font-bold">
                        {locationSegments.length} windows
                      </p>
                    </div>

                    <div className="text-right mr-4">
                      <p className="text-xl font-black text-slate-900">
                        {totalForLocation}
                      </p>
                      <p className="text-[9px] uppercase text-gray-400 font-bold">
                        Cars
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="px-4 pb-4">
                  <div className="space-y-2">
                    {locationSegments.map((seg, i) => (
                      <div
                        key={i}
                        className="flex justify-between items-center rounded-lg border bg-gray-50 px-3 py-2"
                      >
                        <div>
                          <p className="text-xs font-bold capitalize text-slate-800">
                            {seg.window.replace("_", " ")}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-black text-slate-900">
                            {seg.count}
                          </p>
                          <p className="text-[9px] uppercase text-gray-400 font-bold">
                            Cars
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          }
        )}
      </Accordion>
    </section>
  );
}
