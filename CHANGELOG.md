# Changelog

## v4.3 — 25 Dec 2026
- Turning on "Collect all", or turning off "Skip basic words", now goes back through your earlier translations and adds the words they skipped, with how often and when you saw them. Words you removed yourself are not brought back.

## v4.2 — 25 Dec 2026
- Pause a quiz round: tap Pause (or go to another screen) to go back to translating. Back in Review › Quiz, choose "Continue this round" or "Start a new round". A paused round survives closing the app.
- Rounds now go in passes: every word once in random order, then the words not yet right twice in a row, again in a new random order, until none are left.

## v4.1 — 25 Dec 2026
- Quizzes keep going until every word has been answered right twice in a row (meaning and der/die/das). Words you've got twice in a row leave the round; the others keep coming back, sooner after a mistake. Two dots show your current run on each card.
- New ranking after a round, by mistakes on that word: none, +1 (a word at 1 goes to 3); one, rank 2; two or more, rank 1. Ending a round early still applies this to words you made mistakes on.
- Round sizes 10, 12, 15, 18, 20 and 50.
- The end-of-round screen shows words learned, words with no mistakes, and each word you missed with its mistake count and new rank.

## v4.0 — 23 Dec 2026
- Translation history: every translation is kept (text and translation; only the latest photo). Step through them with ‹ › at the top or by swiping left and right. Older translations hide the camera and show a "Back to latest" button instead.
- Review › Translations: all translations, newest first, with date and time. Tap one to open it.
- German text: words that were new to your list when translated are bold with *, words seen fewer than 5 times are bold with † (the number is set in Settings). Words are slightly lighter the higher you've ranked them, from rank 1 (darkest) to 5 (lightest).
- English text: more space between lines, and under each word translated from a * or † word, the German original with its mark.
- Settings: "Delete all translations" (your words are kept) replaces "Clear the last translation".

## v3.9 — 18 Dec 2026
- Multiple choice: the German words under the answer options (which include their articles) now appear only after you guess der/die/das, so they no longer give the article away.

## v3.8 — 16 Dec 2026
- The in-page camera now keeps only what was visible while aiming. Before, the photo included the edges of the camera frame that the full-screen preview trims off, so extra text got translated.

## v3.7 — 16 Dec 2026
- Shared translation server (`server/`, a Cloudflare Worker) so the public page works without a personal API key. Switched on once its address is set in `PROXY_URL`.
- The careful pass (final translation and dictionary) now uses Claude Haiku 5.5 by default instead of Sonnet 5.5: about 20 times cheaper. Sonnet can still be chosen under Settings › Models.

## v3.6 — 16 Dec 2026
- Ready to share: people who open a shared link of the Claude version but can't save to it keep their words on their own phone instead of losing them.

## v3.5 — 16 Dec 2026
- Quiz buttons (Show the meaning, the grading buttons, der/die/das, Next) sit in a bar pinned to the bottom of the screen, so Safari's toolbar can no longer hide them.
- Flashcards get a "Show the meaning" / "Show der, die or das" button; tapping the card still works too.
- Smaller quiz card and answer options so a whole question fits on the screen; the Words/Quiz tabs are hidden during a round.

## v3.4 — 15 Dec 2026
- A remove button (bin) on every row of the word list: one tap removes the word, with Undo for a few seconds.
- Sound words and other non-words (Boom, Peng, Zack, Hä, stretched spellings like Neeein, single letters, garbled text) are no longer collected. Tapping one in a translation still shows what it means.
- Long words in the list wrap onto a second line instead of being cut off.

## v3.3 — 15 Dec 2026
- Nouns are coloured by gender, like their article (der blue, die red, das green): in the German translation, the word list, the word card and the quiz results. Quiz questions stay uncoloured so the colour doesn't give the article away.

## v3.2 — 15 Dec 2026
- Rank buttons 1–5 on every row of the word list, so words can be rated without opening the word card.
- The list keeps its order while you rate; it re-sorts when you leave, search or switch filters. A word marked 5 fades and leaves the Learning list next time.

## v3.1 — 15 Dec 2026
- Fixed: the rank buttons (1–5), "Remove word" and "Add to my words" in the word card did nothing when tapped.
- Double-tapping no longer zooms the page.

## v3 — 15 Dec 2026
- Faster translation: a fast model streams the German and English line by line, then a careful model polishes the English and builds the dictionary entries in the background.
- Standalone mode: opened as a normal page in Safari, the app uses its own in-page camera (no "Use Photo" step) and your own Claude API key, set in Settings.
- Backup and restore of the word list, to move words between devices or between the Claude and Safari versions.
- Home-screen app support.

## v2 — 15 Dec 2026
- Translate-first layout, like Google Translate: opens on the last translation (photo, German, English), with the camera button at the bottom.
- Words are collected silently; tapping a German word opens its dictionary entry.
- Separate Review screen (word list and quizzes) and Settings screen (collection settings).
- (This version wasn't saved on its own; its changes are included in v3.)

## v1 — 13 Dec 2026
- Photo or typed text read by Claude: translation, dictionary forms, der/die/das, plural.
- "Collect all" (default) and "Skip basic words".
- Word list ranked by recency and rank (1–5, 5 hides the word).
- Flashcards (meaning, then article) and multiple choice (5 confusable meanings, then article).
- Spaced review: rank 1 in 10 minutes, 2 in a day, 3 in 3 days, 4 in a week, 5 after two months.
