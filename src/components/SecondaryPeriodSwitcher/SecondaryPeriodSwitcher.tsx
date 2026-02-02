import { useDispatch } from "react-redux";

import { setActivePeriod } from "../../app/timelineSlice";
import { useTimelinePeriods } from "../../hooks/useTimelinePeriods";
import PeriodCounter from "./PeriodCounter";
import PeriodNavButtons from "./PeriodNavButtons";
import * as Style from "./SecondaryPeriodSwitcherThemes";

const SecondaryPeriodSwitcher = () => {
  const dispatch = useDispatch();
  const { periods, activePeriod, activeIndex } = useTimelinePeriods();

  if (!periods.length || !activePeriod) return null;

  return (
    <Style.Wrapper>
      <Style.LeftBlock>
        <PeriodCounter currentIndex={activeIndex} total={periods.length} />
        <PeriodNavButtons
          onPrev={() => dispatch(setActivePeriod(periods[activeIndex - 1].id))}
          onNext={() => dispatch(setActivePeriod(periods[activeIndex + 1].id))}
          isPrevDisabled={!activeIndex}
          isNextDisabled={activeIndex === periods.length - 1}
        />
      </Style.LeftBlock>
    </Style.Wrapper>
  );
};

export default SecondaryPeriodSwitcher;
