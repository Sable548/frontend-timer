// frontend-timer.js
// Supports: start → multiple .end(id) calls (laps) → optional final stop
// High-precision lap timer that ONLY runs in development
// In production: all methods are no-ops → zero performance impact

const isDev = process.env.NODE_ENV === 'development';
// Optional: also support Vite, Next.js, etc.
const isDevelopment = 
  isDev || 
  process.env.NODE_ENV !== 'production' ||
  // @ts-ignore – for Create React App, Vite, etc.
  typeof window !== 'undefined' && window.__REACT_DEVTOOLS_GLOBAL_HOOK_ !== undefined ||
  import.meta.env?.DEV;

const timers = new Map(); // id → { label, start, laps: [{time, elapsed}], isStopped }
let counter = 0;

const NOOP = () => {}; // Used in production
const NOOP_RETURN = () => null;

// Production-safe no-op timer
const prodTimer = {
  start: NOOP_RETURN,
  end: NOOP_RETURN,
  stop: NOOP_RETURN,
  getLaps: NOOP_RETURN,
  clear: NOOP,
};

const devTimer = {
  /**
   * Start a timer
   * @param {string} label
   * @returns {string} timerId
   */
  start(label) {
    const id = `timer_${++counter}_${Date.now()}`;
    const start = performance.now();

    timers.set(id, {
      id,
      label,
      start,
      laps: [],
      isStopped: false,
    });

    const index = [...timers.values()].filter(t => t.label === label).length - 1;
    console.log(`%c⏱ START: ${label} [#${index}] (id: ${id})`, 'color: #00bcd4; font-weight: bold;');

    return id;
  },

  /**
   * Record a lap / checkpoint
   * @param {string} timerId
   * @param {Object} [options]
   * @param {boolean} [options.continue=true] - Keep timer alive after this call? (default: true)
   * @param {string} [options.label] - Custom label for this lap (e.g. "fetch", "render", "paint")
   * @returns {{elapsed: number, totalLaps: number, lapLabel?: string}}
   */
  end(timerId, { continue: keepAlive = true, label } = {}) {
    const record = timers.get(timerId);

    if (!record) {
      console.error(`%c✖ TIMER NOT FOUND: ${timerId}`, 'color: red;');
      return null;
    }

    if (record.isStopped && !keepAlive) {
      console.warn(`%c！TIMER ALREADY STOPPED: ${timerId}`, 'color: orange;');
    }

    const now = performance.now();
    const elapsed = now - record.start;
    const lapCount = record.laps.length;

    const lapInfo = {
      lap: lapCount,
      elapsed: Number(elapsed.toFixed(2)),
      timestamp: now,
      label: label || `lap ${lapCount}`,
    };

    record.laps.push(lapInfo);

    // Format time
    const timeStr = elapsed < 1000
      ? `${elapsed.toFixed(2)}ms`
      : `${(elapsed / 1000).toFixed(2)}s`;

    // Color coding
    const color = elapsed < 500 ? '#4caf50' :
                  elapsed < 2000 ? '#ff9800' : '#f44336';

    const lapLabel = label ? ` [${label}]` : '';
    const totalLaps = record.laps.length;
    const symbol = keepAlive ? 'LAP' : 'END';

    console.log(
      `%c✓ ${symbol}: ${record.label}${lapLabel} → +${timeStr} (total: ${totalLaps} lap${totalLaps > 1 ? 's' : ''})`,
      `color: ${color}; font-weight: bold;`
    );

    // Only stop if explicitly asked
    if (!keepAlive) {
      record.isStopped = true;
      // Optional: clean up after final stop (uncomment if you want GC)
      // setTimeout(() => timers.delete(timerId), 10000);
    }

    return {
      timerId,
      elapsed: lapInfo.elapsed,
      totalTime: lapInfo.elapsed,
      lap: lapCount,
      lapLabel: lapInfo.label,
      isRunning: keepAlive && !record.isStopped,
    };
  },

  /**
   * Get all laps for a timer (for debugging or analytics)
   */
  getLaps(timerId) {
    const record = timers.get(timerId);
    return record ? [...record.laps] : null;
  },

  /**
   * Stop and remove timer completely
   */
  stop(timerId) {
    return this.end(timerId, { continue: false });
  },

  /**
   * Clear all timers (dev only)
   */
  clear() {
    timers.clear();
    counter = 0;
    console.log('%cAll timers cleared', 'color: #999; font-style: italic;');
  }
};

// Export the correct version based on environment
const timer = isDevelopment ? devTimer : prodTimer;

export default timer;