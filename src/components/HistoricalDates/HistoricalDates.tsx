import * as Style from "./HistoricalDatesThemes";

import DatePeriod from "../DatePeriod/DatePeriod";
import DotsSwitcher from "../DotsSwitcher/DotsSwitcher";
import EventSlider from "../EventSlider/EventSlider";
import FadeAnimation from "../FadeAnimation";
import SecondaryPeriodSwitcher from "../SecondaryPeriodSwitcher/SecondaryPeriodSwitcher";
import TitleComponent from "../TitleComponent/TitleComponent";
import { useWindowWidth } from "../../hooks/useWindowWidth";

const HistoricalDates: React.FC = () => {
  const width = useWindowWidth();

  return (
    <Style.Container>
      <TitleComponent />
      <DatePeriod />
      <Style.BottomBlockWrapper>
        <Style.SwiperWrapper>
          <SecondaryPeriodSwitcher />
          {width <= 900 && (
            <Style.DotsSwitcherWrapper>
              <DotsSwitcher />
            </Style.DotsSwitcherWrapper>
          )}
        </Style.SwiperWrapper>
        <FadeAnimation>
          <EventSlider />
        </FadeAnimation>
      </Style.BottomBlockWrapper>
    </Style.Container>
  );
};

export default HistoricalDates;
