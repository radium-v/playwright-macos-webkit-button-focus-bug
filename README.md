# Playwright WebKit on MacOS Button Focus Bug

This repository demonstrates an issue with Playwright's WebKit browser on MacOS, where the focus does not move between buttons when using the `Tab` key.

## Setup

Install dependencies with `npm install`, then run `npm test` to execute the tests.

## Expected Behavior

When running the tests in Chromium, Firefox, and WebKit, the focus should move between the three buttons on the page when the `Tab` key is pressed.

## Actual Behavior

When running the tests in WebKit on MacOS, the focusability of the buttons is dependent on the OS-level System Setting `System Settings > Keyboard > Keyboard navigation`. When this toggle is on, the focus moves between buttons as expected. When this toggle is off, the focus does not move between buttons.

## Workarounds

### Add a `tabindex` attribute to the buttons

This works by forcing `<button>` elements to be focusable, even when the OS-level System Setting is off. But buttons are designed to be focusable by default, so this is not a good solution. It would also be tedious to do this for every button in a large application, whether it's handled in the actual page code or in the test code.

### Set `AppleKeyboardUIMode` to `2`

Setting the `AppleKeyboardUIMode` to `2` for the `org.webkit.Playwright` domain forces the OS-level System Setting to be on, which allows the focus to move between buttons as expected. This can be done in the terminal before running the tests:

```sh
defaults write org.webkit.Playwright AppleKeyboardUIMode -int 2
npx playwright test
defaults delete org.webkit.Playwright AppleKeyboardUIMode
```

This is also a wonky solution, since it should not be necessary to change OS-level settings to get the expected behavior from a browser.

## Suggested Fix

Ideally, there would be a `launchOptions` or `args` setting in the Playwright config that can force the `AppleKeyboardUIMode` on or off for the WebKit browser.
