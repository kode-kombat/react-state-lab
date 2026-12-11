import React, { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
window.proof = { activeTimers: 0, brokenTicks: 0, fixedTicks: 0 };
function Counter({ fixed }) {
  const [count, setCount] = useState(0),
    [snapshot, setSnapshot] = useState("Not clicked");
  return (
    <section data-counter={fixed ? "fixed" : "broken"}>
      <h3>{fixed ? "Queued updaters" : "Snapshot replacements"}</h3>
      <output>{count}</output>
      <button
        onClick={() => {
          const before = count;
          if (fixed) {
            setCount((n) => n + 1);
            setCount((n) => n + 1);
            setCount((n) => n + 1);
          } else {
            setCount(count + 1);
            setCount(count + 1);
            setCount(count + 1);
          }
          setSnapshot(`Handler before: ${before}; after setters: ${count}`);
        }}
      >
        Add three
      </button>
      <p>{snapshot}</p>
    </section>
  );
}
const initial = [
  { id: "hermione", name: "Hermione", note: "Milk" },
  { id: "ron", name: "Ron", note: "Bread" },
  { id: "harry", name: "Harry", note: "Eggs" },
];
function Row({ item }) {
  const [note, setNote] = useState(item.note);
  return (
    <label>
      {item.name}
      <input
        data-person={item.id}
        aria-label={item.name + " note"}
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
    </label>
  );
}
function List({ fixed }) {
  const [items, setItems] = useState(initial);
  return (
    <section data-list={fixed ? "fixed" : "broken"}>
      <h3>{fixed ? "Stable item IDs" : "Array-index keys"}</h3>
      {items.map((item, index) => (
        <Row key={fixed ? item.id : index} item={item} />
      ))}
      <button
        onClick={() => setItems((a) => a.filter((x) => x.id !== "hermione"))}
      >
        Remove Hermione
      </button>
    </section>
  );
}
function BrokenTimer() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    window.proof.activeTimers++;
    const id = setInterval(() => {
      window.proof.brokenTicks++;
      setCount(count + 1);
    }, 1e3);
    return () => {
      clearInterval(id);
      window.proof.activeTimers--;
    };
  }, []);
  return (
    <section data-timer="broken">
      <h3>Captured initial state</h3>
      <output>{count}</output>
    </section>
  );
}
function FixedTimer() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    window.proof.activeTimers++;
    const id = setInterval(() => {
      window.proof.fixedTicks++;
      setCount((n) => n + 1);
    }, 1e3);
    return () => {
      clearInterval(id);
      window.proof.activeTimers--;
    };
  }, []);
  return (
    <section data-timer="fixed">
      <h3>Functional updater</h3>
      <output>{count}</output>
    </section>
  );
}
function DelayTimer({ delay }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    window.proof.activeTimers++;
    const id = setInterval(() => setCount((n) => n + 1), delay);
    return () => {
      clearInterval(id);
      window.proof.activeTimers--;
    };
  }, [delay]);
  return <output data-delay-count>{count}</output>;
}
function DelayExample() {
  const [delay, setDelay] = useState(1e3),
    [mounted, setMounted] = useState(false);
  return (
    <section data-delay-example>
      <h3>Changing delay</h3>
      <p>Enable separately after unmounting the comparison timers.</p>
      <button onClick={() => setMounted((m) => !m)}>
        {mounted ? "Unmount delay timer" : "Mount delay timer"}
      </button>
      <button onClick={() => setDelay(500)}>Set delay to 500 ms</button>
      <p data-delay-value>Delay: {delay} ms</p>
      {mounted && <DelayTimer delay={delay} />}
    </section>
  );
}
function MixedCounter({ inverse = false }) {
  const [count, setCount] = useState(0);
  return (
    <section data-mixed={inverse ? "inverse" : "forward"}>
      <h3>{inverse ? "Updater then replace" : "Replace then updater"}</h3>
      <output>{count}</output>
      <button
        onClick={() => {
          if (inverse) {
            setCount((n) => n + 1);
            setCount(5);
          } else {
            setCount(5);
            setCount((n) => n + 1);
          }
        }}
      >
        Run two updates
      </button>
    </section>
  );
}
function App() {
  const [timers, setTimers] = useState(true);
  return (
    <main>
      <h1>React: Where Did My State Go?</h1>
      <p>
        Original practice app. Deliberately broken examples are labelled. React{" "}
        {React.version}.
      </p>
      <h2>State snapshot</h2>
      <div className="pair">
        <Counter />
        <Counter fixed />
      </div>
      <h2>Mixed update order</h2>
      <div className="pair">
        <MixedCounter />
        <MixedCounter inverse />
      </div>
      <h2>List identity</h2>
      <p>
        Hermione, Ron and Harry are example shoppers. Names require no story
        knowledge.
      </p>
      <div className="pair">
        <List />
        <List fixed />
      </div>
      <h2>Interval callback</h2>
      {timers && (
        <div className="pair">
          <BrokenTimer />
          <FixedTimer />
        </div>
      )}
      <button onClick={() => setTimers(false)}>Unmount timers</button>
      <h2>Delay dependency extension</h2>
      <DelayExample />
    </main>
  );
}
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
