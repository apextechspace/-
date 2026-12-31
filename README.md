# رُسُوخ · Rusukh

Rusukh helps students read, memorise and revise short Arabic texts used in Islamic studies. A student can choose a curriculum level, find a passage, listen to it and practise recalling it. Guest progress stays on the device.

## What you can work on

- **Arabic reading** — Search passages and report corrections in context.
- **Revision** — Practise selected readings with drills organised by level.
- **Audio** — Pre-rendered MP3s let students listen on slower connections. Synthesised speech can mispronounce words. Check pronunciation with a teacher.
- **Study circles** — Account features support group study (ḥalaqāt) through Supabase.

## Run locally

Use Node.js 22.12 or later and npm. To try the reader, start in guest mode.

```sh
git clone https://github.com/apextechspace/-.git rusukh
cd rusukh
npm install
npm run dev
```

Open [localhost on port 3000](http://localhost:3000). Use a separate development project for account testing. See [.env.example](.env.example) for configuration and [account setup](docs/ACCOUNT_SETUP.md) for the hosted deployment. Keep privileged keys out of client code and commits.

## Check a change

Run `npm run lint` for TypeScript checks and `npm run build` for the production bundle. The [voice build script](scripts/voice.mjs) fetches model files from Hugging Face on a cold build. Check its output before testing audio with `npm run preview`.

For reader changes, open an Arabic passage on a narrow screen, check the right-to-left layout, then reload and verify that guest progress is preserved.

## Contribute

[Open an issue](https://github.com/apextechspace/-/issues) with steps to reproduce a bug, the expected result and the device or browser used. For a text correction, include the work, passage, proposed reading and edition or source so it can be checked. Omit student names and account details.

For code changes, fork the repository and submit a focused pull request. Describe what changed and how you tested it. Screenshots are useful for layout changes.

## License and content

The [MIT License](LICENSE) covers the original Rusukh software and its technical documentation. It excludes books, passages, translations, recordings, generated audio, models, artwork and other third-party material. Those materials retain their respective rights and terms. Check the relevant permissions before redistributing them.

Maintained by [Shittu Muhammed Mukhtar](https://github.com/apextechspace).
