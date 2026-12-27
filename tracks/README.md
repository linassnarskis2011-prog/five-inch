# Tracks for everyone

Every `.xml` file in this folder is in everyone's sim. Files that start with `m-` come from the track mailbox: people share them from inside the sim, and GitHub looks for new ones every so often.

To share a track, open **Fly** in the sim, drop the file on **Add a track** and press **Share with everyone**.

To take a track away again, press **Remove for everyone** in the sim. A file here without `m-` in front can also be deleted by hand.

Sizes and distances in the files are real ones. The sim draws every track at 85%, so a 5x5 ft gate is 1.30 m there.

## Trees, railings and buildings

Put them in a `<scenery>` part after the course. All of it is drawn and you can hit it.

```xml
<scenery>
  <tree x="5" y="9" height="8" width="6" kind="leaf"/>      <!-- or birch, pine -->
  <bush x="2" y="4" height="1.5" width="2"/>
  <railing points="0,0 10,0 10,8" height="1.9"/>             <!-- also wall and hedge -->
  <building x="20" y="30" heading="15" width="12" depth="8" height="6" color="white"/>
</scenery>
```

Also: shelter, tent, block, car, van, goal, pole, lamp, bench, table, cone. Something the sim does not know is left out, and the sim says so.

## Other gates

Any gate can have its own size: `size="7x6"`, `size="200x180 cm"`. New ones are `hoop` (round, `size="2 m"`), `arch` (`size="4x3 m"`) and a `ladder` with `levels="2"` to `"4"`.

## Your own gates, out of beams

`beam="0.2"` on a `gate`, `raised` or `dive` makes it a frame of beams that thick (in metres), in any color. `height` is its lower edge, `shape="hex"` gives it six sides.

```xml
<gate id="A" x="0" y="0" heading="0" size="2x2 m" beam="0.2" color="#ff8800" height="0.5"/>
<gate id="B" x="0" y="12" heading="0" size="2x2 m" beam="0.2" color="#00aaff" shape="hex"/>
```

In `<scenery>`, `<beam>` is one free beam, slab or ramp. Its size is across x along x up, `height` is its middle, `pitch` lifts the far end and `roll` lowers the right side. `<paint>` is a flat color on the grass; a second ring cuts a hole in it.

```xml
<beam x="5" y="9" height="3" size="6x0.2x0.2" heading="20" pitch="0" roll="0" color="#9900ff"/>
<paint color="#cc0000" points="0,0 9,0 9,5; 2,2 4,2 4,4"/>
```

These need Five Inch 8.3 or newer.
