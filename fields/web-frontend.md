# Web and frontend

## Page parts

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Hero section | Large first block with headline and main button | "the big top part" | Build a hero section with a headline, one-line subhead and a single CTA.
CTA | Call to action, the button you want clicked | "the main button" | Make "Start free" the primary CTA and everything else secondary.
Navbar | The bar of links across the top | "the menu on top" | Add a sticky navbar that shrinks on scroll.
Hamburger menu | Three-line icon that opens navigation on phones | "the three lines thing" | Collapse the navbar into a hamburger menu below 768px.
Modal | Box over the page that must be dealt with first | "a box that pops up" | Open the edit form in a modal that closes on Escape and returns focus.
Drawer | Panel sliding in from an edge | "side popup; panel slides out from the side" | Show the cart in a right-side drawer.
Toast | Small message that disappears by itself | "a little notification" | Show a toast with an Undo action after deleting.
Tooltip | Hint shown on hover or focus | "text when I hover" | Add tooltips to icon-only buttons.
Popover | Small interactive panel attached to an element | "little box next to the button" | Show filters in a popover anchored to the Filter button.
Accordion | Sections that expand and collapse | "click to open the answer" | Put the FAQ in an accordion with one item open at a time.
Carousel | Row of items you swipe or page through | "sliding images" | Build a carousel with arrows and swipe, and no autoplay.
Breadcrumbs | Trail showing where you are in the site | "Home > Shoes > Nike" | Add breadcrumbs to product pages.
Tabs | Switch between panels in the same place | "buttons that swap content" | Split settings into tabs and keep the active one in the URL.
Skeleton screen | Gray shapes shown while content loads | "gray boxes when loading" | Use a skeleton screen instead of a spinner for the feed.
Combobox | Input with a searchable dropdown | "dropdown I can type in" | Replace the country select with a combobox.
Badge | Small label showing status or a count | "the little red number" | Show the unread count as a badge on the bell icon.
Command palette | Keyboard-opened search for any action | "the Ctrl+K thing" | Add a command palette on Ctrl+K for navigation and actions.

## Behavior

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Responsive design | Layout adapts to screen size | "should work on phone too" | Make it responsive at 375px, 768px and 1280px.
Breakpoint | Width at which the layout changes | "when it gets small" | At the 768px breakpoint, switch from three columns to one.
Infinite scroll | More items load as you scroll | "keeps loading like Instagram" | Use infinite scroll for the feed and restore position on back.
Pagination | Splitting results into pages | "page 1, 2, 3" | Add pagination with 20 items per page.
Lazy loading | Loading things only when needed | "don't load it all at once" | Lazy load images below the fold.
Debounce | Wait until input stops before acting | "it searches on every letter" | Debounce the search input by 300ms.
Optimistic UI | Show success before the server confirms | "make the like instant" | Use optimistic UI for likes and roll back on failure.
Form validation | Checking input before accepting it | "check they filled it right" | Validate on blur and show inline errors under each field.
Drag and drop | Moving items by dragging | "move the cards around" | Add drag and drop between columns, with a keyboard alternative.
Sticky positioning | Element stays visible while scrolling | "keep it stuck on top" | Make the table header sticky.
Deep link | URL that opens an exact view or state | "share this exact screen" | Put the filters in the URL so any view can be deep linked.
Dark mode | Dark color theme | "black version" | Add dark mode that follows the system setting, with a manual toggle.

## Under the hood

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Component | Reusable piece of UI | "same card everywhere" | Extract the product card into a reusable component.
Props | Inputs passed to a component | "change the text each time" | Give the Button props for variant, size and loading.
State | Data that changes while the app runs | "it should remember what I clicked" | Keep the selected tab in state.
State management | How shared state is stored and updated | "two pages show different numbers" | Move cart data into one shared store as the single source of truth.
SPA | Single-page app that updates without full reloads | "doesn't refresh the page" | Build this as an SPA with client-side routing.
SSR | Server-side rendering, HTML built per request | "Google can't see my page" | Use SSR for product pages so they are indexable.
SSG | Static site generation, pages built ahead of time | "it never changes, make it fast" | Use SSG for the blog.
Hydration | Making server-sent HTML interactive | "hydration error" | Fix the hydration mismatch by rendering the date only on the client.
Design tokens | Named values for colors, spacing and type | "same colors everywhere" | Define design tokens as CSS variables and use only those.
Flexbox | CSS layout along one row or column | "center it" | Use flexbox to center the card both ways.
CSS Grid | CSS layout in rows and columns | "boxes in a grid" | Use CSS Grid with auto-fit columns at least 240px wide.
Z-index | Which element sits on top | "it's hiding behind" | The dropdown is behind the header. Fix the z-index stacking context.
Overflow | Content larger than its box | "text goes outside the box" | Fix the horizontal overflow on mobile.
Bundle size | Amount of code the browser downloads | "site is heavy" | Analyze bundle size and remove the biggest unused dependencies.
Core Web Vitals | Google's speed and stability measures (LCP, INP, CLS) | "my website is slow" | Improve Core Web Vitals, starting with LCP on the home page.
Layout shift | Content jumping as things load | "page jumps around" | Prevent layout shift by reserving image dimensions.
PWA | Website installable like an app | "website but as an app" | Turn this into a PWA that works offline.
