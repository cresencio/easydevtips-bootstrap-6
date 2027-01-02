# Lesson 03: Pricing cards that survive longer copy

Continue the same page from Lesson 02. The starter already has fictional sample plans with intentionally unequal copy. The finished page adds two Bootstrap utilities; all navigation and practice interactions remain independent. No account, AI assistant, package install, payment flow or extra JavaScript.

## Work through the lesson

1. Open [start/index.html](start/index.html) using the repository's HTTP preview instructions. At 320px the cards stack; at 768px or wider they share a row. Notice the different card heights and final labels.
2. Add `h-100` to each `article.card`. Card heights on a shared row should now match, without constraining the content to a fixed height.
3. Add `mt-auto` to each final “Best for” paragraph. In Bootstrap 6.0.0-alpha.1 the card body is already a growing flex column, so auto top margin uses the extra space. Do not add a resize handler or fixed pixel heights.
4. Double the Workshop description and add another list item. Compare the layout at 320px, 767px, 768px and 1280px and at browser zoom. Compare with [finish/index.html](finish/index.html).
5. Try the old Bootstrap 5 class `col-md-4` in place of `md:col-4` on all three columns. Observe the breakpoint regression, then restore the Bootstrap 6 class. This is a deliberately seeded mistake, not recorded AI output.

## Caption-only recording

| Shot | Caption | Show |
| --- | --- | --- |
| 1 | Real content doesn't arrive in equal lengths. | Starter cards of different heights next to one another. |
| 2 | Let the grid determine the row height. | Add h-100 to each card, then resize. |
| 3 | Use the flexible card body, not fixed heights. | Add mt-auto and compare the final labels. |
| 4 | Bootstrap 5 and 6 don't use the same responsive classes. | Show the intentional col-md-4 mistake, then restore md:col-4. |
| 5 | The text changed. The layout still works. | Lengthen copy, check the narrow stack and desktop row, keyboard navigation and practice tip. |

## Browser acceptance before recording

- At 320 and 767 px, one card per row; at 768 and 1280 px, three across. Compare shared-row bottom labels at desktop, not alignment across vertically stacked mobile cards.
- Long text and browser zoom fit without clipping or horizontal page scrolling. With longer copy, all content remains readable.
- Keyboard: skip link and navigation reach the matching sections; mobile Menu opens/closes, links are reachable when expanded, focus stays visible; practice tip opens independently. Existing practice completion updates the status.
- Block the pinned CSS and then module independently, with reload; navigation remains usable. Restore assets before assessing grid behavior.
- Check Console and Network. The same CSS and module pins and integrity attributes from Lesson 02 are retained. No dependency change.

[Bootstrap 6 Alpha 1 card source](https://github.com/twbs/bootstrap/blob/v6.0.0-alpha.1/scss/_card.scss) is the version-specific reference. This is a draft lesson: browser and recording acceptance are still required.
