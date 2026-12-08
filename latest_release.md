## What's Changed

### ✨ Improvements
- **V-carve on the line:** a new cut that runs a V-bit along the middle of your lines (or any shape's outline) to a depth you set. It picks a V-bit from your Tool Library (a bit already in use, else the angle nearest 90° that reaches the depth), and the step shows how wide the groove is at the top.
- **Turn and flip the drawing** in step 1: Turn 90, Flip X and Flip Y, so you can swap the X and Y axes or mirror a part.
- **Stronger tabs:** the roughing pass now leaves its tabs where the finishing pass lifts, so the tool no longer cuts a tab's ends away.
- **Stock and zero** are shown on Preview & Load, as in ncCAM.
- **Recent drawings** now list only ncCut2D's files and live in ncCut2D's own browser storage (your earlier drawings are copied over once).
- **Smaller bits keep their chip load** (ncsender-feeds 0.2.0), and the +/- steppers are updated (ncsender-unit-input 0.1.9).
