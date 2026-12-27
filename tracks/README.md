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
