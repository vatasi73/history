import type { TimelineEvent } from "../../data/timelineDB";
import * as Style from "./EventSlideCardThemes";

type Props = {
  event: TimelineEvent;
};

const EventSlideCard = ({ event }: Props) => {
  return (
    <Style.SlideWrapper>
      <Style.SlideCard>
        <Style.SlideCardYear>{event.date}</Style.SlideCardYear>
        <Style.SlideCardTitle>{event.title}</Style.SlideCardTitle>
      </Style.SlideCard>
    </Style.SlideWrapper>
  );
};

export default EventSlideCard;
