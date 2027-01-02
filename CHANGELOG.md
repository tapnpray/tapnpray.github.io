
# Changelog
All notable changes to this project will be documented in this file.

## [1.25.1] - 2027-01-02

### Changed
- **Hope's voice comes first.** When something is read aloud while a calm sound is playing, the sound drops far below the voice, and comes back by itself about a second after the reading stops. It works for the daily verse, the Bible, The path and explanations. An iPhone doesn't let a web page change the volume, so there the app changes to a much quieter copy of the same sound.

## [1.25.0] - 2027-01-02

### Added
- **Eight calm sounds to choose from:** Quiet piano, Gentle guitar, Warm strings, Campfire, Ocean waves, Soft rain, Little stream and Summer night. Tap the leaf on the home screen and a pop-out shows them all; tap one to hear it, or **No sound** to stop. They are in **Settings** too.

### Changed
- The leaf opens the choices instead of starting a sound straight away.
- The calm sounds are quieter than Hope's voice on every phone, so they can play under her reading. On an iPhone the old one played at full volume.

### Removed
- **The old calm sound** (`sounds/calm.mp3`), which came from the internet. The new ones were made for Tap N Pray with Suno, on a paid plan, and prepared with `tools/calm_sounds.py`.

## [1.24.0] - 2027-01-02

### Added
- **Save in the cloud.** A new switch in Settings, off until you turn it on, keeps a copy of your notes, highlights, favorites, chapters read, Bible plan, circles, streak and settings, so a lost phone doesn't lose them. There's no account or email: you get a private code of six words.
- **Bring it to another phone.** Tap **I have a code** and scan the square from your first phone, or type the six words, with suggestions as you type. What's on both phones is joined, and they keep in step after that, including things you remove.
- **Your Bible plan saves itself.** With it on, each step you finish is saved a few seconds later, and again when you leave the app. It catches up by itself after you've been offline.
- Everything is locked on your phone with your code before it's sent, so the stored copy can't be read without the six words. A lost code can't be recovered. Turning it off lets you keep or delete the copy.

### Changed
- Help and the privacy notes say what is saved in the cloud and what isn't.

## [1.23.0] - 2027-01-02

### Added
- **Hope reads the whole Bible.** All 66 books are now read by Hope, with each verse highlighted as she reads. Before, only the daily verses and the four Gospels were. The 1,100 new chapters are about 76 hours of listening together with the Gospels, and they come from our own storage at Cloudflare, because they're too big to keep with the site.
- **Save a book to listen offline.** In **Books**, choose a book and tap **Save** under its chapters. It shows the size first, can be stopped and picked up again, and stays when the site updates. Settings can remove every saved book at once, and **Erase everything** clears them too.

## [1.22.0] - 2027-01-02

### Changed
- **The ribbons say what they are.** The blue ribbon now reads **Today**, and tapping it brings today's verse to the middle of the page. The red ribbon reads **Save**; tap it and it drops down and reads **My place**. The messages that follow are in plainer words too.

## [1.21.0] - 2027-01-02

### Changed
- **The Bible's tips wait for you.** The card that shows how to turn pages, find a book, keep a verse and highlight no longer fades away by itself. **Got it** closes it until you next open Tap N Pray, and **Don't show again** puts it away for good. Settings has a **Tips in the Bible** switch to bring it back, and the choice travels with "Copy to another phone".

## [1.20.0] - 2027-01-02

### Added
- **The words of Jesus in red.** In the Bible, everything Jesus says is now printed in red, as in a red-letter Bible: 2,035 verses in the Gospels, Acts, 1 and 2 Corinthians and Revelation. Where a verse also has the storyteller or someone else speaking, only His words are red. The red is softer on dark pages.

## [1.19.0] - 2027-01-02

### Added
- **The whole Gospel of Matthew, explained.** With its 1,071 verses, every verse of all four Gospels now has **Explain this verse**, in simple words and with the old King James words explained. They load the first time you open Matthew and then work offline.

## [1.18.0] - 2027-01-02

### Added
- **The whole Gospel of Luke, explained.** All 1,151 verses, from before the first Christmas to the empty tomb, now have **Explain this verse**, in simple words and with the old King James words explained. They load the first time you open Luke and then work offline.

## [1.17.0] - 2027-01-02

### Added
- **The whole Gospel of Mark, explained.** All 678 verses now have **Explain this verse**, in simple words and with the old King James words explained. They load the first time you open Mark and then work offline.

## [1.16.0] - 2027-01-02

### Added
- **Share your note with the verse.** When a verse has a note, the share screen shows **Include my note**. Turn it on and the note goes on the picture in the same handwriting as on your page, and along with **Copy text**. It's off every time you open the screen, so a note is never shared by accident.
- **An explanation always says it's an explanation.** Saved explanations are marked **Explanation** on the page, in "Verses I have kept" and in copied text, and shared pictures say **Explanation** or **My note** above the handwriting. Ones you already saved get the mark too. The explanation itself opens as "Explanation of Psalm 145:9" and says it isn't Scripture.

### Fixed
- The logo on the plain paper picture is now all black. Its white letters couldn't be seen on the paper.
- With the phone held sideways, the picture on the share screen is large enough to see.

## [1.15.0] - 2027-01-02

### Added
- **The whole Gospel of John, explained.** Every one of its 879 verses now has **Explain this verse**, in simple words and with the old King James words explained. They load the first time you open John and then work offline.

## [1.14.0] - 2027-01-02

### Added
- **Explain this verse.** Tap a verse, and any of the daily verses now offers a short explanation in simple words. **Save as a note** writes it under the verse, and if you already have a note there it is added below your own words. **Listen** reads it with your phone's voice.
- All 128 daily verses have one. They're written ahead of time, checked against the chapter around them, and work offline. Old King James words are explained along the way.
- Notes can be twice as long, up to 800 characters.

## [1.13.3] - 2027-01-01

### Changed
- **More room for the words.** The six tabs on the side of the Bible are gone from the page, and the text uses the space. The same six parts are along the top of **Books**, which opens at the part you're reading.

## [1.13.2] - 2027-01-01

### Changed
- **A clear page while it turns.** The buttons at the foot of the Bible fade out as soon as a page starts to turn and come back when it lands, so nothing sits on top of the curling paper.

## [1.13.1] - 2027-01-01

### Changed
- **A simpler menu.** Four rows in place of eight: Open the Bible, Bible plan, Verses I have kept and Share this verse, with Settings, Help and Donate at the foot.
- **The verse stays in view** above the open menu on most phones.
- **Bible plan** shows today's circle and the minutes left right in the menu. Inside it are Today's circle, your week and your day streak.
- **About** and the copyright line are at the foot of Help.
- Hope and the calm sound are where they already were, on either side of the menu button.

## [1.13.0] - 2027-01-01

### Added
- **Settings.** One screen, first at the foot of the menu, with the choices that were spread around the app.
- **Evening reminder.** Off until you turn it on. Pick a time, and your phone reminds you at most once a day, only when that day's circle is still open. Turn it off in the same place. An iPhone needs Tap N Pray on its Home Screen first, and Settings shows the steps.
- **Page color.** Keep the Bible's page light or dark, or let it follow the evening as before.
- **Hope's pace.** Slow, normal or fast. The circle counts the minutes you really spend listening.
- **Gold circle.** Hide it from the home screen if you'd rather not see it.
- **Erase everything.** Clears all that is kept on this phone. It asks twice.
- **Copy to another phone** carries your settings. The reminder itself is turned on by hand on each phone.
- A small sender for the reminder (a Cloudflare Worker). It keeps an anonymous address for the browser, the time and the time zone, and nothing about what anyone reads.
- A Help answer about the reminder, and what the sender keeps.

## [1.12.0] - 2027-01-01

### Added
- **Today's circle.** A gold circle around the button on the home screen fills as you read or listen, and the line under the verse says how many minutes are left to close it. Finishing the day's reading closes it too.
- **The moment it closes.** Back on the home screen the circle shines, with a verse about God's word. It never interrupts a chapter.
- **Your week.** Choose **Today's circle** in the menu, or at the top of Bible plan, to see seven small circles and to pick 3, 5 or 10 minutes a day.
- Every day brings a new circle, and a missed day takes nothing away.
- **Copy to another phone** carries your circles.
- A Help answer about the circle.

## [1.11.2] - 2027-01-01

### Changed
- **The plans keep in step.** A chapter you read or hear anywhere in the Bible now moves your place in A little each day and The path to the cross too, and counts as that day's reading if it was the one waiting. Before, only the plans filled in My Bible, not the other way around.
- **No repeats.** A plan goes past chapters that are already gold, and starting a book you've partly read begins at the first chapter you haven't. A book that's all gold starts again from the beginning, and tapping an earlier chapter in the list still takes you back to read it again.
- **Not read yet** at the end of a chapter also puts your plan back where it was.
- **Copy to another phone** keeps whichever place is further on when both phones are in the same book.

## [1.11.1] - 2027-01-01

### Changed
- **One way into the Bible plan.** The menu now has a single **Bible plan** button, in place of My Bible. It opens one screen with all three choices: A little each day, The path to the cross, and My Bible. The one you're using is outlined in gold, shows how far you've come, and carries on from your place.
- My Bible and the list of books have a button back to that screen.
- The Help answers say where to find each one.

## [1.11.0] - 2027-01-01

### Added
- **The path.** Walk through Matthew, Mark, Luke or John with Hope reading to you, 3, 5 or 10 minutes at a time. Each part is a step up the hill, and the last one reaches the cross. Mark is 27 steps of about 3 minutes. Find it under **A little each day** in My Bible.
- **A listening screen** under the sky, with the verse being read large in the middle, and buttons to pause, go back 15 seconds, or read that step instead.
- **The path on the home screen hills.** While you're walking, a small path up to the cross fills with light as you go, and the line under the verse becomes "Walk with Mark". It only shows while you're on a path.
- Places to look forward to along the way, such as "Peace, be still" and "The last supper".
- Each Gospel keeps its own place, and there are still no dates to keep up with. You can switch between walking and reading at any time.
- **Copy to another phone** carries the path too.
- A Help answer about the path.

## [1.10.0] - 2027-01-01

### Added
- **A little each day.** Pick any book and 3, 5 or 10 minutes, and read it a short part at a time. Each part ends where the story pauses: at the end of a chapter or a paragraph, never in the middle of a sentence. Find it at the top of **My Bible** in the menu.
- **No dates to keep up with.** Your place waits for as long as you're away. Each book you start keeps its own place, and tapping a chapter in the list moves it.
- **Your red ribbon follows along**, and hangs further down the list of chapters as you read. If you've placed the ribbon somewhere else yourself, it stays there.
- **The line under today's verse** becomes "Read on in Mark, 3 minutes" while you're in a book. After that day's part, it goes back to the chapter around the verse.
- **Listen** reads just that day's part when you open it this way, and carries on into the next chapter when the part does.
- **Copy to another phone** carries your place in each book.
- A Help answer about reading a little at a time.

### Fixed
- While a chapter was being read aloud, the whole page slid up a little at its last verses.

## [1.9.1] - 2027-01-01

### Added
- **Update notice.** If the app has been left open and a newer version is out, a quiet line under the verse offers to refresh. Opening the app still loads the newest version by itself.
- **New icon notice on iPhone.** An iPhone keeps the old icon until the app is added again, and removing it erases the verses saved inside. People who open Tap N Pray from an old icon now get steps that copy their verses, notes, reading and streak first. It can be put away for a week or for good.
- A Help answer about updates and the icon.

### Changed
- **A new app icon.** The full Tap N Pray logo in white on a quiet sunrise sky, to match the home screen. The lettering and the praying hands now share one center line in the icon, with equal space on the left and right. The browser tab uses it too.
- iPhones and Android phones each get a version made for the way they trim icons, so the corners and the logo stay clean. Android and computers pick up the new icon by themselves or ask first.
- **Copy to another phone** now brings the day streak along.

## [1.9.0] - 2027-01-01

### Added
- **My Bible, a shelf that fills with gold.** Every chapter you read or listen to turns gold, and each of the 66 books fills up as you go. There is no schedule, so there is nothing to fall behind on. Open it from the menu, then tap a book to see its chapters. A few short books are suggested underneath.
- **One quiet line under today's verse** offers the rest of its chapter and says how long it takes, such as "Read all of Psalm 145, 2 minutes". Once you've read that, it offers the next chapter.
- **The end of each chapter** shows how far you are in the book and offers the next chapter. A chapter fills in by itself when you have read down through it, or when it has been read aloud right to the end. You can also tap **I've read this chapter**, or **Not read yet** to take it back.
- Chapters you have read are gold in the **Books** list too.
- A Help answer about My Bible.

### Changed
- **Copy to another phone** now carries the chapters you've read along with your kept verses.
- The hint about tapping the verse shows only until you have opened the Bible once, so the home screen stays calm.

## [1.8.2] - 2027-01-01

### Changed
- **The sky follows the season.** Dawn, day, dusk and night now follow sunrise and sunset through the year instead of fixed hours, so night comes early in winter and late in summer. The Bible page goes dark along with it. The times are estimated from the date and the main city of your device's time zone, so nobody is asked for a location, and they can be a little off if you live far from that city.
- The sky also catches up right away when you come back to the app from another one.

## [1.8.1] - 2027-01-01

### Changed
- **Changing books is easier to find.** The buttons at the foot of the Bible page now have names, starting with **Books**. The chapter name at the top has an arrow to show it can be tapped.
- **Books opens to all 66 books**, with the six parts of the Bible as tabs along the top. Choose a book, then a chapter. Before, it opened inside the current book, so from Psalms you saw 150 chapter numbers and no other books.
- **The side tabs stand out more**: lighter at night, larger on computers, and no longer hidden when a phone is turned sideways.
- A Help answer about going to another book.

### Fixed
- **The side tabs were blank on iPhone.** Their words (Law, History, Poetry, Prophets, Gospels, Letters) now show.
- In Safari, the Bible could open partway through your verse instead of at its start.

## [1.8.0] - 2027-01-01

### Changed
- **The Bible is now full screen: "Your own Bible".** Opening it from the menu or by tapping the verse fills the whole screen with the page, instead of a page with a strip of sky above it. The edges of the pages still to come show at the right, with thumb tabs (Law, History, Poetry, Prophets, Gospels, Letters) like a printed Bible. The browser's own bar takes the color of the paper. The page curl is the same, and your verse is still set large.
- **The buttons step aside** while you read down the page and come back when you scroll up or tap the margin of the page.
- **Find a passage** replaces the two drop-down lists: every book and chapter on one page, and a search box that takes a reference ("John 3:16", "ps 23") or any words. Open it from the magnifier, the chapter title or a thumb tab.
- **Sharing has its own screen.** Pick the dawn, day, dusk or night sky or plain paper, see the picture first, then share it, save it, copy the text or send a link that opens that verse. The picture is now a taller 4:5. Because it is ready before you tap Share, iPhone should no longer refuse to open the share sheet.
- The phone's Back button now closes the Bible, or whatever is open on top of it, instead of leaving the site.

### Added
- **Tap any verse** to favorite it, highlight it, write a note, share it or hear it.
- **Highlighters.** Hold on a word and draw across the text. Four colors, a pen for notes and an eraser. Highlights can cover a few words or several verses.
- **Notes** in a handwritten style beside the verse.
- **A red ribbon** to keep your place. The blue ribbon still marks today's verse.
- **Verses I have kept**, in the menu and at the foot of the page: favorites, highlights and notes, newest first.
- **Copy to another phone.** There are no accounts, so everything you keep stays in your own browser. This makes a link that carries your kept verses inside it, and "Add from a link" reads one. The link's contents are removed from the address before analytics load and are never sent to a server.
- **Text size** for the Bible, remembered for next time.
- Help answers about keeping verses and moving them to another phone.

### Fixed
- The Help and About cards use a dark scrollbar on computers that always show scrollbars.

## [1.7.2] - 2027-01-01

### Added
- **Copyright and license notice** (`LICENSE.md`). Tap N Pray stays free to use and share, but may not be copied, republished or sold. It also lists what isn't ours: the King James text, the Hope voice, the typefaces and the calm sound.
- **Terms of use in Help**, in plain words, with a link to the full terms.
- **A copyright line** at the foot of the menu and in About. The home screen is unchanged.
- **The name and tapnpray.com in the files**: the page source, service worker, logos, audio script and picture details. A canonical link tells search engines that tapnpray.com is the original.

### Changed
- **Shared verse images** now say "Tap N Pray · tapnpray.com" at the bottom instead of only the web address.
- **The link preview picture** (`og-image.png`) now carries the name and web address too.

## [1.7.1] - 2027-01-01

### Changed
- **New hero picture in Help** (`help-hero.jpg`): the real Tap N Pray keytag, redrawn from photos, beside a phone showing the new home screen under the same hand-drawn sky.
- **Help matches the new look.** Calmer type, simple numbered steps and fold-out answers replace the orange cards and emoji. The NFC instructions open to the right ones for the phone in your hand.
- **About matches too**, with the white logo and a short list of links.
- **README pictures.** The README now opens with the app in the morning, by day, at dusk and at night (`screens.jpg`), and shows the new hero picture beside the keytag video.

## [1.7.0] - 2027-01-01

### Changed
- **A whole new look: First Light.** The home screen is now an open, hand-drawn sky over quiet hills and a small cross, with nothing in front of you but today's verse. The sky follows your own clock: dawn (5 to 9 AM), day (9 AM to 5 PM), dusk (5 to 8 PM) and night. The sun rises and sets with the hour, and the scenes fade into each other. They replace the two background photos, are drawn by the app itself (nothing to download), and stay sharp on every screen size.
- **The verse leads.** The logo is smaller and white, and the reference and buttons no longer stand out more than the verse. The verse stays softer than full white, and dimmer at night, to reduce eye strain. Long verses size themselves to stay in the open sky.
- **The Bible opens like a page rising over the hills.** Tap the verse and the page slides up, with a strip of sky and the cross still showing at the top. The verse you tapped is set large, with the verses around it a little softer. Each verse starts on its own line in a book typeface. The page-curl turn is the same as before.
- **The page goes dark at night**, along with the sky.
- **New menu.** A simple sheet with Daily/Random, Open the Bible, Hear it read by Hope, Calm sound, your streak and Share, then Help, About and Donate.
- **Simpler buttons.** Line icons replace the emoji on buttons. Read aloud is at the bottom left of the home screen and calm sound at the bottom right. Inside the Bible, the buttons moved to the foot of the page, within reach of your thumb.
- **Quieter hints.** The streak and "tap the verse" hints are now a single quiet line above the menu button instead of bubbles over the logo.
- **New share image**, with the verse set on the current sky, and a new link preview picture (`og-image.png`), which now shows a KJV verse.

### Added
- **A blue ribbon** marks the chapter that holds today's verse.
- **Pull the page down** by its top edge (or tap the down arrow) to go back to the sky.
- `logo-white.svg`, a white version of the logo.

### Fixed
- The Help picture was stretched tall on phones.
- The streak popup said "1 Days".

### Removed
- `backgrounds/Morning.jpg` and `backgrounds/Night.jpg`, no longer used.

## [1.6.0] - 2026-12-18

### Added
- **Hope reads the verses aloud.** Read-aloud now uses Hope, the warm narrator voice from the Walk with Jesus game (the Kokoro text-to-speech voice `af_heart`, Apache 2.0), instead of whatever voice the device happens to have. Hope reads all 128 curated daily verses (followed by the reference) and every chapter of Matthew, Mark, Luke and John. In the Gospels each verse is highlighted as Hope reads it. Other books, and anything read while offline, still use the device's own voice.
- **Read-aloud button on the home screen.** A 🔊 button next to the verse reference reads the verse straight away, without opening the Bible Reader first. Tap ⏸ to stop. It stops by itself when the verse changes or the reader opens.
- **Audio files and generator.** The recordings live in `audio/kjv/heart/` (one MP3 per Gospel chapter with verse start times in `audio/index.json`, and one short MP3 per daily verse in `daily/`). `tools/hope_tts.py` makes them again or adds more books; see `audio/CREDITS.md`.
- A Help FAQ entry about read-aloud and a voice credit in About.

## [1.5.0] - 2026-12-18

### Changed
- **Dim verse kept on purpose.** The home-screen verse stays at its softer, dimmed look to reduce eye strain (the old unused read-aloud code behind it was removed).
- **KJV is now the only translation.** The NIV and NLT texts were removed (they are copyrighted and can't be hosted in full without a license). The King James Version is public domain. The translation dropdown in the Bible Reader is replaced by a small "KJV" label, and verse references now show "(KJV)".
- **Much faster first load.** The home screen now loads a small `BIBLE/KJV/daily.json` (about 16 KB, just the curated and seasonal verses) instead of the full 4.8 MB Bible. The full Bible only downloads when you open the Bible Reader, and only one download runs at a time.
- **Smaller images.** Morning/Night backgrounds and the Help illustration are now JPEGs (about 1.9 MB smaller in total). The share image no longer re-downloads the background on every share.

### Added
- **Realistic page turning in the Bible Reader.** Turning a page now works like a real paper page (inspired by Apple Books): grab the page anywhere and its corner curls up and follows your finger, you can see the back of the page with the text faintly showing through, and soft shadows and highlights follow the curl. Dragging up or down changes the angle of the fold, a quick flick turns the page, and letting go early lays it back down. Swiping right brings the previous page back over. Tapping the edges or using the ← / → keys plays a full page-curl turn. A soft paper sound (and a tiny vibration on Android) confirms each turn. Vertical swipes still scroll the chapter.
- **Offline support and "Add to Home Screen".** A real service worker now caches the app, backgrounds and today's verses, so Tap N Pray opens without a connection. The web app manifest is now linked, so the site can be installed as an app. Theme colors now match.
- **Friendly error message.** If verses can't load, a message with a "Try again" button appears instead of a blank screen.
- **Accessibility:** close buttons are real buttons with labels; popups are announced as dialogs, take focus when opened and return it when closed, and close with the Esc key; the verse can be opened from the keyboard (Enter/Space); the menu button reports open/closed; Daily/Random and the ambient sound button report their state; the jump dropdowns have labels; toasts are announced to screen readers; visible focus outlines; animations are reduced when the device asks for reduced motion.

### Fixed
- **Holiday verses differed by time zone.** Christmas and Easter verses were picked using the UTC date while the daily verse used the local date, so people in different time zones could get different verses near midnight and during holiday weeks. Both now use the local date.
- **Random repeated verses.** The "no repeats" list stopped updating after the first Random tap. It now updates every time, and Random never shows the same verse twice in a row.
- **Sharing on iPhone could fail silently.** If the share sheet refuses (Safari sometimes does when the image takes a moment to build), the Save/Copy popup now appears instead of nothing happening. The share image now says "Random Bible Verse" for random verses instead of always "Daily Bible Verse".
- **Hint bubbles over the Bible Reader.** The streak and "tap the verse" bubbles no longer pop up on top of the reader.
- **Midnight rollover in Random mode.** The Daily/Random buttons now stay in sync when the verse changes at midnight, and the hint bubbles no longer replay.
- **Ambient sound glitches.** Turning the sound off no longer throws an error, quickly toggling off and on no longer stops the sound while the button shows "on", and the sound file only downloads when you turn it on.
- **Help text corrections.** Links now point to tapnpray.com, and the iPhone instructions are corrected (iPhone 7, 8 and X use the NFC Tag Reader in Control Center; XS and newer read tags automatically).
- **Duplicate verse:** Psalm 62:5 was listed twice in the curated list.
- **Social preview size:** og:image width/height now match the real image.

### Removed
- NIV and NLT Bible files, the unused KJV `.sql` file and per-book folders, `js/marked.min.js`, the unused `sounds/rain.mp3`, and the old background/Help PNGs.
- Leftover debug `console.log` lines.

### Housekeeping
- Added `.gitignore` for `.DS_Store` files.
- Cleaned up this changelog (duplicate heading and entries, stray citation marks, consistent headings and dates).

## [1.4.3] - 2026-08-24

- **Redesigned Help section** — replaced the raw README pop-up with a fully styled, illustrated Help guide covering how to tap the NFC tag, how to enable NFC on iPhone and Android/Samsung (including guidance for older and budget devices), a troubleshooting accordion, and an FAQ section.
- **Added custom hero illustration** — a new branded graphic showing the Tap N Pray keytag, phone, and NFC connection, set against a sunset/three-crosses backdrop, used at the top of the Help modal.
- **Added an About section** — new modal with the app logo, current version number, mission statement, and quick links to the Changelog, README, and Linktree.
- **Reorganized the menu** — replaced the "Ambient" button in the main menu grid with "About"; Ambient is no longer inside the expandable menu.
- **Relocated Ambient toggle** — moved out of the menu entirely into a small, subtle icon fixed in the top-right corner of the screen, so it's always reachable in one tap without opening the menu. It stays low-opacity when off and lights up with the existing breathing animation when active.
- **Removed markdown README fetch** — Help content no longer depends on fetching and parsing `README.md` at runtime; content is now instant and no longer requires `marked.min.js`.



## [1.4.2] - 2026-07-31

### Fixed
- **Daily verse changing before the day actually changed** — `generateDaily()` was keying the verse-of-the-day off the **UTC** calendar date, while the on-screen date label used the browser's **local** date. For users west of UTC (e.g., US time zones), this caused the verse to silently roll over to "tomorrow's" verse in the early evening (around 7–8 PM local), while the displayed date still read the current day. The daily verse now uses the visitor's **local date** as the seed, so the verse and the on-screen date always change together, exactly once per calendar day.
- **Midnight auto-refresh firing at the wrong time** — `setAutoRefreshAtMidnight()` scheduled its timer against UTC midnight instead of local midnight, compounding the issue above. It now schedules against the visitor's local midnight.
- **Streak counter using a different day boundary than the verse** — `updateStreak()` also compared UTC dates, which meant the streak could tick over at a different moment than the daily verse did. It now uses the same local-date logic, so the verse and streak are always in sync.
- **Auto-refresh timer could drift after Daylight Saving Time changes** — replaced the fixed `setInterval(..., 86400000)` (exactly 24 hours) with a self-rearming `setTimeout` that recalculates the next local midnight each time. A flat 24-hour interval would drift by an hour whenever clocks spring forward or fall back; this keeps the rollover accurate year-round.
- **Misleading console warning on every page load** — `updateVerse()` logged `"Missing verse"` to the console every time a verse loaded, even when the verse text was present. It now only logs (and safely exits) when the verse text is genuinely missing, preventing a potential crash from calling `.split()` on `undefined`.
- **Random verse pool shrinking unnecessarily** — `addToRecent(dailyKey)` was called on every single app load, including when reusing an already-cached daily verse. This meant the "recently shown" exclusion list used by the Random button filled up with repeats of the same daily verse, reducing variety over time. It's now only added to the recent list when a **new** daily verse is actually generated.

### Notes
- No changes to translations, the Bible Reader, share-image generation, or streak milestones — only the date/time logic described above.

## [1.4.1]
- **Interactive Bible Reader**: Tapping the daily/random verse now opens a full-screen, book-like reader turned directly to that verse's exact chapter, instead of just reading it aloud.
- **Realistic Page-Turn Navigation**: Drag/swipe the page left or right to turn it, with a shadow that deepens as it rotates; tap the left/right screen edges or use ← / → arrow keys for a quick animated turn; release a drag early and the page springs back into place.
- **Flip Through the Entire Bible**: A full Genesis-to-Revelation chapter index is built from the loaded translation data, so page turns aren't limited to a single verse — you can flip seamlessly across chapters and entire books.
- **📖 Jump to Passage**: A modal with Book and Chapter dropdowns lets you teleport directly to any passage instead of flipping through pages one at a time.
- **Smart "Read What's On Screen" Read Aloud**: Opening the reader from a tapped verse reads just that verse, highlighted as it plays. Once you navigate to a different page, Listen automatically switches to reading the entire visible chapter, verse-by-verse, highlighting each as it's spoken. Pressing Listen again stops playback; closing or navigating away auto-stops any speech in progress.
- **New "📖 Open Bible" Button**: Added to the top of the floating action menu (replacing the old translation selector spot) — opens the reader directly to whatever verse is currently on screen.
- **Translation Selector Relocated**: Moved the NLT/NIV/KJV dropdown out of the floating action menu and into the reader's top bar, next to the Listen and Jump-to-Passage icons, since it's more relevant while actively reading.
- **Live Translation Switching**: Changing translation while the reader is open now re-renders the current page in the new translation automatically, staying on the same book/chapter (falling back to chapter 1 if that chapter doesn't exist in the new translation).
- **Slower, More Natural Page-Turn Animation**: Removed the unnatural paper-fold/curl effect in favor of a clean flat rotation, and slowed the timing — full turn from 430ms to 700ms, snap-back from 260ms to 380ms — so it feels more deliberate.
- **Verse Styling in the Reader**: Serif chapter headings, superscript verse numbers in brand blue (#0086D6), a soft yellow highlight on the originally tapped verse, and a footer showing book/chapter/translation; reaching the start of Genesis or end of Revelation shows a friendly end-cap page.

## [1.3.5]
 
- **New backgrounds:** Added new Morning and Night backgrounds with a subtle blur effect for an improved reading experience.


## [1.3.4]
 
- **Improved Navigation:** Updated menu controls for better accessibility, responsiveness, and a more consistent mobile experience.
 
- **Streak Fixes:** Eliminated duplicate streak processing during startup to ensure streak tracking and notifications behave consistently.
 
- **Verse Layout Improvements:** Refined verse rendering to improve line wrapping and maintain proper centered alignment for longer passages while preserving word-by-word highlighting during audio playback.
 
- **Verse Loading Protection:** Added safeguards to prevent blank verse displays if content is temporarily unavailable.
 
- **Better Popup Experience:** Help, Share, and Streak windows can now be dismissed by tapping outside the popup area.
 
- **Code Optimization:** Performed code cleanup, standardized button styling, and improved maintainability to support future feature development.

## [1.3.3] - 2026-06-12
### Fixed
- **Facebook Share Reliability:** Resolved the "grayed out" button issue by optimizing the Web Share API data handling and UI stacking, ensuring the generated image `Blob` is correctly passed to the OS share sheet.
- **UI Stacking:** Resolved a rendering conflict where the "Toast" notification was blocked by other components due to incorrect z-index layering.
- **Notification Triggers:** Fixed a bug where "Streak" and "Tap" hint bubbles were failing to appear on the initial page load by improving initialization logic.

### Improved
- **CSS Architecture:** Consolidated popup and notification styles into a unified stacking system to ensure consistent visibility across mobile browsers.
- **Initialization:** Added a page-load delay to guarantee that notification animations trigger reliably after the DOM is fully ready.

---

## [1.3.2] - 2026-06-05
### Added
- Implemented NFC tag interaction tracking.
- Added ambient audio toggle with smooth fade-in/out transitions.

### Changed
- Refactored verse selection to use a stable deterministic seed, ensuring all users see the same daily verse.
- Optimized image generation for social sharing with a minimalist layout.

---


## [1.3.2] - 2026-05-31

### Added

* Added NFC tag analytics tracking using Google Analytics.
* Added `nfc_tag_tap` event for visits originating from NFC keytags (`?src=nfc`).
* Added `verse_heard` event to track completed Text-to-Speech verse playback.
* Added verse reference and translation metadata to completed listen analytics.

### Improved

* Expanded engagement analytics to better measure user interaction.
* Added visibility into:

  * NFC keytag scans
  * Verse audio starts (`read_aloud`)
  * Verse audio completions (`verse_heard`)
  * Verse share generation
  * Donation intent clicks
  * Translation changes

### Fixed

* Resolved GitHub Pages SSL certificate issues affecting the root domain.
* Corrected HTTPS support for NFC URLs and direct access to `https://tapnpray.com`.
* Updated custom domain configuration to support both root and www domains securely.

### Analytics Events

* `nfc_tag_tap`
* `read_aloud`
* `verse_heard`
* `share_image_generated`
* `donation_intent`
* `change_translation`


## [1.3.1] - Stability & Streak Improvements

### Fixed
- Fixed streak tracking not incrementing correctly across consecutive days.
- Corrected date handling logic that could prevent streak progression.
- Standardized streak calculations using UTC-based dates for improved consistency across devices and time zones.

### Improved
- Daily streaks now update reliably alongside the Daily Verse system.
- Improved long-term streak persistence and rollover behavior.
- Added safer share handling for browsers that do not fully support file sharing.
- Share image modal now closes automatically after saving an image.
- Improved voice-loading reliability for text-to-speech playback on supported browsers.
- Simplified Random Verse pool handling by removing unnecessary cache resets.

### Technical
- Replaced legacy date string storage with standardized `YYYY-MM-DD` UTC format.
- Updated streak comparison calculations to use `Date.UTC()` for accurate day-to-day tracking.
- Added modern Web Share API compatibility checks using `navigator.canShare()`.
- Cleaned up internal Random Verse selection logic for improved efficiency.

### Notes
- Mobile verse highlighting remains unchanged and optimized for the primary Tap N Pray experience.
- Desktop browser word-highlighting behavior may vary depending on the browser's Web Speech API implementation.




## [1.3.0] - Streak System Fix

### Fixed
- Fixed streak tracking logic not incrementing correctly across days
- Rebuilt streak date comparison system using stable UTC formatting
- Fixed incompatible date parsing issue caused by mixed date formats
- Improved cross-device and timezone consistency for streak tracking

### Improved
- Daily streaks now update reliably at day rollover
- Streak persistence is now synchronized with the app’s UTC daily verse system

### Technical
- Replaced `toDateString()` streak storage with standardized `YYYY-MM-DD` UTC format
- Corrected day-difference calculations using `Date.UTC()`
- Prevented invalid date parsing from freezing streak progression




## [1.2.9]

### ✅ Daily Verse System Overhaul
Fixed an issue where the Verse of the Day could become stuck on the same verse across multiple days.

#### Changes
- Rebuilt daily verse generation using a true UTC-based date key.
- Daily verse now changes exactly at midnight UTC worldwide.
- All users now receive the exact same daily verse globally.
- Removed browser locale dependency from verse generation.
- Stabilized deterministic verse selection logic.

#### Technical Improvements
- Replaced local date generation with:
  ```js
  YYYY-MM-DD (UTC)
  ```
- Added automatic midnight UTC refresh scheduling.
- Fixed stale `localStorage` reuse issues.

---

### ✅ Auto Midnight Refresh
Added a live rollover system so the app updates automatically at midnight UTC without requiring a page refresh.

#### Added
- `setAutoRefreshAtMidnight()`

#### Result
- Daily verse updates automatically while the app remains open.

---

### ✅ Date Display Upgrade
Updated verse date formatting to include the weekday.

#### Before
```text
May 27, 2026
```

#### After
```text
Wed May 27 2026
```

---

### ✅ Verse Engine Improvements
Enhanced deterministic verse selection architecture.

#### Improvements
- Preserved globally identical verse pool ordering.
- Maintained weighted curation system.
- Preserved recent verse filtering for random mode.
- Preserved seasonal verse boosting system.

---

### ✅ Easter Seasonal Logic Fix
Fixed a UTC inconsistency inside the Easter seasonal calculation.

#### Fix
- Converted Easter date generation to UTC-safe handling.

#### Result
- Seasonal verse boosts now behave consistently worldwide.

---

### ✅ Seed Hash Upgrade
Improved deterministic seed distribution logic.

#### Benefits
- Better long-term verse distribution
- Reduced clustering/repetition patterns
- Improved randomness quality while remaining deterministic

---

#### Result

The Verse of the Day system is now:

- UTC synchronized
- Globally consistent
- Deterministic
- Auto-refreshing
- Season-aware
- Weighted and curated
- Frontend-only
- Backend-free
- Mobile-safe


## [1.2.8] - 2026-05-24

### Fixed
- **Daily Verse Synchronization**: Resolved an issue where the verse failed to update at midnight. Standardized date calculations using `en-CA` locale formatting for seed generation, ensuring consistent daily triggers across all devices and browsers.
- **UI Date Consistency**: Synchronized the displayed date format with the backend seed-generation logic to eliminate "off-by-one" day discrepancies caused by time zone offsets.
- **Storage Reliability**: Improved the `dailyVerse` caching mechanism to prevent local storage conflicts during daily resets.

### Optimized
- **Codebase Stability**: Refactored `generateDaily` and `updateVerse` to use unified date handling.
- **Version Tracking**: Formalized internal versioning structure to align with repository releases.

## [1.2.7] - 2026-05-22

### Fixed
- **Mobile Layout Overlap:** Fixed an issue where long Bible verses would vertically overflow and overlap with the top logo or the bottom menu button (FAB) on mobile devices.
- **Daily Verse Synchronization:** Resolved a bug causing different devices (e.g., desktop vs. mobile) to display different "Daily Verses" on the same day. The Daily Verse is now generated from a globally synchronized static pool, ensuring a unified experience across all platforms.

### Changed
- **UI Optimization:** Reduced the size of the top logo and shifted it higher up the screen to maximize readable space for longer verses.
- **Dynamic Padding:** Updated the main content container to use dynamic safe-area padding (`env(safe-area-inset-top/bottom)`) and `min-height`. This allows natural scrolling for massive verses while keeping short verses perfectly centered.
- **Verse Generation Logic:** Refactored the core verse pool generation logic (`buildWeightedPool` and `getStaticPool`). The global Daily Verse now ignores local history to stay synced, while the "Random" button retains its local anti-repeat protection.




## [1.2.6] - 2026-05-16

### Added
- **Elite Curated Verse System:** Integrated a structured script-side collection of cornerstone scriptural references organized by emotional and spiritual themes (Anxiety, Strength, Comfort, etc.).
- **Global Synchronization Roll:** Added a custom deterministic mathematical date-seeding engine (`getSeed`) ensuring all global users receive the exact same "Daily Verse" seamlessly without server-side dependencies.
- **Seasonal Event Engine:** Added smart utility hooks to dynamically compute complex variable holidays (like Easter via astronomical algorithms) and trigger target content boosts during key calendar ranges (Christmas, Good Friday, Resurrection Sunday).
- **Recent Verse Cache:** Implemented a rolling `localStorage` sliding-window mechanism (`recentVerses`) to block chosen references from immediately repeating within a 14-day cycle.

### Changed
- **Minimalist Share Architecture:** Completely overhauled the `shareVerse` canvas generator, shifting from heavy structural UI cards to a sleek, modern, background-bleeding floating typography design.
- **Brand Identity Layout:** Reworked image compilation layouts to anchor an official brand logo and the site domain (`www.tapnpray.com`) cleanly into the bottom-left quadrant of shared graphics.
- **Responsive Text Scaling:** Implemented dynamic width reflow boundaries (`maxWidth = size - 160`) and contextual font resizing rules inside the HTML5 Canvas layout loop to maximize legibility.

### Fixed
- **Mobile Menu Startup Halt:** Resolved a critical out-of-order `ReferenceError` during top-down asset parsing by hoisting core app tracking parameters and variables to the top of the instantiation script, ensuring the floating navigation FAB (`#menuFab`) initializes flawlessly.
- **WebKit Audio Playback Hangs:** Fixed a WebKit/Safari speech-queue limitation by implementing a cross-browser voice allocation engine hook (`onvoiceschanged`) to prevent text-to-speech rendering routines from dropping on iOS devices.
- **Infinite File Load Inversion Loop:** Refactored error handling boundaries inside the `changeTranslation` router to block recursive infinite layout update loops if localized resources are delayed or missing.
- **Typography Readability:** Added strong, multi-pass opaque drop shadows (`shadowBlur = 25`) to canvas text render layers to enforce high-contrast legibility over bright background imagery.



## [1.2.5] - 2026-05-16

### Added
- **Elite Curated Verse System Engine:** Fully wired the advanced weighting engine to the front-end display, enabling smart distribution across custom categories (Gospel, Peace, Strength, Hope, etc.).
- **Seasonal Holiday Boost System:** Integrated dynamic calculation utilities (including a tracking algorithm for Easter dates) to automatically increase the frequency of relevant scriptures during key holiday windows.
- **History Avoidance Rotation:** Implemented a `localStorage` loop tracking the last 14 unique verses (`recentVerses`) to filter out recent repeats and keep user engagement high.

### Fixed
- **Engine Hook Synchronizations:** Rewrote `generateDaily()` and `showRandom()` to accurately reference and pull from the active weighted pool rather than old fallback arrays.
- **Runtime Reference Safeguards:** Wrapped external script references (`setAutoRefreshAtMidnight`, `fadeIn`, `fadeOut`) in type-checks to prevent uncaught runtime exceptions and lock down script stability.
- **Syntax Validation:** Resolved unclosed code structures and formatted nested object properties inside the script container for error-free deployment.


## [1.2.4] - 2026-05-16

### Added
- Implemented an automated background midnight refresh scheduler via lightweight UTC millisecond offsets, synchronizing active browser tabs and standalone PWA installations globally when the verse rolls over.
- Embedded asynchronous browser voice engine pre-fetching logic using `onvoiceschanged` initialization handlers to gracefully cache natural native devices profiles on boot.

### Fixed
- Fixed critical isolated state variances in standalone iOS "Add to Home Screen" PWA sandboxes by migrating all date-seeding and calculation logic to a strict time-zone agnostic UTC format.
- Resolved page execution freezing by restructuring closing bracket scope boundaries around core framework listeners and eliminating unhandled elements within the help modal binding routines.
- Corrected synchronized speech boundary rendering inside the audio narration tracking sequence, ensuring precise character-by-character text highlight extraction and full tracking resets on completion.
- Remediated local timezone offset shifts across midnight thresholds in sub-container tracking fields, securing uninterrupted sequential user streak calculation metrics.

## [1.2.3] - 2026-05-13

### Added
- **Floating Action Button (FAB):** Integrated a new brand-specific blue (#108cd7) button at the bottom center.
- **Christian Cross Icon:** Implemented a custom CSS-based cross that morphs into an "X" when the menu is active.
- **Streak Hint Bubble:** Added a floating notification to display the user's current activity streak count.
- **Ambient Toggle:** New menu action for triggering ambient background effects.

### Changed
- **Navigation Layout:** Transitioned the menu system to a fixed, bottom-centered position for better reachability.
- **Visual Design:** Updated the UI to prioritize clean typography and high-contrast readability over previous glassmorphism styles.
- **Scrolling Behavior:** Restored vertical page scrolling while keeping the FAB and navigation menu in a fixed position.

### Fixed
- **Mobile Rendering:** Resolved issues where the FAB was hidden behind mobile browser navigation bars or clipped by containers.
- **Layering Issues:** Corrected z-index conflicts that caused the menu icon to appear behind the verse text.
- **Responsiveness:** Optimized viewport height (vh) calculations to ensure UI elements are visible across various mobile browsers.


## [1.2.2] - 2026-05-08

### Enhanced
*   **Typography Contrast:** Significantly increased text-shadow depth and spread on daily verses to ensure high-contrast readability against bright background assets.
*   **Background Dimming:** Implemented a darker overlay tint (50% for daytime, 70% for night) on both the live site and the generated share images to prevent text "washout" on high-luminance areas.
*   **Share Image Legibility:** Boosted canvas shadow rendering parameters (25px blur and 6px offset) to maintain sharp, clean typography in exported project assets.

### Fixed
*   **Mobile Rendering:** Refined the background filter logic to reduce processing overhead on iOS WebKit while maintaining visual depth.




## [1.2.1] - 2026-04-28

### Added
- **Dynamic Background System**: Implemented a localized day/night toggle switching between `morning.png` and `night.png` based on the user's local 24-hour clock.
- **Pre-Blurred Assets**: Integrated `morning-blurred.png` and `night-blurred.png` specifically for the sharing system to bypass iOS-specific rendering bugs.
- **Branded Share View**: Added bottom-left branding to shared images, including the logo and URL.
- 
### Changed
- **OG Image Alignment**: Updated the Open Graph (`og:image`) strategy to ensure link previews across Facebook, iMessage, and X (Twitter) remain consistent with the new high-resolution nature theme.
- **Minimalist Share UI**: Removed the "Glassmorphism" card in favor of full-bleed imagery with floating text for a more majestic feel.
- **Typography & Legibility**: Implemented high-contrast `text-shadow` layers ($0\ 2px\ 12px\ rgba(0,0,0,0.9)$) to ensure the verse remains readable over the morning sun.
- **Canvas Logic Refactor**: Switched from `ctx.filter` to pre-rendered assets, resolving the WebKit (iOS) failure to render blurs in shared canvases.

### Fixed
- **iOS Image Sharing**: Resolved the issue where shared images appeared un-blurred on iPhones by using static blurred backdrops.
- **Text Clipping**: Optimized the `maxWidth` and `lineHeight` in the canvas generator to prevent verse text from hitting the screen edges on mobile shares.



---------------------------------------------------------------------------------------------------------------------------------------------------------------------------



## [1.2.0] - 2026-04-26

### Added
- **GA4 Advanced Event Tracking**: Integrated a comprehensive analytics suite to monitor user engagement:
  - `read_aloud`: Tracks when users engage with the text-to-speech feature.
  - `change_translation`: Monitors preference shifts between NLT, NIV, and KJV.
  - `view_mode_change`: Tracks usage of 'Daily' vs 'Random' verse modes.
  - `ambient_toggle`: Tracks engagement with background sounds.
  - `donation_intent`: Tracks clicks on the support/Venmo heart icon.
- **Elite Curated Verse System**: Expanded and organized the core database into 200+ verses, categorized by theme (Anxiety, Strength, Love, Hope, Wisdom, etc.) for easier maintenance and variety.

### Changed
- **Global Synchronization Logic**: Updated the daily verse generator to use a calendar-based seed (`getSeed(today)`). This ensures all users globally see the exact same "Daily Bible Verse" simultaneously.
- **Improved Randomization**: Re-engineered the "Random" button logic to include an anti-overlap filter, ensuring the random verse never matches the currently displayed daily verse.
- **Calendar-Based Look-Back**: Implemented a 7-day mathematical "look-back" in the sync logic to prevent a verse from repeating as the "Daily Verse" within the same week.

### Fixed
- **Code Organization**: Cleaned up the JavaScript structure by moving verse data into categorized blocks, improving code readability and reducing logic errors during the 365-day rotation.

---
*Generated for the Tap N Pray Version 1.2.0 Release.*








## [1.1.0] - 2026-04-25

### Added
- **Elite Curated Verse System:** Integrated a weighted verse selection engine that prioritizes high-impact verses (Weight 5) over general faith verses.
- **Seasonal Boost Logic:** Implemented a dynamic date checker for Christmas and Easter (using the Butcher-Meeus Algorithm for dynamic Easter calculation) to surface relevant scriptures.
- **App Bootstrapper:** Added a robust `initApp()` function to handle translation fetching and event listener binding upon DOM completion.
- **Speech Highlighting:** Integrated `onboundary` event tracking in the Web Speech API to highlight individual words in the UI as they are read aloud.
- **Toast Notification System:** Added a non-intrusive UI feedback mechanism for status updates (e.g., "Generating image...").

### Fixed
- **iOS Canvas Blur (Triple Draw):** Resolved a critical rendering bug where filters would not apply to shared images on iOS. Implemented a "Triple Draw" GPU priming hack to force-render the 30px blur.
- **Z-Index Layering:** Fixed an issue where background elements could overlap the main content container; established a strict Z-index hierarchy.
- **Text Contrast:** Enhanced readability by implementing multi-layered CSS text-shadows and a dynamic `--brightness` CSS variable for background images.
- **Safe Area Insets:** Corrected layout shifting on modern mobile devices by utilizing `env(safe-area-inset-top)` for fixed headers and icons.
- **CSS Duplication:** Removed redundant `display` properties in the `#helpModal` styles that were causing layout conflicts.

### Changed
- **Typography:** Standardized the use of the 'Merriweather' font family across the app and the canvas generation engine for brand consistency.
- **Icon System:** Updated the `icon-btn` class to include a floating idle animation and distinct touch feedback (`pressed` state) optimized for iOS Safari.
- **Navigation Layout:** Adjusted the positioning of the Streak pill and UI icons to prevent overlapping with the "Daily/Random" toggle buttons.

## [1.0.0] - 2026-04-20
### Initial Release
- Core Bible engine with NLT, NIV, and KJV support.
- Localized streak tracking via `localStorage`.
- Ambient audio implementation.
- Basic image sharing capabilities.
