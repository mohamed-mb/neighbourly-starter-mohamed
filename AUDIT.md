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
1.<div> is used instead of <header>,<article>- semantic tags missing
2.There is no required, autocomplete properties in input tags
3.aria properties missing
4.<span> inside button - no need
5.!important in heading is not needed
6.<input> and <select> width is not proper
7.width:1100px is alowing horizontal scrolling
8.form is having fixed width
9.= is used instead of == or ===
10.e.preventDefault() is missing so, the default workflow propogates
11.innerHTML is used instead of textContent in sucess
12.search logic is not case insenstive
13.No error handling
14.response.json() isn't awaited
15.No response.ok
16.No JSON.stringify before storing in local storage




Lighthouse Scores
-Performance: 89
-Accessibility: 56
-Best Practices: 73
-SEO: 82

Constraints
-Perfect at 320px wide: nothing cut off, no horizontal scrolling, tap targets at
least 44px

Feature Pitch