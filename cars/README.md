# Car photos for the Shorts pipeline

Drop one PNG or JPG per car here (side view if possible, clean studio/transparent background, no watermark, images you have the right to use).
Name each file `YEAR-make-model.ext`, e.g. `2015-audi-s3.png`, `2004-subaru-wrx-sti.jpg`.
Automated runs rotate through the cars in this folder, use the least recently featured one, and cut out / flip / scale it as needed.
Optional: a text file with the same name (e.g. `2015-audi-s3.txt`) with notes (stock power, average used price, a few plausible mods or rivals).

## CUTOUT QUALITY (owner rule, Dec 14): every cut-out car must look clean
Before a cut-out car is used in any video, fix or reject it. Check it composited on BOTH a dark and a bright flat background, at full size and zoomed to 300% on the wheels, windows, roofline, bumpers and mirrors. It must have none of:
- original background showing through or around the car (bricks, stairs, trees, sky, other cars), including through side windows, behind the pillars and between spokes;
- dark or light fringe/halo along the edge, leftover blobs, chopped-off bumpers, mirrors, antennas or wheel bottoms, jagged or stair-stepped edges, missing wheel-arch shadow;
- smeared, blurred or painted-over areas, watermarks, plate or text artifacts.
Clean-up recipe: GrabCut then refine the matte (feather 1-2 px, erode 1 px to remove fringe, keep the largest connected component, fill holes); where the original background is visible through the glass, repaint the glass area with a plausible dark neutral tinted-glass gradient with a soft reflection instead of the background; add a subtle soft contact shadow under the tyres. Re-measure anchors after any change. If a photo cannot be made clean (heavy reflections, cluttered background, cropped car), do not use it: choose another car or another photo, and note in the car's .txt that it is rejected. Cars flagged `NEEDS RECUT` in their .txt must be re-cut cleanly before their next use.
