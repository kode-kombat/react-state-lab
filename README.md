# React: Where Did My State Go?

Original runnable Kode Kombat practice for three React lessons. Node.js22 or later; tested with Node22.19.0 and React/ReactDOM19.3.1. Familiar shopper names need no story knowledge. MIT licensed original examples, not an official React project.

```sh
git clone https://github.com/kode-kombat/react-state-lab.git
cd react-state-lab
npm ci --ignore-scripts
npm run build
npm start
```

Open http://127.0.0.1:54241 . The server binds only to127.0.0.1 and serves only index.html and app.js. Stop with Ctrl-C. Deliberately broken variants illustrate bugs and are labelled; do not adopt them as recommended code.

1. **17 — State snapshot.** Click Add three once in each fresh counter. Three replacements display1; three functional updaters display3. Both handlers still read the old0. Run each mixed-order example from0: replacement5 thenupdater gives6; updater thenreplacement5 gives5.
2. **18 — Row identity.** Edit Ron's note to Buy bread in each list, then remove Hermione. Index keys attach Ron's label to the old first row's local Milk state; stable IDs preserve Ron's Buy bread. Each Row owns controlled useState initialized from its item.note. Stable keys do not automatically synchronize state to changing props.
3. **19 — Interval callback.** The captured initial count keeps requesting1 while callbacks keep firing. The updater advances once per callback. Unmount timers to clear both intervals; no timer is left running.
4. **Delay extension.** First unmount the comparison timers, then mount the separate delay timer. Its Effect lists delay. Change1000ms to500ms: cleanup replaces its interval instead of leaving two active. Unmount it when finished. Timers are not precise wall clocks.

Reload to reset all examples. The app runs in development StrictMode, including its setup/cleanup checks. Pure updater functions must have no side effects. This lab uses instrumentation in window.proof to count active timers and broken callbacks; it is not app state or a production monitoring system.

The three companion articles are published at https://kodekombat.com/learn alongside their matching video releases.
