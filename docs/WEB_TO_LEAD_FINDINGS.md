# RRD inquiry form → Salesforce Web-to-Lead: findings and admin runbook

**Date:** 1 Dec 2026
**Org:** `00Dd0000000hivg` (the same org as the Elixir EHR and Mirketa websites)
**Update 1 Dec 2026:** the form follows the client's second snippet (commit `d4b6483`, live). That snippet still carries site key `6Lc-Ei4u…`, which Google still rejects as "Invalid key type" on www.roundrobindistributor.com.

**Update 2 Dec 2026 – NEW KEY PAIR APPLIED:** the client's fourth snippet uses key pair **`new_rrd_2027`** with site key `6Ley5DwuAAAAAFZYtwGdqR7nlQ2LT1FRFh2kdi2A`. Tested on www.roundrobindistributor.com using the same sandbox method as §1a:

| Test | Result |
|---|---|
| v2 Checkbox | Renders the normal **"I'm not a robot"** box, so it is a valid v2 Checkbox key for the domain ✔ |
| v2 Invisible | "not enabled for the invisible captcha" (expected for a Checkbox key) |
| v3 | No token (expected) |

The form now sends `keyname: new_rrd_2027` with this site key. The fields are unchanged: first_name, last_name, email, mobile, company, description; `retURL` /thank-you; `lead_source` Web. Sections 1 and 1a below describe the old key, kept for history.

**Status:** **KEY FIXED ON THE WEBSITE SIDE.** Lead creation still has to be confirmed with one approved live test (§4 E). That test also proves the secret key saved in the Salesforce pair `new_rrd_2027` matches this site key.

**For:** the RRD web team, the Salesforce admin of org `00Dd0000000hivg`, and the owner of the Google reCAPTCHA key.

## 1. Root cause

The site key in the supplied Web-to-Lead snippet, `6Lc-Ei4uAAAAAI_0LQW8LNmWOrHuiiEpUOo6KCZ4`, **is not a reCAPTCHA v2 "I'm not a robot" Checkbox key**. Salesforce Web-to-Lead only supports that type.

**Evidence** (browser tests, 23 Nov and 1 Dec 2026):

| Test | Result |
|---|---|
| Rendered as a v2 checkbox (what Salesforce's snippet does) | Google shows **"ERROR for site owner: Invalid key type"** in place of the tick box |
| Rendered as v2 *invisible* | No key-type error (domain error only on localhost) |
| Loaded as v3 (`api.js?render=<key>` + `execute`) | Returns a token |

**Effect:** a visitor cannot tick the box, so no token exists. The form blocks the post, as it must. Salesforce drops any Web-to-Lead post that has no valid token, so sending one would only lose the Lead silently.

### 1a. Key-pair diagnosis on the production domain (2 Dec 2026)

The client's third snippet still carries site key `6Lc-Ei4u…` (key pair `roundrobindistributor`). It was tested on **www.roundrobindistributor.com** itself: a test path was intercepted in a sandboxed browser, so nothing was published and nothing was posted.

| Rendered as | Google's answer | Meaning |
|---|---|---|
| v2 Checkbox (what Salesforce's snippet renders) | "ERROR for site owner: **Invalid key type**" | Not a v2 Checkbox key |
| v2 Invisible | "ERROR for site owner: **Invalid domain for site key**" | Not registered for roundrobindistributor.com |
| v3 (score) | Token issued | v3 checks the domain only on the server, so a token says nothing about validity |

**Conclusion:** the Salesforce key pair `roundrobindistributor` holds a **v3 (or otherwise non-Checkbox) key that is not set up for this domain**. Salesforce Web-to-Lead only supports **reCAPTCHA v2 "I'm not a robot" Checkbox**. Regenerating the snippet in Salesforce cannot fix this, because it copies the same key. The fix is section 4, steps A–C: create a new v2 Checkbox key for `roundrobindistributor.com` and save its site key and secret together in that key pair.

## 2. Website checks against the Elixir and Mirketa fixes (same org)

| Known cause of lost Leads | Where it was found | RRD |
|---|---|---|
| `captcha_settings.ts` empty when posting, so Salesforce drops the Lead | Mirketa; Elixir defect W2-a | ✔ A 13-digit `ts` is set at mount and every 500 ms. It is written outside React so re-renders cannot wipe it (React re-applies `defaultValue` to hidden inputs). Covered by QA. |
| `g-recaptcha-response` missing or outside the form | Mirketa | ✔ The widget renders inside the form; QA checks the field is present |
| Widget auto-render races and double scripts in React | Mirketa | ✔ Explicit render, one shared `api.js` load, remount guard |
| fetch/axios instead of a native POST | Mirketa | ✔ Native `<form method="POST">`, `application/x-www-form-urlencoded` |
| Form posts without a token when reCAPTCHA has not loaded | Elixir defect F-1 | **Fixed 1 Dec.** While loading, the form shows "still loading"; after a load error or 15 s it shows "could not load … email sales@roundrobindistributor.com". It never posts without a token. |
| Invalid or wrong key pair | Elixir (moved to a new pair, `elixirEHR_website_2026`) | ❌ **RRD's blocker** (section 1) |
| `retURL` on the wrong host (Elixir's no-www URL returned 404) | Elixir | ✔ `retURL` = `<current origin>/thank-you/`; the route exists |
| Duplicate submissions | — | ✔ The button locks after a valid submit; QA confirms a double click sends 1 POST |

## 3. Values the website sends ([src/config/links.js](../src/config/links.js) `WEB_TO_LEAD`, [src/data/home.js](../src/data/home.js) `CONTACT.fields`)

| Item | Value |
|---|---|
| Endpoint | `https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&orgId=00Dd0000000hivg` |
| `oid` | `00Dd0000000hivg` |
| `captcha_settings` | `{"keyname":"new_rrd_2027","fallback":"true","orgId":"00Dd0000000hivg","ts":"<13-digit ms>"}` |
| Site key | `6Ley5DwuAAAAAFZYtwGdqR7nlQ2LT1FRFh2kdi2A` (v2 Checkbox, verified 2 Dec) |
| `retURL` | `<current origin>/thank-you`; on production this is `https://www.roundrobindistributor.com/thank-you`, as in the 1 Dec snippet |
| `lead_source` | `Web`. Elixir and Mirketa send the same value, so RRD Leads cannot be told apart. See the recommendation in section 5. |
| Fields | `first_name` (40), `last_name` (80), `email` (80), `mobile` (40, the "Phone" field), `company` (40), `description`, as in the client's latest snippet. Phone was removed on 1 Dec and restored on 2 Dec because the snippet includes Mobile again. |
| Not sent | "Salesforce Edition" (article sidebar only); it has no Web-to-Lead field. The duplicate "Company" field was removed on 1 Dec. |

No secret key is in the code or the build. Only the public site key appears.

## 4. Admin runbook

**Rule:** never paste a secret key anywhere. Record only "match", "no match" or "cannot verify".

**A. Create a v2 Checkbox key (Google)**

1. At https://www.google.com/recaptcha/admin, create a site of type **reCAPTCHA v2 → "I'm not a robot" Checkbox**.
2. Add the domains `roundrobindistributor.com` and `www.roundrobindistributor.com`, plus any staging host.

**B. Register it in Salesforce**

3. Go to Setup → Web-to-Lead → reCAPTCHA API Key Pair.
4. Create or update the pair named exactly **`roundrobindistributor`** with the new site key and its secret, taken from the same Google site.
5. If you choose a different name, tell the web team: the form's `keyname` must match it exactly.

**C. Hand over**

6. Send the web team only the **site key**. One line changes: `recaptchaSiteKey` in `src/config/links.js` (plus `keyname` if renamed).

**D. Check the Web-to-Lead settings**

7. Record whether "Require reCAPTCHA Verification" is on.
8. Confirm the Default Lead Creator is an active user.
9. Confirm `Web` (or the new value from section 5) is an active Lead Source value.

**E. Coordinated live test (needs approval; creates one production Lead)**

10. After deploying the new key, open the live site in an incognito window, with DevTools → Network → Preserve log ticked.
11. Submit once with:
    - a new unique email, for example `rrd-test-<date>@<your domain>`
    - Company "RRD Test"
    - the box ticked by hand
12. In the `servlet.WebToLead` request payload, confirm:
    - `keyname`
    - a 13-digit `ts`
    - a non-empty `g-recaptcha-response`
13. Within 2 minutes, search All Leads (and the Recycle Bin) for that email.
14. Delete the test Lead afterwards.

**F. If there is still no Lead**

15. Check the Default Lead Creator's inbox for a Web-to-Lead failure email.
16. Set a debug-log trace flag on that user and retest once.
17. Check validation rules, duplicate rules set to Block, required fields, and Flows and Apex triggers on Lead.

## 5. Recommendation: a distinct Lead Source

Create an active Lead Source value such as **`RRD Website`**, then tell the web team. One line changes (`leadSource` in `src/config/links.js`), and RRD Leads become separable from the Elixir and Mirketa "Web" Leads.

## 6. Test results (website, 1 Dec 2026)

All tests intercept the Salesforce endpoint, so no Lead is created.

| Scenario | Result |
|---|---|
| Empty required fields (6) | Blocked; errors shown; focus moves to the first |
| Invalid email | Blocked |
| Unticked reCAPTCHA | Blocked: "Please confirm you are not a robot." |
| reCAPTCHA cannot load (Google blocked) | Blocked: "could not load"; **0 POSTs** |
| Valid form + ticked captcha (simulated token) | 1 POST to the endpoint with the fields above, then redirect to `/thank-you/` |
| Double click | Exactly 1 POST |
| Salesforce answers 500 | Never reaches the Thank You page |

Actual Lead creation is **not verified**. It cannot be verified until the key pair is replaced (section 1), and it needs the approved live test in step E.
