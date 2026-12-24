# Rádió

A one-page internet radio for the iPhone Home Screen. There is no build step and no server.

**Add or change a station:** edit `stations.js` on GitHub (pencil icon), then "Commit changes".
The live page follows within about ten minutes. Stream links must start with `https://`.

**Put it on an iPhone:** open the page in Safari, tap Share, then "Add to Home Screen".

**Weekly check:** every Tuesday GitHub tests all stream links and programmes, and opens an issue if something
stopped working. The latest result is in `.github/last-check.md`. Saving it also keeps the check running, because
GitHub pauses scheduled checks after 60 days without changes to the repository.
