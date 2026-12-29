export class EpochFence {
  private highestEpoch = 0;
  private lastSeqByEpoch = new Map<number, number>();

  constructor(initialEpoch = 0) {
    this.highestEpoch = Math.max(0, initialEpoch);
  }

  get epoch(): number {
    return this.highestEpoch;
  }

  accept(epoch: number, seq: number): boolean {
    const e = Number(epoch || 0);
    const s = Number(seq || 0);
    if (!Number.isFinite(e) || !Number.isFinite(s)) return false;
    if (e < this.highestEpoch) return false;
    if (e > this.highestEpoch) {
      this.highestEpoch = e;
      this.lastSeqByEpoch.set(e, s);
      return true;
    }
    const prevSeq = this.lastSeqByEpoch.get(e) ?? -1;
    if (s <= prevSeq) return false;
    this.lastSeqByEpoch.set(e, s);
    return true;
  }

  reset(epoch = 0): void {
    this.highestEpoch = Math.max(0, epoch);
    this.lastSeqByEpoch.clear();
  }
}

export class ClockSyncEstimator {
  private samples: Array<{ rttMs: number; offsetMs: number }> = [];
  private readonly maxSamples: number;

  constructor(maxSamples = 9) {
    this.maxSamples = maxSamples;
  }

  record(clientSendMs: number, serverRecvMs: number, clientRecvMs: number): { rttMs: number; offsetMs: number } {
    const rttMs = Math.max(0, clientRecvMs - clientSendMs);
    const offsetMs = serverRecvMs - (clientSendMs + rttMs / 2);
    this.samples.push({ rttMs, offsetMs });
    if (this.samples.length > this.maxSamples) {
      this.samples.shift();
    }
    return { rttMs: this.getMedianRttMs(), offsetMs: this.getOffsetMs() };
  }

  getMedianRttMs(): number {
    if (!this.samples.length) return 0;
    const sorted = this.samples.map((s) => s.rttMs).sort((a, b) => a - b);
    return Math.round(sorted[Math.floor(sorted.length / 2)]);
  }

  getOffsetMs(): number {
    if (!this.samples.length) return 0;
    // Prefer lower-half RTT samples for tighter clock sync
    const sorted = [...this.samples].sort((a, b) => a.rttMs - b.rttMs);
    const best = sorted.slice(0, Math.max(1, Math.ceil(sorted.length / 2)));
    const offsets = best.map((s) => s.offsetMs).sort((a, b) => a - b);
    return Math.round(offsets[Math.floor(offsets.length / 2)]);
  }

  computeExecuteAtMs(localNowMs: number = Date.now(), leadMs = 80): number {
    return Math.round(localNowMs + this.getOffsetMs() + leadMs);
  }
}

export class BoundedOutbox<T> {
  private queue: T[] = [];
  private readonly maxSize: number;

  constructor(maxSize = 64) {
    this.maxSize = maxSize;
  }

  enqueue(item: T): void {
    if (this.queue.length >= this.maxSize) {
      this.queue.shift();
    }
    this.queue.push(item);
  }

  drain(): T[] {
    const items = this.queue;
    this.queue = [];
    return items;
  }

  get length(): number {
    return this.queue.length;
  }
}
