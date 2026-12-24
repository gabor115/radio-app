// The station list. This is the only file you need to edit.
//
// To add a station, copy a whole { ... }, block and change it.
//   name:  what the button says
//   color: the button's colour (dark enough for white text)
//   links: stream links, best first. They must start with https://
//          If the first one fails, the page tries the next one.
//   programme: optional. Where to read what is on air now:
//          page is the station's web page, selector is the CSS selector of the
//          text on it. This works only if that site lets other sites read it.

const STATIONS = [
  {
    name: "Klubrádió",
    color: "#b3132b",
    links: [
      "https://stream.klubradio.hu:8443/bpstream",
      "https://stream.klubradio.hu:8443/",
      "https://stream.klubradio.hu:8443/32aac",
      "https://stream.klubradio.hu:8443/32kbit",
    ],
    programme: {
      page: "https://www.klubradio.hu/adas?hanganyag_id=live",
      selector: ".audio-player-top .botom",
    },
  },
];
