/* ============================================================
   WILDFIRE RESILIENCE SCROLLYTELLING — MAIN SCRIPT

   Uses Scrollama (loaded via CDN in index.html) to detect
   when each text step enters the viewport, then:
     1. Highlights the active step (adds .is-active class)
     2. Calls a section-specific update function so you can
        change the sticky graphic for that step

   How Scrollama works:
   - It watches each .step element using IntersectionObserver
   - When a step crosses the "offset" threshold (we use 0.5,
     meaning halfway up the screen), it fires onStepEnter
   - We use that callback to update visuals and highlight text
   ============================================================ */


// ---- 1. Set up one Scrollama instance per section ----
// We create a separate Scrollama for each <section class="scrolly">
// so each section's graphic updates independently.

function initScrollama() {
  // Find all scrollytelling sections on the page
  const sections = document.querySelectorAll('.scrolly');

  sections.forEach(section => {
    // Create a new Scrollama instance for this section
    const scroller = scrollama();

    scroller
      .setup({
        // Only watch .step elements inside THIS section
        step: section.querySelectorAll('.step'),

        // Trigger when the step is 50% into the viewport
        offset: 0.5,

        // Set to true to enable onStepProgress (0→1 within a step).
        // Useful later for continuous animations. Off for now.
        progress: false,

        // Debug mode draws a line on screen showing the trigger offset.
        // Set to true while developing, false for production.
        debug: false,
      })
      .onStepEnter(handleStepEnter)
      .onStepExit(handleStepExit);
  });

  // Recalculate positions if the window is resized
  window.addEventListener('resize', () => {
    // Scrollama handles resize internally, but if you add
    // custom layout logic later, put it here.
  });
}


// ---- 2. Step enter callback ----
// Called every time a step crosses the offset threshold.

function handleStepEnter(response) {
  // response.element — the .step DOM element that just entered
  // response.index   — its index within this Scrollama instance
  // response.direction — "up" or "down"

  // Remove .is-active from all steps in this section,
  // then add it to the current step. This controls the
  // opacity transition defined in CSS.
  const section = response.element.closest('.scrolly');
  section.querySelectorAll('.step').forEach(step => {
    step.classList.remove('is-active');
  });
  response.element.classList.add('is-active');

  // Get the step ID (e.g., "1.3") and section number (e.g., "1")
  const stepId = response.element.dataset.step;
  const sectionNum = response.element.dataset.section;

  // Call the graphic update function for this section.
  // This is where you'll add logic to change the sticky
  // graphic based on which step is active.
  updateGraphic(sectionNum, stepId, response.direction);
}


// ---- 3. Step exit callback ----
// Called when a step leaves the offset threshold.
// Useful for cleanup or reverse animations.

function handleStepExit(response) {
  // For now, we don't need to do anything here.
  // The enter callback handles all state changes.
  // If you later need "undo" behavior when scrolling
  // back up, add it here.
}


// ---- 4. Graphic update function ----
// This is the central place where scroll position maps to
// visual changes. Right now it just logs to the console
// so you can see it working. Replace the console.log with
// real visual updates as you build each section.

function updateGraphic(sectionNum, stepId, direction) {
  // Log the current step for development/debugging
  console.log(`Section ${sectionNum} → Step ${stepId} (scrolling ${direction})`);

  // ----- Section-specific graphic updates -----
  // Uncomment and fill in as you build each section's visuals.

  // switch (sectionNum) {
  //   case '1':
  //     updateSection1(stepId, direction);
  //     break;
  //   case '2':
  //     updateSection2(stepId, direction);
  //     break;
  //   case '3':
  //     updateSection3(stepId, direction);
  //     break;
  //   case '4':
  //     updateSection4(stepId, direction);
  //     break;
  //   case '5':
  //     updateSection5(stepId, direction);
  //     break;
  //   case '6':
  //     updateSection6(stepId, direction);
  //     break;
  // }
}


// ---- 5. Placeholder section update functions ----
// Each of these will eventually contain the logic to update
// that section's sticky graphic. Stubbed out for now.

// function updateSection1(stepId, direction) {
//   // Counter/ticker: fade in big numbers as steps progress
// }

// function updateSection2(stepId, direction) {
//   // Domino cascade: reveal boxes and arrows step by step
// }

// function updateSection3(stepId, direction) {
//   // Social dilemma: show choice cards, reveal payoff matrix
// }

// function updateSection4(stepId, direction) {
//   // Game showcase: swap game screenshots and descriptions
// }

// function updateSection5(stepId, direction) {
//   // Quotes/results: display pull quotes and data comparisons
// }

// function updateSection6(stepId, direction) {
//   // Call to action: reveal CTA tiles
// }


// ---- 6. Initialize everything when the page loads ----

document.addEventListener('DOMContentLoaded', () => {
  initScrollama();
  console.log('Scrollama initialized — scroll to see step triggers in the console.');
});
