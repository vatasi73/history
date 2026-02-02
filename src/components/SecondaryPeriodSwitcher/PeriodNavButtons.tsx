import * as Style from "./PeriodNavButtonsThemes";

type Props = {
  onPrev: () => void;
  onNext: () => void;
  isPrevDisabled: boolean;
  isNextDisabled: boolean;
};

const PeriodNavButtons = ({
  onPrev,
  onNext,
  isPrevDisabled,
  isNextDisabled,
}: Props) => {
  return (
    <Style.ButtonWrapper>
      <Style.Button disabled={isPrevDisabled} onClick={onPrev}>
        <Style.ButtonSpan> ‹</Style.ButtonSpan>
      </Style.Button>
      <Style.Button disabled={isNextDisabled} onClick={onNext}>
        <Style.ButtonSpan>›</Style.ButtonSpan>
      </Style.Button>
    </Style.ButtonWrapper>
  );
};

export default PeriodNavButtons;
