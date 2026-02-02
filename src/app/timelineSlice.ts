import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { timelineDB, Period } from "../data/timelineDB";

export interface TimelineState {
  periods: Period[];
  activePeriodId: string;
}

export interface RootStateWithTimeline {
  timeline: TimelineState;
}

const initialState: TimelineState = {
  periods: timelineDB,
  activePeriodId: timelineDB[0].id,
};

const timelineSlice = createSlice({
  name: "timeline",
  initialState,
  reducers: {
    setActivePeriod(state, action: PayloadAction<string>) {
      state.activePeriodId = action.payload;
    },
  },
});

export const { setActivePeriod } = timelineSlice.actions;

export const selectPeriods = (state: RootStateWithTimeline): Period[] =>
  state.timeline.periods;

export const selectActivePeriod = (
  state: RootStateWithTimeline,
): Period | undefined =>
  state.timeline.periods.find((p) => p.id === state.timeline.activePeriodId);

export const timelineReducer = timelineSlice.reducer;
