import * as Style from "./PeriodCounterThemes";

type Props = {
  currentIndex: number;
  total: number;
};

const PeriodCounter = ({ currentIndex, total }: Props) => {
  const current = String(currentIndex + 1).padStart(2, "0");
  const totalStr = String(total).padStart(2, "0");
  return <Style.Counter>{`${current}/${totalStr}`}</Style.Counter>;
};

export default PeriodCounter;
