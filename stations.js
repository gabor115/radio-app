// The station list. This is the only file you need to edit.
//
// To add a station, copy a whole { ... }, block and change it.
//   name:  what the button says
//   color: the button's colour (dark enough for white text)
//   links: stream links, best first. They must start with https://
//          If the first one fails, the page tries the next one.
//   programme: optional. Where to read what is on air now.
//          kind: "klubradio", "mediaklikk" for the public radio stations, or
//                "azuracast" for stations that run on AzuraCast
//          url:  the schedule or now-playing feed; the page fills in {date}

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
      kind: "klubradio",
      url: "https://www.klubradio.hu/musorrend?date={date}&reverse=0",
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
      kind: "mediaklikk",
      url: "https://mediaklikk.hu/iface/broadcast/{date}/broadcast_12.xml",
    },
  },
  {
    name: "Klasszik Rádió",
    color: "#1b6840",
    links: [
      "https://radio.musorok.org/listen/klasszik/radio.mp3",
      "https://www.klasszikradio.hu/klasszik.mp3",
    ],
    programme: {
      kind: "azuracast",
      url: "https://radio.musorok.org/api/nowplaying/klasszik",
    },
  },
  {
    // No programme: the only schedule found (myonlineradio.hu) is often wrong.
    name: "InfoRádió",
    color: "#a34700",
    links: ["https://stream.infostart.hu/lejatszo/stream"],
  },
];
