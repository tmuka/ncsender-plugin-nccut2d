## What's Changed

### ✨ Improvements
- **Typeable − value + fields** for the tab count, tab size and chamfer width (the shared unit-input library, v0.1.6), and the dialog no longer jumps to the top when you press + or −.
- **A Stock button** beside the stock thickness fills in the stock thickness saved in Spoilboard Toolbox. It only shows when Spoilboard Toolbox is installed, on, and has one.
- **Pen and drag knife** are offered in the tool menu for lines, cut-outs and insides. They draw at a steady feed with no spindle speed, plunge straight down, and show in the preview as a holder with a pointed tip; the pen's ink and the knife's slit are drawn dark so they read on wood.
- **Fullscreen, balanced cards** in landscape and portrait.

### ⚙️ Feeds
- Starting feeds now come from the shared `ncsender-feeds` library, the same numbers as ncCAM. Wood and MDF are within 1 mm/min of before; **aluminum and plastic (acrylic) start 50% faster**. Plunge is also held to the machine's $112.
- Laser support is not part of ncCut2D; use ncLaser for lasers.
