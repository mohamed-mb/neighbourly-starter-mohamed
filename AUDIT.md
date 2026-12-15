Issues
**Key Areas**
-Structure & Accessibility
-Layout & Responsiveness Design
-Javascript Logic
-DOM & Interaction
-Data & Async
-Security
-Performance & Code Quality

**Light House Findings**
1.Image elements do not have [alt] attributes
2.Select elements do not have associated label elements
3.Background and foreground colors do not have a sufficient contrast ratio.
4.Heading elements are not in a sequentially-descending order
5.Document does not have a main landmark.
6.<html> element does not have a [lang] attribute
7.Document does not have a meta description

**My Findings**
1. Missing semantic elements (Medium)
What: divs are used for the header, navigation, main content, sections and footer.
Where: index.html 10, 13, 22, 48, 53, 59; event cards in js/app.js 44
Evidence: Open the accessibility tree in DevTools. There are no banner, navigation, main or contentinfo landmarks.
Affects: Screen reader users

2. No required or autocomplete (Medium)
What: The browser can't enforce required fields or reliably autofill them. Email also uses type="text".
Where: index.html 40–42
Evidence: Enter abc as the email and submit. The browser raises no objection.
Affects: Everyone booking, especially people with motor or memory difficulties

3. Missing state and status announcements (Medium)
What: Filters lack aria-pressed, and dynamic messages lack role="status".
Where: index.html 20, 28–31, 46
Evidence: With a screen reader on, choose a filter. The selected state isn't announced.
Affects: Screen reader users

4. <span> inside filter buttons (High)
What: The span becomes e.target, which has no data-category.
Where: index.html 28–31; js/app.js 83
Evidence: Click directly on the word "Workshops". All events disappear.
Affects: Anyone clicking or tapping a filter's text

5. Unnecessary !important (Low)
What: The heading colour is forced without a competing rule in your stylesheet.
Where: css/style.css 101
Evidence: Remove it. The heading stays green.
Affects: Developers

6. Inconsistent input and select widths (Low)
What: Padding and borders are sized differently across controls.
Where: css/style.css 130–139
Evidence: Inspect the fields. Inputs are 522px wide, while the select is typically 500px.
Affects: All sighted users

7. Fixed 1100px container (High)
What: It can't shrink to fit smaller screens.
Where: css/style.css 59
Evidence: Set the viewport to 768px wide. The page scrolls sideways.
Affects: Phone, tablet and zoom users

8. Fixed-width form fields (Medium)
What: Fields stay 500px plus any padding and border.
Where: css/style.css 134
Evidence: View the form at 375px. The fields extend off screen.
Affects: Phone and zoom users

9. Assignment instead of comparison (High)
What: = overwrites spotsLeft; use ===.
Where: js/app.js 38
Evidence: Load the page. Every event shows "0 spots left".

10. Missing e.preventDefault() (High)
What: The browser submits the form and reloads the page.
Where: js/app.js 109
Evidence: Submit the form. The page reloads and any success message is lost.

11. User input in innerHTML (Medium)
What: A name can be interpreted as HTML (XSS).
Where: js/app.js 126, also 135
Evidence: Temporarily add e.preventDefault(), then submit <img src=x onerror=alert(1)> as the name. An alert appears.

12. Case-sensitive search (Medium)
What: Capitalisation must match the title.
Where: js/app.js 72
Evidence: For a title containing "Yoga", search yoga. It isn't found.

13. No error handling (High)
What: Failed requests give no useful message.
Where: js/app.js 12–22, 100–105
Evidence: Block events.json in DevTools and reload. The event list is silently empty.

14. response.json() not awaited (Medium)
What: data is a promise, not the weather data.
Where: js/app.js 102
Evidence: Load the page. The weather stays on "Loading", with a TypeError in the console.

15. No response.ok check (Medium)
What: HTTP errors are treated as successful responses.
Where: js/app.js 13–14, 101–102
Evidence: Rename events.json. You get a JSON parsing error instead of a clear 404 message.

16. No JSON.stringify (High)
What: Objects are stored as [object Object].
Where: js/app.js 124; fails when read at 131
Evidence: Submit once, then check Local Storage and the console. You'll see the bad value and a SyntaxError.

17. Navigation not keyboard accessible (High)
What: The navigation items are clickable divs, not links. They can't receive keyboard focus, don't respond to Enter and aren't announced as links.
Where: index.html, lines 14–16
Evidence:

Open the page and click in the address bar.
Press Tab repeatedly to move into the page.
Focus skips "Events", "RSVP" and "About" and goes to the search box. You may not see it move, because your CSS also removes the focus outline.

Who it affects: Keyboard-only users, including many with motor disabilities, screen reader users and people using switch devices.


Lighthouse Scores
-Performance: 89
-Accessibility: 56
-Best Practices: 73
-SEO: 82

Constraints
-Perfect at 320px wide: nothing cut off, no horizontal scrolling, tap targets at
least 44px

Feature Pitch
Event detail view with save event. Like in Mobile Screens, clicking a card shows the full description, time, location and other information.