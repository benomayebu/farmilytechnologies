# Website redesign: one questioned delivery

Private review, 27 December 2026. Branch `delivery-story`, on this computer only.
Nothing has been pushed or published. The live site, the FARMILY app and M5 are untouched.

**Open the preview:** http://127.0.0.1:3100 (Docker container `farmily-site-prod`). The contact form in this build sends nothing.
Before and after pictures are in [views](views).

## What changed

| Page | Change |
| --- | --- |
| Home | Five scenes: the hero, air or fish, three questions, the buyer's report, late readings, then the closing invitation |
| How it works `/solution` | Seven steps first, grouped as loading, transport and arrival. Late readings next, then the truck and pallet to try |
| Buyer report `/buyer-report` | **New page.** The sample report, what each number means, what it cannot establish, and the PDF |
| About | Who is building FARMILY and why. Studies moved to Research |
| Research | What exists, what is designed and what is planned. Six goals. Benjamin's studies |
| Contact | "Discuss a delivery" is separate from "Pilot enquiry" and "General enquiry". A second press cannot send twice |
| Menu | How it works, Buyer report, About, and one action, Contact. Research stays in the footer |

All earlier addresses still work. The only new one is `/buyer-report`, which is also in the sitemap.

## Where the content comes from

- **Shipment figures:** `src/lib/designShipments.ts`, one source for each simulated delivery. The PDF's 74 readings were compared with it by script and match.
- **New wording:** `src/lib/content/story.ts`, written from the brief.
- **Benjamin's studies, the chapter and the status lists:** already on the live site. Nothing was added to them.
- **No** customers, reviews, savings, prices or certificates are claimed.

## The six goals

They are on Research under "What we're working towards", introduced as goals that depend on customer procedures, compatible equipment and real testing.

| Goal | What we cannot say yet |
| --- | --- |
| Faster receiving | No receiving team has been timed |
| Carrier disputes | No dispute has been handled with FARMILY |
| Food safety decisions | FARMILY shows readings and gaps. The responsible team decides |
| Sensor compatibility | No physical sensor has been connected |
| Product temperature research | There is no estimate today. Without a probe, the product is unknown |
| Potential savings | Nothing has been measured |

## Decisions, and where I left the mockup

1. **Rebuilt, not pasted.** The mockup's HTML is not on the site.
2. **The brief's menu** was used where the mockup's differed.
3. **Kit photos of the truck and handover were not used.** They show vegetables, and the story is about fish. Existing pictures of insulated cartons are used instead.
4. **The sensor picture is a drawing.** The truck photo belongs to a shipment that has no probe.
5. **The film was left out.** The brief allows this when the interaction explains it better. The film also shows an old blue tick.
6. **Numbered labels above headings were dropped.** Status labels, such as "Loading · Proposed", were kept.
7. **No analytics were added.** That needs a privacy decision.
8. **Taking the probe away makes 5 minutes unknown, not 4.** The probe took the last reading, a minute after the air sensor.

## Check results

Automated checks on the finished build. They are not user testing.

| Check | Result |
| --- | --- |
| Lint, types, unit tests, build | Pass. 51 of 51 tests |
| Browser checks: Chrome, Safari's engine (WebKit), Firefox | 289 of 289 in each |
| Widths | 320, 360, 390, 430, 640, 768, 844, 1024, 1440, 1920. Home, How it works, Buyer report, Research and About fit at each, and at 200% text |
| Accessibility (axe) | No problems in 37 page states |
| Contact failure and retry | Pass in all three. Text kept, one message sent on a double press. Every request was intercepted. This ran on the switched-off build, which uses the same form |
| No JavaScript, reduced motion, missing pictures, keyboard | Pass |
| High contrast mode | Buttons, points and gaps were invisible. Fixed, and checked by eye on the air or fish scene in Chrome |

Phone speed (Lighthouse, three runs, median then worst). The high contrast fix came after these runs.

| Page | Score | Main content shown | Layout shift |
| --- | --- | --- | --- |
| Home | 100, 98 | 1.5 s, 2.3 s | 0 |
| How it works | 100, 100 | 0.9 s, 0.9 s | 0 |
| Buyer report | 99, 99 | 0.9 s, 0.9 s | 0 |

Accessibility, search and best practice scored 100 on all eight pages.

## Not tested

- A real iPhone or Android phone, and VoiceOver or another screen reader.
- Slow or lost mobile connections on a real network.
- A real enquiry arriving by email. This needs your permission.
- How the share picture looks in WhatsApp and LinkedIn.
- Real distributors or buyers. Nobody outside the project has used it.

## To settle before release

1. **The sample PDF says "checked just now".** The new page explains that this is part of the example. An approved marketing copy without that line would be better.
2. **Picture licences are not recorded.** Neither the kit nor this repository says where the pictures came from or what use is allowed. Please confirm for: the loading dock (Home, share picture), the open truck, the receiving worker, the Research desk and the About handover. The sensor drawing was made for this site.
3. **The dock photo shows crates of produce,** while the example delivery is fish. It is a general scene, but a fish delivery would fit better.
4. **M5 participants** must not see this site before their session, because it shows the new design.

## Still simulated

Every shipment, reading, sensor, person and report on the site. The loading and receiving checks are proposals. The buyer's report on the site is not connected to the FARMILY app.

## Future product work, not part of this change

A loading check that records vehicle and product separately, a receiving check beside the trip record, comparing two results side by side, a first physical sensor, and alerts that reach a phone. None of these were started.

## Going back

- **Keep the code, restore the earlier site:** set `NEXT_PUBLIC_DELIVERY_STORY=off` and build again. Compared with the live site, the words, links, titles and descriptions of all seven pages were identical at two widths. How it works is one pixel taller.
- **After a release:** use Vercel's Instant Rollback to return to the current live version, or revert the merge.
- **Before a release, there is nothing to undo.** `main` has not changed.
- `NEXT_PUBLIC_CONTACT_TEST=on` is only for review builds. **Do not set it on the live site,** or enquiries will not be sent.
