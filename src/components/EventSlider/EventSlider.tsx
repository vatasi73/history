import React, { useCallback, useEffect, useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y } from "swiper/modules";
import type { SwiperOptions } from "swiper/types";
import "swiper/css";

import { useSelector } from "react-redux";
import { selectActivePeriod } from "../../app/timelineSlice";
import type { TimelineEvent } from "../../data/timelineDB";
import { useWindowWidth } from "../../hooks/useWindowWidth";
import EventSlideCard from "./EventSlideCard";
import * as Style from "./EventSliderThemes";

const swiperBreakpoints: SwiperOptions["breakpoints"] = {
  0: { slidesPerView: 1.5, spaceBetween: 16 },
  720: { slidesPerView: 2, spaceBetween: 20 },
  1024: { slidesPerView: 3, spaceBetween: 24 },
  1280: { slidesPerView: 4, spaceBetween: 28 },
};

const EventSlider: React.FC = () => {
  const width = useWindowWidth();

  const activePeriod = useSelector(selectActivePeriod);
  const swiperRef = useRef<SwiperType | null>(null);
  const [edges, setEdges] = useState<{ isBeginning: boolean; isEnd: boolean }>({
    isBeginning: true,
    isEnd: false,
  });

  const handleResize = useCallback(() => {
    swiperRef.current?.update();
  }, []);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [handleResize]);

  useEffect(() => {
    if (!swiperRef.current) return;

    swiperRef.current.slideTo(0, 0);
    setEdges({
      isBeginning: true,
      isEnd: swiperRef.current.isEnd,
    });
  }, [activePeriod?.id]);

  if (!activePeriod) return null;

  const events = activePeriod.events;

  return (
    <Style.SliderSection aria-label="Слайдер событий">
      <Style.SliderContent>
        {!edges.isBeginning && width > 900 && (
          <Style.NavButton $left onClick={() => swiperRef.current?.slidePrev()}>
            ‹
          </Style.NavButton>
        )}

        <Style.SwiperArea>
          <Swiper
            modules={[A11y]}
            breakpoints={swiperBreakpoints}
            breakpointsBase="container"
            resizeObserver
            updateOnWindowResize
            slidesPerView={1}
            spaceBetween={16}
            grabCursor
            touchRatio={1}
            resistance
            resistanceRatio={0.85}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              setEdges({
                isBeginning: swiper.isBeginning,
                isEnd: swiper.isEnd,
              });
            }}
            onReachBeginning={() =>
              setEdges((prev) => ({ ...prev, isBeginning: true }))
            }
            onReachEnd={() => setEdges((prev) => ({ ...prev, isEnd: true }))}
            onFromEdge={(swiper) =>
              setEdges({
                isBeginning: swiper.isBeginning,
                isEnd: swiper.isEnd,
              })
            }
            a11y={{
              prevSlideMessage: "Предыдущий слайд",
              nextSlideMessage: "Следующий слайд",
            }}
          >
            {events.map((event: TimelineEvent) => (
              <SwiperSlide key={event.id}>
                <EventSlideCard event={event} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Style.SwiperArea>

        {!edges.isEnd && width > 900 && (
          <Style.NavButton onClick={() => swiperRef.current?.slideNext()}>
            ›
          </Style.NavButton>
        )}
      </Style.SliderContent>
    </Style.SliderSection>
  );
};

export default EventSlider;
