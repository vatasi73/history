import FadeAnimation from "../FadeAnimation";
import * as Style from "./DatePeriodThemes";

type Props = {
  width: number;
};

const DateLine = ({ width }: Props) => {
  const horizontalLine =
    width <= 900 ? (
      <FadeAnimation>
        <Style.Line />
      </FadeAnimation>
    ) : (
      <Style.Line />
    );

  return (
    <>
      {horizontalLine}
      {width > 900 && <Style.Line $vertical />}
    </>
  );
};

export default DateLine;
