# Motion

## Give movement a job

Name what the movement communicates before choosing a technique. A popover can show which control opened it. A reordered item can show where it went. A campaign can use slower pacing to reveal an idea when the user has chosen to watch. Static feedback suits routine actions whose result is already clear.

Choose duration from distance, repetition, and attention cost. Use quick onset for discrete feedback, a continuous trajectory for spatial transitions, and spring behavior when the response should carry velocity from a gesture. Inherit existing motion tokens where that keeps adjacent interfaces coherent. Check against the actual interaction instead of tuning isolated numbers.

Use a transition for stable, reversible states. Anchor a disclosure near its trigger. Ease into rest for a short response and tune a press effect so its hit area stays stable. Use keyframes for a self-contained sequence. Use the project's animation tools or a controllable animation when playback needs to track a gesture, reverse a sequence, or coordinate several elements. During diagnosis, slow down the capture to find the discontinuity, then judge responsiveness at normal speed.

## Tune the response

- Acknowledge press, selection, or submit at the point of input. Give each transition a lead element. Start dependent changes when the lead makes their cause clear. Parallelize independent changes and keep repeated actions available during visual settling.
- Tune an entrance for immediate perceptible progress, an exit for prompt clearance, and a moving object for continuity through its path. For springs, check stiffness by how quickly the object responds, damping by how it settles, and inherited velocity by how it releases from the hand. Use more damping where overshoot would obscure the target or suggest another state.
- During a drag, preserve the grab offset and track the active pointer. Declare gesture ownership on the drag surface so it can coexist with page scroll. Account for pointer cancellation, lost capture, and nested scrolling. Offer buttons or keyboard actions with an equivalent result. Define what happens when the user lets go before reaching a target.
- For scroll stories, map progress to meaningful chapters and let readers pause or reverse by scrolling normally. Keep content in reading order with a usable static path, including under reduced motion. Test reversal, scroll restoration or a deep link, and the shortest viewport that can fit the pinned content. Use motion where it explains change or serves the story.

## Engineer for interruption

- Animate from the current visual state when an action reverses or retargets. Test repeat activation, quick dismissal, keyboard use, resizing, and route changes. Cancel stale timers or animations when their target disappears.
- Give hover and focus disclosures a keyboard dismissal path and keep the pointer able to reach displayed help. Use a popover with its own focus behavior for interactive content. On touch, expose the action through a tap or visible control. For a closing nonmodal panel, restore focus as part of logical dismissal and let the visual exit finish separately. A modal can stay active through a short exit, then close and restore focus together. Guard queued frames and completion callbacks against stale requests. Handle zero-duration or canceled playback so cleanup can finish without a transition-end event.
- Prefer transform and opacity when they express the effect and avoid costly layout or paint. Measure effects involving blur, large layers, layout transitions, or continuous scroll work on a representative device or profile. Inspect rapid input at ordinary speed and use a trace when frames drop. Look for work repeated on every frame, jumps in surrounding layout, and controls that move away from input. Reserve space for media and keep background work bounded.
- Respect reduced-motion preferences. Preserve the same information and controls with static changes or subdued feedback. Keep essential content visible during loading and script failure, and provide playback controls for applicable persistent motion.

## Worked example · dismissible spotlight

A print editor offers a “Margin guide” button that opens an instructional callout. The guide is modal while shown, and the document is passive behind it. Use the app's dialog primitive or a native modal dialog. Capture the current trigger, expose the callout's title, and put focus on its visible dismiss action. Give the callout a fixed visual origin. Let the background dimmer lead and the callout rise a few pixels as it fades in. A useful first timing study is a shared 220 ms track, with the dimmer at full strength by 65% and the panel settling by the end. Start the panel's fade nearly immediately so focus becomes visible with the content.

Treat activation and dismissal as requests for opposite ends of the same track.

1. Open from the hidden endpoint. Escape, the dismiss button, and a backdrop press request close even during entrance. Reverse from the current opacity and position. Keep the dialog modal during the short exit and keep its focused control in place.
2. A new open request during exit reverses from the current frame. Repeated requests for the current destination leave the animation running. Ensure only the latest destination can commit a terminal action. If navigation removes the callout, cancel its playback and pending completion.
3. At the closed endpoint, close the dialog and return focus in the same update. Let the dialog restore the opener if it can. If the opener is gone or disabled, focus a nearby stable task control. Avoid hiding the focused control early, refocusing on every reversal, or clearing the keyboard focus ring. The page behind the dimmer must remain visually stable throughout.
4. With reduced motion, skip travel and settle immediately, also when the preference changes mid-animation. Preserve the same dismissal paths, focus transfer, and instruction text.

Tap the opener and backdrop on touch. Use a pointer to dismiss during entrance, then repeat rapidly. With keyboard alone, Tab to the opener, activate, dismiss with Escape before settling, and check focus and the next Tab after dismissal. Exercise reopen during exit through any in-app trigger that can still request it. Scrub a recording around each reversal to spot discontinuities or a frame with focus visibly stranded. Repeat the task with reduced motion.
