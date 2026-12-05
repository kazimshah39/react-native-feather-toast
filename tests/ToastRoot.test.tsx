import React from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react-native";
import { AccessibilityInfo, Animated, StyleSheet } from "react-native";
import { SafeAreaInsetsContext } from "react-native-safe-area-context";
import { showToast, ToastRoot } from "../src";

const insets = { top: 59, bottom: 34, left: 10, right: 20 };

afterEach(() => {
  cleanup();
  jest.useRealTimers();
  jest.restoreAllMocks();
});

beforeEach(() => {
  jest.useFakeTimers();
  jest.spyOn(AccessibilityInfo, "announceForAccessibility").mockImplementation(() => {});
  jest.spyOn(AccessibilityInfo, "isReduceMotionEnabled").mockResolvedValue(false);
});

it("shows a message once in the latest active host and falls back when it closes", () => {
  const page = render(<><ToastRoot /><ToastRoot active={false} /></>);
  act(() => showToast({ title: "Page" }));
  expect(screen.getAllByText("Page")).toHaveLength(1);
  act(() => { fireEvent.press(screen.getByRole("button", { name: "Dismiss notification" })); });
  act(() => { jest.advanceTimersByTime(250); });
  expect(screen.queryByText("Page")).toBeNull();
  page.rerender(<><ToastRoot /><ToastRoot active /></>);
  act(() => showToast({ title: "Modal", description: "New activity" }));
  expect(screen.getAllByText("Modal")).toHaveLength(1);
  expect(screen.getByText("New activity")).toBeTruthy();
  expect(AccessibilityInfo.announceForAccessibility).toHaveBeenLastCalledWith("Modal. New activity");
  page.rerender(<><ToastRoot /><ToastRoot active={false} /></>);
  expect(screen.queryByText("Modal")).toBeNull();
  act(() => showToast({ title: "Back on page" }));
  expect(screen.getByText("Back on page")).toBeTruthy();
});

it("anchors the whole toast inside current insets, including after an inset change", () => {
  const page = render(<SafeAreaInsetsContext.Provider value={insets}><ToastRoot /></SafeAreaInsetsContext.Provider>);
  act(() => showToast({ title: "Top" }));
  const position = () => StyleSheet.flatten(screen.getByTestId("feather-toast-position").props.style);
  expect(position()).toMatchObject({ top: 71, left: 26, right: 36 });
  page.rerender(<SafeAreaInsetsContext.Provider value={{ ...insets, bottom: 48 }}><ToastRoot /></SafeAreaInsetsContext.Provider>);
  act(() => showToast({ title: "Bottom", position: "bottom", description: "A message with multiple lines" }));
  expect(position()).toMatchObject({ bottom: 60, left: 26, right: 36 });
  expect(position()).not.toHaveProperty("top");
  page.rerender(<SafeAreaInsetsContext.Provider value={insets}><ToastRoot /></SafeAreaInsetsContext.Provider>);
  expect(position().bottom).toBe(46);
});

it("does not clear a replacement when a previous close animation finishes", () => {
  const callbacks: (((result: { finished: boolean }) => void) | undefined)[] = [];
  jest.spyOn(Animated, "parallel").mockImplementation(() => ({
    start: (callback) => { callbacks.push(callback); },
    stop: jest.fn(), reset: jest.fn(),
  }));
  render(<ToastRoot />);
  act(() => showToast({ title: "Old", duration: 100 }));
  act(() => { jest.advanceTimersByTime(100); });
  act(() => showToast({ title: "New", duration: 500 }));
  act(() => callbacks[1]?.({ finished: true }));
  expect(screen.queryByText("Old")).toBeNull();
  expect(screen.getByText("New")).toBeTruthy();
  act(() => { jest.advanceTimersByTime(500); });
  act(() => callbacks[3]?.({ finished: true }));
  expect(screen.queryByText("New")).toBeNull();
});

it("skips animation when reduced motion is enabled and removes its timer on unmount", async () => {
  jest.mocked(AccessibilityInfo.isReduceMotionEnabled).mockResolvedValue(true);
  const timing = jest.spyOn(Animated, "timing");
  const page = render(<ToastRoot />);
  await act(async () => {});
  act(() => showToast({ title: "Timed", duration: 100 }));
  expect(screen.getByText("Timed")).toBeTruthy();
  expect(timing).not.toHaveBeenCalled();
  act(() => { jest.advanceTimersByTime(100); });
  expect(screen.queryByText("Timed")).toBeNull();
  const schedule = jest.spyOn(globalThis, "setTimeout");
  const cancel = jest.spyOn(globalThis, "clearTimeout");
  act(() => showToast({ title: "Unmount", duration: 1000 }));
  const callIndex = schedule.mock.calls.findIndex(([, delay]) => delay === 1000);
  expect(callIndex).toBeGreaterThanOrEqual(0);
  const timer = schedule.mock.results[callIndex].value;
  page.unmount();
  expect(cancel).toHaveBeenCalledWith(timer);
  expect(() => showToast({ title: "No host" })).not.toThrow();
});
