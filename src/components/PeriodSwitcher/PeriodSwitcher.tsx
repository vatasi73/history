import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { gsap } from "gsap";
import {
  selectPeriods,
  selectActivePeriod,
  setActivePeriod,
} from "../../app/timelineSlice";
import type { Period } from "../../data/timelineDB";
import { useWindowWidth } from "../../hooks/useWindowWidth";
import PeriodCirclePoint from "./PeriodCirclePoint";
import * as Style from "./PeriodSwitcherThemes";

const TARGET_ANGLE = -Math.PI / 4;
const ROTATION_DURATION = 0.6;

function normalizeAngle(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a < -Math.PI) a += 2 * Math.PI;
  return a;
}

const PeriodSwitcher = () => {
  const dispatch = useDispatch();
  const periods = useSelector(selectPeriods);
  const activePeriod = useSelector(selectActivePeriod);
  const rotatableRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef(0);
  const isFirstRender = useRef(true);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [showThemeLabel, setShowThemeLabel] = useState(true);
  const windowWidth = useWindowWidth();

  const circleSize = Style.getCircleSize(windowWidth);
  const radius = circleSize / 2;
  const center = circleSize / 2;

  useEffect(() => {
    if (!periods.length || !activePeriod || !rotatableRef.current) return;

    const activeIndex = periods.findIndex(
      (p: Period) => p.id === activePeriod.id,
    );
    if (activeIndex === -1) return;

    const total = periods.length;
    const activePointAngle = (2 * Math.PI * activeIndex) / total;
    const targetRotation = TARGET_ANGLE - activePointAngle;

    const delta = normalizeAngle(targetRotation - rotationRef.current);
    const newRotation = rotationRef.current + delta;
    rotationRef.current = newRotation;

    const newRotationDeg = (newRotation * 180) / Math.PI;
    setRotationDeg(newRotationDeg);

    setShowThemeLabel(false);

    gsap.killTweensOf(rotatableRef.current);

    if (isFirstRender.current) {
      gsap.set(rotatableRef.current, { rotation: newRotationDeg });
      isFirstRender.current = false;
      setShowThemeLabel(true);
      return;
    }

    gsap.to(rotatableRef.current, {
      rotation: newRotationDeg,
      duration: ROTATION_DURATION,
      ease: "power2.inOut",
      overwrite: true,
      onUpdate: () => {
        const current = gsap.getProperty(
          rotatableRef.current!,
          "rotation",
        ) as number;
        setRotationDeg(current);
      },
      onComplete: () => {
        setShowThemeLabel(true);
      },
    });
  }, [activePeriod, periods]);

  if (!periods.length || !activePeriod) return null;

  const total = periods.length;
  const activeIndex = periods.findIndex(
    (p: Period) => p.id === activePeriod.id,
  );
  const isVisible = windowWidth > 900;

  return (
    <Style.CircleWrapper
      style={{ display: isVisible ? "block" : "none" }}
      $circleSize={circleSize}
    >
      <Style.CircleRotatable ref={rotatableRef}>
        <Style.CircleRing>
          {periods.map((period: Period, index: number) => {
            const angle = (2 * Math.PI * index) / total;
            const x = center + radius * Math.cos(angle);
            const y = center + radius * Math.sin(angle);
            const isActive = period.id === activePeriod.id;

            return (
              <PeriodCirclePoint
                key={period.id}
                period={period}
                index={index}
                isActive={isActive}
                activeIndex={activeIndex}
                rotationDeg={rotationDeg}
                showThemeLabel={showThemeLabel}
                x={x}
                y={y}
                onSelect={() => dispatch(setActivePeriod(period.id))}
              />
            );
          })}
        </Style.CircleRing>
      </Style.CircleRotatable>
    </Style.CircleWrapper>
  );
};

export default PeriodSwitcher;
