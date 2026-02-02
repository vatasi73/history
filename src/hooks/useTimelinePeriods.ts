import { useSelector } from "react-redux";
import { selectPeriods, selectActivePeriod } from "../app/timelineSlice";
import type { Period } from "../data/timelineDB";

export function useTimelinePeriods(): {
  periods: Period[];
  activePeriod: Period | undefined;
  activeIndex: number;
} {
  const periods = useSelector(selectPeriods);
  const activePeriod = useSelector(selectActivePeriod);
  const activeIndex = periods.findIndex(
    (p: Period) => p.id === activePeriod?.id,
  );
  return { periods, activePeriod, activeIndex };
}
