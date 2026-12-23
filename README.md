# FICSIT Productive Packer Deluxe

A browser-based block-packing puzzle game inspired by the *FICSIT Productive Packer* mini game from [Satisfactory](https://www.satisfactorygame.com/). You play a FICSIT Package Filling Engineer whose job is to send as many well-packed packages as possible before the clock runs out.

**Play it:** <https://jjasghar.github.io/not-productive-packer>

## Credits

The game was originally created by **[Vactor0911](https://github.com/Vactor0911)** in [Vactor0911/ficsit-productive-packer-deluxe](https://github.com/Vactor0911/ficsit-productive-packer-deluxe). This repository is a fork of that project and builds on their work. All credit for the original game goes to them.

*Satisfactory* and FICSIT are the property of Coffee Stain Studios. This is an unofficial fan project and is not affiliated with them.

## How to play

- **Time limit:** each round lasts 90 seconds.
- **Blocks:** drag blocks from the queue of 8 onto the package board. Each block you place is replaced by a new random one. Every block has a point value, shown in its bottom-right corner, that is added to the current package's points.
- **Filling Bonus:** the fuller the package, the larger the bonus multiplier.
- **Send Package:** when nothing more fits, press the Send button. The package points are multiplied by the Filling Bonus and added to your total score, then you get a fresh board. You can send as many packages as you like before time runs out.
- **Bolted cells:** some boards have bolted-down cells that can't hold blocks, so each level plays differently.
- **Rising difficulty:** for every 400 points in your total score, one more random cell on each new package board is disabled.
- **Stars:** each level has three score thresholds. Reach them to earn up to three stars.

## Levels

- 12 hand-designed levels with different board sizes and bolted layouts. The first is a simple 5x5 board and later levels get harder.
- A **Random Level** that generates a new board each time. Scores on the random level are not saved.
- Your best scores are stored in the browser (cookies).

The game also has sound effects and background music, supports touch devices (including a mobile landscape layout), and installs as a PWA that works offline.

## Tech stack

- [React](https://react.dev/) 19 and TypeScript
- [Vite](https://vite.dev/) with [vite-plugin-pwa](https://vite-pwa-org.netlify.app/)
- [Material UI](https://mui.com/) and Emotion for styling
- [Jotai](https://jotai.org/) for state management
- [React Router](https://reactrouter.com/)

## Development

Requires [Node.js](https://nodejs.org/) and npm.

```sh
npm install
npm run dev      # start the dev server on http://localhost:8080
npm run build    # type-check and build to dist/
npm run preview  # preview the production build
npm run lint     # run ESLint
npm run deploy   # build and publish dist/ to GitHub Pages (gh-pages)
```

The `main` branch is also deployed to GitHub Pages by the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## License

Licensed under the [Apache License 2.0](LICENSE).
