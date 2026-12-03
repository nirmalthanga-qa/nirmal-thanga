import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

type TestStatus = "queued" | "running" | "passed" | "failed";

const TESTS = [
  { file: "login.spec.ts", name: "user sign-in" },
  { file: "checkout.spec.ts", name: "cart total" },
  { file: "orders.api.spec.ts", name: "create order" },
  { file: "navigation.a11y.spec.ts", name: "keyboard access" },
] as const;

const RUN_STATES: readonly (readonly TestStatus[])[] = [
  ["queued", "queued", "queued", "queued"],
  ["running", "queued", "queued", "queued"],
  ["passed", "running", "queued", "queued"],
  ["passed", "failed", "queued", "queued"],
  ["passed", "running", "queued", "queued"],
  ["passed", "passed", "running", "queued"],
  ["passed", "passed", "passed", "running"],
  ["passed", "passed", "passed", "passed"],
];

const LATENCY = [
  { ms: 142, x: 8, y: 25 },
  { ms: 169, x: 25, y: 18 },
  { ms: 131, x: 42, y: 24 },
  { ms: 212, x: 59, y: 8 },
  { ms: 154, x: 76, y: 20 },
  { ms: 118, x: 93, y: 28 },
  { ms: 176, x: 112, y: 15 },
] as const;

const TICK_MS = 850;

function statusLabel(status: TestStatus): string {
  switch (status) {
    case "running":
      return "Running";
    case "passed":
      return "Passed";
    case "failed":
      return "Failed";
    case "queued":
      return "Queued";
  }
}

export function ProjectTestRunner() {
  const reducedMotion = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const panel = root.current;
    if (!panel) return;

    if (reducedMotion) {
      setPhase(RUN_STATES.length - 1);
      return;
    }

    let timer: number | undefined;
    const stop = () => {
      if (timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        stop();
        return;
      }
      if (timer !== undefined) return;
      setPhase(0);
      timer = window.setInterval(() => {
        setPhase((current) => (current + 1) % RUN_STATES.length);
      }, TICK_MS);
    }, { threshold: 0.2 });

    observer.observe(panel);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [reducedMotion]);

  const statuses = RUN_STATES[phase];
  const passed = statuses.filter((status) => status === "passed").length;
  const passRate = Math.round((passed / TESTS.length) * 100);
  const failed = statuses.includes("failed");
  const running = statuses.includes("running");
  const complete = phase === RUN_STATES.length - 1;
  const runState = failed ? "failed" : complete ? "passed" : running ? "running" : "queued";
  const runLabel = failed
    ? "Assertion failed"
    : complete
      ? "All checks passed"
      : running
        ? "Running tests"
        : "Preparing suite";
  const latency = LATENCY[phase % LATENCY.length];
  const sparkline = LATENCY.map(({ x, y }) => `${x},${y}`).join(" ");

  return (
    <div
      className="project-test-runner"
      ref={root}
      role="region"
      aria-label="Animated sample Playwright test run"
    >
      <div className="project-runner-head">
        <div>
          <span className="project-runner-kicker">Playwright · TypeScript</span>
          <h4 className="project-runner-title">Live E2E Test Runner</h4>
        </div>
        <span className={`project-runner-state ${runState}`}>
          <i aria-hidden="true" />
          {runLabel}
        </span>
      </div>

      <div className="project-runner-metrics">
        <div>
          <span className="project-runner-label">Pass rate</span>
          <div className="project-runner-rate">
            <b>{passRate}%</b>
            <span>
              {passed}/{TESTS.length} passed
            </span>
          </div>
        </div>
        <div className="project-runner-latency">
          <div className="project-runner-chart-label">
            <span>p95 latency</span>
            <b>{latency.ms} ms</b>
          </div>
          <svg
            viewBox="0 0 120 36"
            role="img"
            aria-label={`Latency trend, p95 ${latency.ms} milliseconds`}
          >
            <polyline points={sparkline} />
            <circle cx={latency.x} cy={latency.y} r="3" />
          </svg>
        </div>
      </div>

      <div
        className="project-runner-progress"
        role="progressbar"
        aria-label="Test pass rate"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={passRate}
      >
        <i style={{ width: `${passRate}%` }} />
      </div>

      <ul className="project-runner-tests">
        {TESTS.map((test, index) => {
          const status = statuses[index];
          return (
            <li className={`project-runner-test ${status}`} key={test.file}>
              <span className={`project-runner-icon ${status}`} aria-hidden="true">
                {status === "passed" ? "✓" : status === "failed" ? "!" : null}
                {status === "running" && <i />}
              </span>
              <span className="project-runner-file">{test.file}</span>
              <span className={`project-runner-status ${status}`}>
                {statusLabel(status)}
              </span>
              <span className="project-runner-detail">{test.name}</span>
              {index === 1 && (
                <small
                  className={`project-runner-diff${status === "failed" ? " visible" : ""}`}
                  aria-hidden={status !== "failed"}
                >
                  Expected $42.00 <span>·</span> received $39.00
                </small>
              )}
            </li>
          );
        })}
      </ul>
      <span className="project-runner-demo">Sample UI and API checks</span>
    </div>
  );
}
