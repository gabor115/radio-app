// The station list. This is the only file you need to edit.
//
// To add a station, copy a whole { ... }, block and change it.
//   name:  what the button says
//   color: the button's colour (dark enough for white text)
//   links: stream links, best first. They must start with https://
//          If the first one fails, the page tries the next one.
//   programme: optional. Where to read what is on air now, one of:
//          page + selector: the station's web page, and the CSS selector of
//            the text on it
//          schedule: the daily schedule of a Hungarian public radio station
//            (mediaklikk.hu). {date} is filled in by the page.
//          This works only if that site lets other sites read it.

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
  {
    name: "Bartók Rádió",
    color: "#0b4f8a",
    links: [
      "https://mr-stream.connectmedia.hu/4741/mr3.mp3",
      "https://icast.connectmedia.hu/4741/mr3.mp3",
    ],
    programme: {
      schedule: "https://mediaklikk.hu/iface/broadcast/{date}/broadcast_12.xml",
    },
  },
];
