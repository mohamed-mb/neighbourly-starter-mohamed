## What was the most difficult bug you encountered, and how did you solve it?
## Did you use AI? If so, share the prompt you used and explain why you chose to use the code it generated
over a manual solution.
## What is one part of your code you still feel shaky about, and how would you improve it with more time?


## What was the most difficult bug you encountered, and how did you solve it?

The bookmark icon could show the wrong state after the event list was re-rendered, for example after filtering events. I addressed this by checking each event’s saved bookmark status when rendering its card, then setting the icon and `aria-pressed` value to match.

## Did you use AI? If so, share the prompt you used and explain why you chose to use the code it generated over a manual solution.

Yes. I used AI to help with the event details dialog and bookmark behavior. One prompt I used was: “How can I save an event’s bookmark status in localStorage and restore the correct icon and accessible button state when the event list loads?”

I used the suggested approach as a starting point because it fit the project’s existing event IDs and bookmark images. I reviewed and adapted the code so unbookmarking removes only the selected event, rather than clearing all saved bookmarks.

## What is one part of your code you still feel shaky about, and how would you improve it with more time?

I’m still getting comfortable with reading and updating JSON data in localStorage. With more time, I would separate bookmark storage into small helper functions and test cases such as an empty list, an already-bookmarked event, and invalid stored data.