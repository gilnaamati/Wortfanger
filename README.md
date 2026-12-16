# Wortfänger

A German camera translator for the iPhone that quietly builds a vocabulary list from everything you translate, then quizzes you on it.

**Live page:** https://gilnaamati.github.io/Wortfanger/

## What it does

- **Translate:** photograph German text (a sign, a menu, a letter). The German and the English appear line by line as they are read. A careful second pass then polishes the English.
- **Collect:** every word from each translation goes into your list in the background, saved as its dictionary form with der/die/das and the plural. The setting is "Collect all" and it is on by default. Basic words like *der*, *und* and *ist* are skipped unless you switch that off.
- **Review:** the word list is ordered by recency and rank (1 = new, 5 = known and hidden). Tap a word for its meanings, the sentence you saw it in and its rank.
- **Quiz:** flashcards (tap once for the meaning, again for der/die/das) or multiple choice (5 easily confused meanings, then the article).

## Two ways to run it

| | Inside Claude (artifact) | This page in Safari |
|---|---|---|
| Camera | iPhone camera, asks "Use Photo" | Built-in camera, instant |
| Translation | Your Claude account | Your own Claude API key (Settings) |
| Word list | Saved to your Claude account | Saved in this browser |

Move words between the two with Settings → *Copy a backup of your words* / *Restore from a backup*.

## Files

- `index.html`: the whole app in one file, with no build step.
- `CHANGELOG.md`: what changed in each version.

## Sharing

- **This page** is public: anyone can open https://gilnaamati.github.io/Wortfanger/. Each person adds their own Claude API key in Settings; keys and word lists stay in each person's own browser.
- **The Claude version** can be shared from its Share menu on claude.ai. Viewers translate with their own Claude account, and each person's words are private to them.

Tip: in Safari, Share → *Add to Home Screen* opens it full screen like an app.
