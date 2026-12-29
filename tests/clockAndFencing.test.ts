import { describe, expect, it } from 'vitest';
import { EpochFence, ClockSyncEstimator, BoundedOutbox } from '../src/sync/clockAndFencing';

describe('clockAndFencing module', () => {
  it('enforces monotonic epoch and sequence fencing against split-brain', () => {
    const fence = new EpochFence(1);
    expect(fence.accept(1, 1)).toBe(true);
    expect(fence.accept(1, 1)).toBe(false);
    expect(fence.accept(1, 0)).toBe(false);
    expect(fence.accept(0, 99)).toBe(false);
    expect(fence.accept(2, 0)).toBe(true);
    expect(fence.epoch).toBe(2);
    expect(fence.accept(1, 50)).toBe(false);
  });

  it('estimates median RTT offset and future execute_at timestamp', () => {
    const clk = new ClockSyncEstimator(5);
    clk.record(1000, 1110, 1020); // rtt 20, offset +100
    clk.record(2000, 2112, 2024); // rtt 24, offset +100
    clk.record(3000, 3250, 3300); // noisy spike rtt 300, offset +100
    expect(clk.getMedianRttMs()).toBe(24);
    expect(clk.getOffsetMs()).toBe(100);
    expect(clk.computeExecuteAtMs(5000, 80)).toBe(5180);
  });

  it('bounds outbox queue by dropping oldest messages', () => {
    const box = new BoundedOutbox<number>(3);
    box.enqueue(1);
    box.enqueue(2);
    box.enqueue(3);
    box.enqueue(4);
    expect(box.length).toBe(3);
    expect(box.drain()).toEqual([2, 3, 4]);
    expect(box.length).toBe(0);
  });
});
