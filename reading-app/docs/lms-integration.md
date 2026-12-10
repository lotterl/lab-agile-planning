# Connecting Peak Reader to the Immersive Learning LMS

This note is for the LMS developers. It describes how the LMS starts the app for a learner and what the app sends back, so teachers can track learners by app and by class inside the LMS.

The bridge is built and tested against a stand-in endpoint. It is **switched off until an endpoint is set** in `js/config.js`, because the real LMS API is not yet known to this project. The field names below are our proposal; if the LMS already has its own format, change `js/lms.js` (60 lines) or map the fields on the LMS side.

## 1. Starting the app (LMS → Peak Reader)

The LMS opens the app with a link, in a new tab or in an iframe:

```
https://<where-the-app-is-hosted>/index.html?learner_id=77&name=Thabo%20K.&class_id=6A&lang=af&token=<session-token>&return_url=https://lms.example/back
```

| Parameter | Required | Meaning |
|---|---|---|
| `learner_id` | yes | The LMS's own id for the learner. Sent back on every event |
| `name` | no | Display name shown to the learner |
| `class_id` | no | The LMS's class id. Sent back on every event so results group by class |
| `lang` | no | `en` or `af`: the learner's home-language track. Without it the learner chooses |
| `token` | no | Short-lived token for this learner's session. Sent back as `Authorization: Bearer <token>` |
| `return_url` | no | Where to send the learner when they leave (must start with `http`) |

The app removes these parameters from the address bar straight away and keeps the session only for that browser tab. The learner goes directly to the baseline test (first visit) or to their level map.

## 2. Progress events (Peak Reader → LMS)

The app sends an HTTP `POST` with JSON to the configured endpoint. Events are batched; if the device is offline or the LMS does not answer with a 2xx status, they wait on the device (up to 200) and are sent again later. Each event has a unique `eventId`, so the LMS should ignore an id it has already stored.

```json
{
  "events": [
    {
      "eventId": "mb2k1x9a4f2c",
      "app": "peak-reader",
      "version": 1,
      "event": "level_completed",
      "timestamp": "2026-12-10T08:14:22.000Z",
      "learner": {
        "learnerId": "77",
        "name": "Thabo K.",
        "classId": "6A",
        "language": "af",
        "baselineLevel": 48,
        "level": 49,
        "world": 5,
        "band": "Fluent",
        "levelsGained": 1,
        "wordsPerMinute": 113,
        "comprehensionPct": 75,
        "wordsMastered": 0,
        "wordsMet": 5,
        "focusSkill": "vocab",
        "status": "ok",
        "statusText": "On track",
        "needsAttention": false,
        "completed": false,
        "lastActive": "2026-12-10T08:14:22.000Z"
      },
      "data": {
        "level": 48, "kind": "lesson", "text": "Die man wat paaie oor berge gebou het", "read": 1,
        "passed": true, "stars": 1,
        "vocabularyPct": 90, "comprehensionPct": 75,
        "wordsPerMinute": 113, "targetWordsPerMinute": 122,
        "fluencyGoalMet": false, "attempts": 1
      }
    }
  ]
}
```

`learner` is always the learner's current overall position, so the LMS can keep only the latest one per learner to draw a class table. `data` describes the single thing that just happened.

| `event` | When | `data` |
|---|---|---|
| `baseline_completed` | The learner finishes the baseline test | Placement level and the three skill levels |
| `level_completed` | A level is finished, passed or not | As in the example above |
| `words_reviewed` | A word-review round in "My words" is finished | `remembered`: how many words the learner got right |

`status` is one of `ok`, `stuck` (three or more tries at one level), `inactive` (five or more days), `baseline` (not done yet), `retest`, `skip` (skip-ahead ready) or `done`; `statusText` is the same in plain English. `needsAttention` is true for the ones a teacher should act on.

### Inside an iframe

If the LMS embeds the app in an iframe and prefers browser messages, set `parentOrigin`. The same event object is then also posted to the parent window as `{ source: "peak-reader", payload: <event> }`.

## 3. Settings

`js/config.js`:

```js
window.PEAK_READER_CONFIG = {
  appId: 'peak-reader',
  lms: {
    endpoint: '',      // e.g. 'https://lms.example/api/app-events'. Empty = nothing is sent
    parentOrigin: '',  // e.g. 'https://lms.example' when embedded in an iframe
    lmsOnly: false     // true = hide the built-in teacher dashboard and the learner list
  }
};
```

For live use set `lmsOnly: true`, so learners can only come in through the LMS and teachers use the LMS for tracking. Nothing secret goes in this file; the token arrives in the launch link.

## 4. What we need from the LMS team

1. The address of the endpoint that will receive events, and whether it accepts the format above or needs another one.
2. How the endpoint checks who is calling (a per-session token as proposed, or something else), and how long a token lasts.
3. Permission for the app's web address to call the endpoint from a browser (CORS: allow `POST` with the `Authorization` and `Content-Type` headers).
4. Whether the app is opened as a link or in an iframe.
5. Where the app will be hosted. It is a folder of static files, so any web host or the LMS's own server works. It must be served over HTTPS.

## 5. Limits to know about

- **The learner's progress itself still lives in the browser** on the device they used. The LMS receives the results, but if a learner moves to another device the app does not yet fetch their position back and would ask for the baseline again. Fixing this needs one more LMS call ("give me this learner's saved state") and is the next step once the API is known.
- **The token is in the launch link.** Keep it short-lived and limited to posting this learner's events. If the LMS supports LTI 1.3, that is the more secure standard route and the bridge can be changed to use it.
- **Learner data.** Events carry the learner's name, class and results. Storage and consent on the LMS side must follow POPIA.
