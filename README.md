# ⏱️ frontend-timer  
**😆The useful timer for JS!**

`frontend-timer` is to simpify the use of `performance.now()`!  

- Works only in development (disappears in production)  
- Super easy to use  
- Multiple “laps” on the same timer (like a stopwatch!)  
- Colored console output  
- No dependencies, no config, just copy-paste!

## Installation

1. git clone to support it/Download/Copy the file → `frontend-timer.js`  
2. Move it to your project, and that’s it!

## Example 1 – “See how long this takes” (the easiest!)

```js
import timer from './utils/frontend-timer';   // your path

function doSomething() {
  const id = timer.start('Job1');   // start the stopwatch!

  // ... your code here
  timer.end(id);   // first lap!

  // ... more code
  timer.end(id);   // second lap! (still same timer)

}

doSomething();
```

### What you’ll see in the console (development only!)


<pre>
<span style="color:#00bcd4; font-weight: bold;">⏱ START: Job1 [#0] (id: timer_1_1764002213191)</span>
<span style="color:#4caf50; font-weight: bold;">✓ LAP: Job1 → +0.30ms (lap 1)</span>
<span style="color:#ff9800; font-weight: bold;">✓ LAP: Job1 → +2.00s (lap 2)</span>
</pre>

In production → nothing!

## Example 2 – with a stop

```js

function doSomething() {
  const id = timer.start('Job1');   // start the stopwatch!

  // ... your code here
  timer.end(id);   // first lap!

  // ... more code
  timer.end(id, {continue: false});   // second lap! (stop the timer)

  //

}

doSomething();
```

Console preview:

<pre>
<span style="color:#00bcd4; font-weight: bold;">⏱ START: Job1 [#0] (id: timer_1_1764002213191)</span>
<span style="color:#4caf50; font-weight: bold;">✓ LAP: Job1 → +0.30ms (lap 1)</span>
<span style="color:#ff9800; font-weight: bold;">✓ END: Job1 → +2.00s (lap 2)</span>
</pre>

## Example 3 – Name your laps

```js
const id = timer.start('User Login Flow');

timer.end(id, { label: 'validate form' });        // 12ms
timer.end(id, { label: 'call API' });             // 850ms
timer.end(id, { label: 'save to Redux' });        // 45ms
timer.end(id, { continue: false, label: 'done!' }); // final
```

Console preview:

```
⏱START: User Login Flow [#0]
✓ LAP: User Login Flow [validate form] → +12.45ms (lap 1)
✓ LAP: User Login Flow [call API] → +862.11ms (lap 2)
✓ LAP: User Login Flow [save to Redux] → +907.34ms (lap 3)
✓ END: User Login Flow [done!] → +910.21ms (lap 4)
```

<pre>
<span style="color:#00bcd4; font-weight: bold;">⏱START: User Login Flow [#0] (id: timer_1_1764002213191)</span>
<span style="color:#ff9800; font-weight: bold;">✓ LAP: User Login Flow [validate form] → +12.45ms (lap 1)</span>
<span style="color:#ff9800; font-weight: bold;">✓ LAP: User Login Flow [call API] → +862.11ms (lap 2)</span>
<span style="color:#ff9800; font-weight: bold;">✓ LAP: User Login Flow [save to Redux] → +907.34ms (lap 3)</span>
<span style="color:#ff9800; font-weight: bold;">✓ END: User Login Flow [done!] → +910.21ms (lap 4)</span>
</pre>

## Example 4 – Inside a React component (real life!)

```jsx
import { useEffect } from 'react';
import timer from './utils/frontend-timer';

function ProfilePage() {
  useEffect(() => {
    const id = timer.start('ProfilePage load');

    fetch('/api/profile')
      .then(r => r.json())
      .then(data => {
        timer.end(id, { label: 'API finished' });
        // do something with data
        timer.end(id, { continue: false, label: 'page ready' });
      });
  }, []);

  return <div>Hello!</div>;
}
```

## Sum Up

| Feature                     |
|-----------------------------|
| Only works in development   |
| Same timer → many laps      |
| Beautiful colors            |
| One file                    |

## That’s it!

You now have the coolest debugging friend in your React project  

Made with ❤️ by Sable548
Star this repo if it made your life easier! https://github.com/Sable548/frontend-timer

Happy coding!