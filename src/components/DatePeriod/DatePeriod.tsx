import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { gsap } from "gsap";
import { selectActivePeriod } from "../../app/timelineSlice";
import { useWindowWidth } from "../../hooks/useWindowWidth";

import * as Style from "./DatePeriodThemes";
import DateLine from "./DateLine";
import DateLabel from "./DateLabel";
import DateYears from "./DateYears";

const DatePeriod = () => {
  const width = useWindowWidth();

  const activePeriod = useSelector(selectActivePeriod);

  const isFirstRender = useRef(true);
  const fromRef = useRef<HTMLSpanElement>(null);
  const toRef = useRef<HTMLSpanElement>(null);

  const fromValue = useRef({ value: 0 });
  const toValue = useRef({ value: 0 });

  useEffect(() => {
    if (!activePeriod || !fromRef.current || !toRef.current) return;

    if (isFirstRender.current) {
      fromValue.current.value = activePeriod.from;
      toValue.current.value = activePeriod.to;

      fromRef.current.textContent = String(activePeriod.from);
      toRef.current.textContent = String(activePeriod.to);

      isFirstRender.current = false;
      return;
    }

    const diff = Math.max(
      Math.abs(activePeriod.from - fromValue.current.value),
      Math.abs(activePeriod.to - toValue.current.value),
    );

    const duration = gsap.utils.clamp(0.6, 1.2, diff / 50);

    gsap.to(fromValue.current, {
      value: activePeriod.from,
      duration,
      ease: "expo.out",
      snap: { value: 1 },
      overwrite: "auto",
      onUpdate: () => {
        fromRef.current!.textContent = String(fromValue.current.value);
      },
    });

    gsap.to(toValue.current, {
      value: activePeriod.to,
      duration,
      ease: "expo.out",
      snap: { value: 1 },
      overwrite: "auto",
      onUpdate: () => {
        toRef.current!.textContent = String(toValue.current.value);
      },
    });
  }, [activePeriod]);

  if (!activePeriod) return null;

  return (
    <Style.PageLayout>
      <Style.Wrapper>
        <DateLine width={width} />
        <DateYears fromRef={fromRef} toRef={toRef} />
        <DateLabel theme={activePeriod.theme} visible={width <= 900} />
      </Style.Wrapper>
    </Style.PageLayout>
  );
};

export default DatePeriod;
