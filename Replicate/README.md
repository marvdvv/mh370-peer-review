# Repeat the MH370 drift study

These files recalculate the study's 1,440 saved paths and compare each one with the saved result.

| Folder or file | What is in it |
|---|---|
| `data/debris.json` | The debris list, with places, dates and sources |
| `data/*-manifest.json` | Where each ocean and wind record came from, and its fingerprint |
| `code` | The calculation code used by the app |
| `paths` | Every saved path, with the exact settings used for it |
| `unpack.py` | Takes the ocean and wind records out of the app and checks their fingerprints |
| `repeat.mjs` | Recalculates the paths and compares them with the saved ones |
| `maldives.py` | Measures how close the passing paths end to, and pass by, the Maldives island chain |

## Steps

You need the Ocean Backtrack app, Python 3 and [Node.js](https://nodejs.org).

1. Download this repository and open Terminal in this `Replicate` folder.
2. Unpack the ocean and wind records (436 MB):

   ```
   python3 unpack.py "/Applications/Ocean Backtrack.app"
   ```

3. Repeat one piece of debris:

   ```
   node repeat.mjs official-04
   ```

   To repeat every piece, leave out the name. That takes much longer.

Each line shows how many paths passed, how many passed in the study, and the largest distance between the new and saved end points.
