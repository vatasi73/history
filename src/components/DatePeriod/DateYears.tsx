import type { RefObject } from "react";
import PeriodSwitcher from "../PeriodSwitcher/PeriodSwitcher";
import * as Style from "./DateYearsThemes";

type Props = {
  fromRef: RefObject<HTMLSpanElement | null>;
  toRef: RefObject<HTMLSpanElement | null>;
};

const DateYears = ({ fromRef, toRef }: Props) => {
  return (
    <>
      <Style.FromYearBlock>
        <Style.FromYear ref={fromRef} />
        <PeriodSwitcher />
      </Style.FromYearBlock>
      <Style.ToYear ref={toRef} />
    </>
  );
};

export default DateYears;
