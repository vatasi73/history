import type { Period } from "../../data/timelineDB";
import FadeAnimation from "../FadeAnimation";
import * as Style from "./PeriodCirclePointThemes";

type Props = {
  period: Period;
  index: number;
  isActive: boolean;
  activeIndex: number;
  rotationDeg: number;
  showThemeLabel: boolean;
  x: number;
  y: number;
  onSelect: () => void;
};

const PeriodCirclePoint = ({
  period,
  index,
  isActive,
  activeIndex,
  rotationDeg,
  showThemeLabel,
  x,
  y,
  onSelect,
}: Props) => {
  return (
    <Style.Point
      $x={x}
      $y={y}
      $isActive={isActive}
      data-active={isActive}
      onClick={onSelect}
      aria-label={`Период ${period.from} – ${period.to}`}
      aria-pressed={isActive}
    >
      {isActive && (
        <Style.PointContent $rotationDeg={rotationDeg}>
          <Style.PointCircle $isActive>
            {activeIndex >= 0 ? activeIndex + 1 : ""}
          </Style.PointCircle>
          <FadeAnimation>
            {isActive && (
              <Style.PointLabel $visible={showThemeLabel}>
                {period.theme ?? ""}
              </Style.PointLabel>
            )}
          </FadeAnimation>
        </Style.PointContent>
      )}
      {!isActive && (
        <Style.PointContent $rotationDeg={rotationDeg}>
          <Style.PointCircle $isActive={false}>{index + 1}</Style.PointCircle>
        </Style.PointContent>
      )}
    </Style.Point>
  );
};

export default PeriodCirclePoint;
