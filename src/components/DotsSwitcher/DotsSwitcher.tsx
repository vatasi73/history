import { useDispatch } from "react-redux";

import { setActivePeriod } from "../../app/timelineSlice";
import type { Period } from "../../data/timelineDB";
import { useTimelinePeriods } from "../../hooks/useTimelinePeriods";
import * as Style from "./DotsSwitcherThemes";

const DotsSwitcher = () => {
  const dispatch = useDispatch();
  const { periods, activePeriod, activeIndex } = useTimelinePeriods();

  if (!periods.length || !activePeriod) return null;

  return (
    <Style.Wrapper>
      {periods.map((period: Period, i: number) => (
        <Style.Dot
          key={period.id}
          $isActive={i === activeIndex}
          onClick={() => dispatch(setActivePeriod(period.id))}
          aria-label={`Период ${i + 1}`}
        />
      ))}
    </Style.Wrapper>
  );
};

export default DotsSwitcher;
