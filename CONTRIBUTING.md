# Contributing to Rattle Tutorial

Thanks for helping. This repository holds the lessons on https://rattletutorial.org. Fixes of any size are welcome, from a typo to a code sample that no longer matches Rattle.

## Report a mistake

If you don't want to change the file yourself, tell us about it:

- email info@rattletutorial.org, or
- [open an issue](https://github.com/rattle-tutorial/rattle-tutorial/issues) on this repository.

Include the page address and the sentence or code block that looks wrong. If you know what the Rattle docs say instead, add a link to that file.

## Fix it yourself

1. Fork this repository on GitHub. The **Edit page** link at the bottom of every page on the site does this for you.
2. Edit the lesson in `src/content/docs/<page>.mdx`. The file name matches the page address, so `/contracts/` is `src/content/docs/contracts.mdx`.
3. Preview your change. You'll need Node.js 24 (the version the site's build uses):

   ```sh
   npm install
   npm run dev
   ```

   Then open http://localhost:4321 and check the page you changed.
4. Open a pull request against `main`. Say what was wrong and how you checked the fix.

Every pull request is reviewed before it's merged, so it can take a few days. Small pull requests that fix one thing are the easiest to review.

## Content rules

- **Code comes from the official repository.** Every Rattle code sample and every output shown on the site is copied exactly from https://github.com/anthropics/rattle, with a link to the file it came from. Don't write a sample or an output by hand, even a short one. The link lets readers check the original for themselves.
- **Plain, friendly wording.** Write the way you'd explain something to a colleague who's new to Rattle: short sentences, plain words, and each new idea explained before it's used.
- **No em dashes.** Use a comma, a colon or a new sentence instead.

## Changes to Rattle itself

This repository is only the tutorial. The official Rattle project is a research preview, and its README says it isn't accepting contributions. A change to the language, its compiler or its docs has nowhere to go from here. If a lesson is wrong because Rattle changed, a fix to the lesson is very welcome.
