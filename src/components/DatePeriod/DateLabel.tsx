import FadeAnimation from "../FadeAnimation";
import * as Style from "./DateLabelThemes";

type Props = {
  theme: string | undefined;
  visible: boolean;
};

const DateLabel = ({ theme, visible }: Props) => {
  return (
    <FadeAnimation>
      {visible && <Style.ThemeLabel>{theme ?? ""}</Style.ThemeLabel>}
    </FadeAnimation>
  );
};

export default DateLabel;
