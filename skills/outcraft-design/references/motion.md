# Motion

## Give movement a job

Name what the movement communicates before choosing a technique. A popover can show which control opened it. A reordered item can show where it went. A campaign can use slower pacing to reveal an idea when the user has chosen to watch. Static feedback suits routine actions whose result is already clear.

| Interaction | Tune to |
| --- | --- |
| Repeated controls, typing, selection | Immediate feedback. Favor timing that keeps up with the fastest ordinary repetition. |
| Menus, overlays, navigation | A clear origin and destination. Make the next action available as soon as the interface can accept it. |
| Drag, swipe, resizing | Input position and direction. Provide a reliable cancel or release outcome and an equivalent control when the gesture is optional. |
| Demonstration, storytelling | A perceptible narrative beat. Give users control of pacing when motion would delay reading or navigation. |

Choose duration from distance, repetition, and attention cost. Use quick onset for discrete feedback, a continuous trajectory for spatial transitions, and spring behavior when the response should carry velocity from a gesture. Inherit existing motion tokens where that keeps adjacent interfaces coherent. Check against the actual interaction instead of tuning isolated numbers.

Use a transition when the UI can move directly between stable, reversible states. Use keyframes for a self-contained sequence. Use the project's animation tools or a controllable animation when playback needs to track a gesture, reverse a sequence, or coordinate several elements. During diagnosis, slow down the capture to find the discontinuity, then judge responsiveness at normal speed.

## Tune the response

- Acknowledge press, selection, or submit at the point of input. Give each transition a lead element. Start dependent changes when the lead makes their cause clear. Parallelize independent changes and keep repeated actions available during visual settling.
- Tune an entrance for immediate perceptible progress, an exit for prompt clearance, and a moving object for continuity through its path. For springs, check stiffness by how quickly the object responds, damping by how it settles, and inherited velocity by how it releases from the hand. Use more damping where overshoot would obscure the target or suggest another state.
- During a drag, preserve the grab offset and track the active pointer. Account for pointer cancellation, lost capture, and nested scrolling. Offer buttons or keyboard actions with an equivalent result. Define what happens when the user lets go before reaching a target.
- For scroll stories, map progress to meaningful chapters and let readers pause or reverse by scrolling normally. Keep content in reading order with a usable static path, including under reduced motion. Test reversal, scroll restoration or a deep link, and the shortest viewport that can fit the pinned content. Use motion where it explains change or serves the story.

## Engineer for interruption

- Animate from the current visual state when an action reverses or retargets. Test repeat activation, quick dismissal, keyboard use, resizing, and route changes. Cancel stale timers or animations when their target disappears.
- Align focus, hit testing, and accessible state with the logical interaction. When an overlay closes, move focus as part of the close behavior. An exit effect can complete separately.
- Prefer transform and opacity when they express the effect and avoid costly layout or paint. Measure effects involving blur, large layers, layout transitions, or continuous scroll work on a representative device or profile. Reserve space for media and keep background work bounded.
- Respect reduced-motion preferences. Preserve the same information and controls with static changes or subdued feedback. Keep essential content visible during loading and script failure, and provide playback controls for applicable persistent motion.

Finish when the primary interaction works at ordinary speed, under interruption, and with reduced motion enabled. Confirm that the visual effect and the real state remain in agreement.
