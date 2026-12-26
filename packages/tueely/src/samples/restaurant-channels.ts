// What the sample restaurant posts from its kitchen, the way it would arrive
// from a channel of its own on Telegram, and a page of plain tones to try
// the player and playlists with. The photos, the card and the tones are the
// demo's own files: see fit.ts for a site without them.
import { slugify } from "../core/index.js";
import type { SampleClock } from "./clock.js";
import type { SampleRow, SampleTable } from "./sql.js";

/** The channel the notes come from. It's private and made up, so nothing here links to it: the button to join goes to Telegram's own front page. */
const KITCHEN = "telegram:-1000000000001";
const JOIN = "https://t.me/";

interface Note {
  readonly at: string;
  readonly title?: string;
  readonly text: string;
  readonly tags?: readonly string[];
  /** Names of photos, each with its width and height. */
  readonly photos?: readonly (readonly [name: string, width: number, height: number])[];
  readonly file?: { readonly name: string; readonly type: string; readonly size: number };
}

export function restaurantChannels(clock: SampleClock): SampleTable[] {
  const on = (daysAgo: number, time: string) => clock.at(clock.day(-daysAgo), time);
  // From the newest to the oldest.
  const notes: readonly Note[] = [
    { at: clock.minutes(-95), text: "Forty out, and the rye is back. The first ones are cool enough to cut in ten minutes.", tags: ["Bread"], photos: [["loaves", 1300, 867]] },
    { at: on(1, "15:10"), text: "Romanesco from the market, so it's on a pizza tonight: lemon, chilli, a lot of pepper. There's enough for about twenty.", tags: ["Tonight"] },
    {
      at: on(3, "13:40"),
      text: "Eleven of you at the class this time, and one very small helper who ate the basil. The next [dough class](to:events.index) still has room.",
      tags: ["Classes"],
      photos: [
        ["class", 1300, 867],
        ["dough", 1300, 867],
        ["herbs", 880, 1100],
      ],
    },
    {
      at: on(3, "14:05"),
      title: "The dough, on one page",
      text: "What everyone takes home from the class, for whoever has lost theirs. Print it and put it on the fridge.",
      tags: ["Bread", "Classes"],
      file: { name: "dough-card.pdf", type: "application/pdf", size: 115_534 },
    },
    {
      at: on(6, "09:20"),
      title: "How to keep a loaf",
      text: "- **The first day:** cut side down on the board. No bag.\n- **Two days after that:** a paper bag, or a clean tea towel.\n- **Any longer:** slice it, freeze it, and toast it straight from the freezer.\n\nNever the fridge. It goes stale there faster than on the counter, and nobody believes this until they've tried.",
      tags: ["Bread"],
    },
    { at: on(8, "20:32"), text: "The pass at half past eight. Nobody's talking, which means it's going well.", photos: [["pass", 880, 1100]] },
    {
      at: on(10, "11:15"),
      title: "About the black spots",
      text: "Somebody asked, so: they're meant to be there. The stone is at 430 degrees and the dough is wet, so it blisters, and the blisters catch. That's where the taste is.\n\nIf you'd like yours paler, say so when you order. It comes out ten seconds sooner.",
      tags: ["Questions"],
    },
    {
      at: on(13, "12:05"),
      text: "Brunch, as it looked from table twelve. Everything in these is on [the menu](to:catalog.index), and the pancakes went first.",
      tags: ["Brunch"],
      photos: [
        ["brunch-table", 1300, 867],
        ["pancakes", 880, 880],
        ["egg-toast", 880, 880],
        ["avocado-toast", 880, 880],
        ["coffees", 880, 880],
        ["fruit-bowl", 1300, 867],
      ],
    },
    { at: on(15, "10:30"), text: "No four cheese for a few days. The people with the goats are on holiday, and they've earned it.", tags: ["Tonight"] },
    { at: on(18, "16:45"), text: "New boxes. They hold the heat ten minutes longer, and they go in the compost, grease and all.", photos: [["pizza-box", 1300, 867]] },
    { at: on(21, "17:20"), text: "Made at three, gone by nine. If you want to be sure of one, tell us when you [book](to:bookings.index).", tags: ["Tonight"], photos: [["tiramisu", 880, 880]] },
    { at: on(25, "09:05"), text: "Lost: one small green mitten, by the door. Found: three umbrellas, and a very good book about owls. They're behind the counter." },
    {
      at: on(29, "10:00"),
      title: "The oven, hour by hour",
      text: "1. **Six:** lit, with oak.\n2. **Seven:** bread, while it's still climbing.\n3. **Eleven:** pizza, once the stone is at 430 degrees.\n4. **Four:** roasts, on the way down.\n5. **Eleven at night:** tomorrow's beans, in what's left of the heat.",
      tags: ["Bread", "Questions"],
    },
  ];
  // [file, title, seconds, bytes, what it's for]
  const tones = [
    ["two-tones", "Two tones, taking turns", 60, 240_336, "A low one and a high one, a second each."],
    ["a-step-every-minute", "A step higher every minute", 300, 1_200_384, "It goes up each minute, so you can hear where you are after skipping ahead. Leave halfway and come back: it starts where you stopped."],
    ["tone-250", "Low to high, part 1: 250 hertz", 20, 80_352, "If this one is quiet, the speaker is small. Low tones need a bigger one."],
    ["tone-500", "Low to high, part 2: 500 hertz", 20, 80_352, ""],
    ["tone-1000", "Low to high, part 3: 1,000 hertz", 20, 80_352, "What television used to play when nothing was on."],
    ["tone-2000", "Low to high, part 4: 2,000 hertz", 20, 80_352, ""],
    ["tone-4000", "Low to high, part 5: 4,000 hertz", 20, 80_352, "An oven timer beeps about this high."],
    ["left-only", "Left and right, part 1: the left side", 15, 90_436, "For headphones, or two speakers."],
    ["right-only", "Left and right, part 2: the right side", 15, 90_436, ""],
    ["left-and-right", "Left and right, part 3: taking turns", 30, 180_401, "The low one is on the left and the high one on the right."],
  ] as const;
  // A series makes its own playlist as it comes in. Here it's come in already.
  const playlists = [
    { id: "low-to-high", title: "Low to high", series: "low to high", text: "One steady tone at a time, from a low hum to a whistle." },
    { id: "left-and-right", title: "Left and right", series: "left and right", text: "Whether each side of your headphones does its own work." },
  ] as const;

  const posts: SampleRow[] = [];
  const files: SampleRow[] = [];
  for (const [index, note] of notes.entries()) {
    const number = notes.length - index;
    const id = `note-${number}`;
    posts.push({
      id,
      page_id: "oven-notes",
      // As a post's own address is made: from its title, or its first words.
      slug: slugify((note.title ?? note.text).split(" ").slice(0, 8).join(" ")),
      kind: note.file ? "file" : note.photos ? "photo" : "text",
      title: note.title ?? "",
      text: note.text,
      tags: note.tags ? `|${note.tags.join("|")}|` : "",
      posted_at: note.at,
      source: `${KITCHEN}:${number}`,
      position: number,
      created_at: note.at,
    });
    for (const [at, [name, width, height]] of (note.photos ?? []).entries()) files.push({ id: `${id}-${at + 1}`, post_id: id, kind: "photo", url: `/photos/${name}.webp`, content_type: "image/webp", width, height, position: at + 1 });
    if (note.file) files.push({ id: `${id}-1`, post_id: id, kind: "file", url: `/files/${note.file.name}`, name: note.file.name, content_type: note.file.type, size: note.file.size, position: 1 });
  }
  for (const [index, [name, title, seconds, size, text]] of tones.entries()) {
    posts.push({ id: `tone-${name}`, page_id: "sound-check", slug: name, kind: "sound", title, text, posted_at: on(40, "09:00"), position: index + 1, created_at: on(40, "09:00") });
    files.push({ id: `tone-${name}-1`, post_id: `tone-${name}`, kind: "sound", url: `/audio/${name}.mp3`, name: `${name}.mp3`, content_type: "audio/mpeg", seconds, size, position: 1 });
  }

  return [
    {
      table: "channels_pages",
      rows: [
        {
          id: "oven-notes",
          slug: "oven-notes",
          title: "Oven notes",
          text: "What's coming out, what the market had, and answers to things people ask at the counter. We write it on Telegram as it happens, and it's here a second later.",
          image_url: "/photos/fire.webp",
          image_alt: "A wood fire burning inside the brick oven",
          join_url: JOIN,
          sort: "newest",
          position: 1,
        },
        {
          id: "sound-check",
          slug: "sound-check",
          title: "Sound check",
          text: "Plain tones, to try the player with. Press play, then open another page or turn the screen off: it keeps going.",
          sort: "order",
          position: 2,
        },
        ...playlists.map(({ id, title, series, text }, index) => ({ id, slug: id, title, text, sort: "oldest", parent_id: "sound-check", names: title, series, position: index + 1 })),
      ],
    },
    { table: "channels_sources", rows: [{ id: KITCHEN, page_id: "oven-notes", kind: "channel", title: "Sunday Oven, the kitchen", last_at: clock.minutes(-95), created_at: on(60, "10:00") }] },
    // Every week, on days of their own: from Monday, 0.
    {
      table: "channels_times",
      rows: [
        { page_id: "oven-notes", weekday: 2, starts_at: "19:30", title: "Ask the baker", text: "Bring the loaf that went wrong, and we'll work out why." },
        { page_id: "oven-notes", weekday: 5, starts_at: "10:00", title: "The market, before it's gone", text: "What's good this week, and what we'd do with it." },
        { page_id: "oven-notes", weekday: 6, starts_at: "16:00", title: "Cook along", text: "One dish, start to finish. What you need is in the notes the day before." },
      ],
    },
    { table: "channels_posts", rows: posts },
    { table: "channels_files", rows: files },
    { table: "channels_listed", rows: playlists.flatMap((list) => tones.filter(([, title]) => title.startsWith(list.title)).map(([name], index) => ({ list_id: list.id, post_id: `tone-${name}`, position: index + 1 }))) },
  ];
}
