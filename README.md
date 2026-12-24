<img src="icon.svg" width="72" alt="">

# F\*ck job

Fuck your 9 to 5 job. AI helps with the boring part, free for every student and worker.

![F*ck job: a big dial with jobs on it](preview.jpg)

Turn the dial, find your job and see what AI can take off your hands. Works with Claude, ChatGPT and Gemini.

## Pages

| Page | What is there |
| --- | --- |
| Home | The job dial, a free task and a free app every day |
| Shorter day | How much of your day goes to boring work |
| Start with AI | First steps on a phone or a computer |
| Magic words | Short lines that make AI answers better |
| My page | Tasks, free apps and savings for your job |
| All jobs | 32 jobs |

## Change it

Everything you may want to edit is in `data.js`. The first lines are:

```js
const HANDLE = 'noisyb0y1';
const POSTS = [ // posts that open the site
  'https://x.com/0xEronn/status/2136219076443635811',
  'https://x.com/amin_postik/status/2136205903590510847',
];
```

The site takes the link of any post in `POSTS` and of any post by `HANDLE`. Everyone is asked to follow `HANDLE`.

## Run it

There is nothing to install or build.

```bash
git clone https://github.com/Noisyxl/skiptask.git fck-job
cd fck-job
python3 -m http.server 8000
```

App prices are US list prices taken from published price guides on 24 December 2026. This project is not linked to any company named in it.
