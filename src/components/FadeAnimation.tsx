import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { useSelector } from "react-redux";
import { selectActivePeriod } from "../app/timelineSlice";

type Props = {
  children: ReactNode;
  duration?: number;
  delay?: number;
  ease?: string;
};

const FadeAnimation = ({
  children,
  duration = 0.5,
  delay = 0.5,
  ease = "power2.out",
}: Props) => {
  const activePeriod = useSelector(selectActivePeriod);

  const ref = useRef<HTMLDivElement>(null);

  const trigger = activePeriod?.id;

  useEffect(() => {
    if (!ref.current) return;

    gsap.killTweensOf(ref.current);

    const tween = gsap.fromTo(
      ref.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration,
        delay,
        ease,
        overwrite: true,
      },
    );

    return () => {
      tween.kill();
    };
  }, [trigger, duration, delay, ease]);

  return <div ref={ref}>{children}</div>;
};

export default FadeAnimation;
