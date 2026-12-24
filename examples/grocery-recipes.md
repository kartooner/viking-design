# Worked example: Grocery list to dinner

One feature, run through the full High Council chain. Each step shows the prompt, the role that handled it, and the deliverable it handed to the next role.

Inspired by my local grocer. The details and numbers are made up. The shape of the work is real.

**The ask:** "Add AI to our app so it builds recipes from what's on the shopper's list."

---

## Step 1 · Odin (Creative Director)

**Prompt:** `/viking-design chain` with the one-line ask and the grocer's goal for the year: more lists that turn into orders.

The ask names a feature. Odin looks for the result the business wants from it.

```
## Initiative
Dinner ideas: turn the items on a shopper's list into dinners they can
finish in one trip.

## Business objective
Raise the share of weekly lists that become an order from 31% to 40%.
Recipe views don't count. A recipe nobody shops for changes nothing.

## Creative mandate
Reduce the time from "I have a list" to "I know what's for dinner."
Every dinner we show must be safe to cook and possible to buy.

## What we're directing
UX Researcher runs the fit check first. "Builds recipes" hides several
jobs. Some of them can hurt someone if they're wrong.

## Strategic constraints
Allergens and cooking temperatures are safety matters. Prices are a promise.

## Quality bar
Clean, compact, one primary action per screen. Reads like the rest of the
app, not like a new product.
```

**Automation level:** Augmentative. AI suggests a dinner; the shopper decides what goes in the cart.

---

## Step 2 · Mimir (UX Researcher)

**Prompt:** `/viking-design gate`

Before the gates, Mimir tests the riskiest assumption with the least work. The kitchen team writes dinner ideas by hand for 40 real lists. No AI, no build.

```
## Research synthesis: Dinner ideas

### Key findings
#### 15 of 24 shoppers made a second trip that week for one or two items
**Implication:** The problem is real. A list is often most of a dinner,
with something missing.

#### 13 of 40 shoppers added the missing items from a hand-written idea
**Implication:** People will act on a dinner built from their list.

#### 6 of those 13 bought something they already had at home
**Implication:** That's our design's mistake, not theirs. We never asked.

#### Shoppers say "dinner," not "recipe" or "meal plan"
**Implication:** Use their word in the UI.

### AI fit assessment (5 Gates)

| Job | Value | Precision | Logic | Risk | Context | Result |
|---|---|---|---|---|---|---|
| Read the list ("chx thighs," "that good yogurt") | Pass | Pass | Pass | Pass | Pass | AI |
| Build a dinner from the list | Pass | Pass | Pass | Pass with review | Pass | AI with human check, starting from a tested recipe |
| Set cooking temperatures and times | Pass | Fail | Fail | Fail | Pass | Copied from the tested recipe, not AI |
| Check allergens | Pass | Fail | Fail | Fail | Pass | Rules on product label data, not AI |
| Show price and stock | Pass | Fail | Fail | Pass | Pass | Product catalog, not AI |
| Know what's already at home | Pass | Pass | Fail | Pass | Fail | Ask the shopper |

### Recommendations for the Creative Strategist
- The kitchen team has 240 tested recipes. Have the AI fit one of those
  to the list. Don't let it write a recipe from nothing.
- Temperatures, allergens, and prices have one right answer each. Look
  them up.
- Nobody's pantry is in our data. One tap from the shopper beats a guess.

### What we still don't know
- Whether AI-built dinners hold up as well as the hand-written ones.
- Our bias: we recruited people who already use the list every week.
```

**What happened:** the ask was "AI builds recipes." The gates say AI does one job outright, helps with one, and stays out of four. It still builds dinners. It just doesn't get to invent the parts that can make someone sick.

---

## Step 3 · Tyr (Creative Strategist)

**Prompt:** `/viking-design frame`

Tyr runs the sandwich check before writing the brief: does the shopper want a recipe at all? They can find a million of those. What they don't have is a dinner that fits the food they're already buying.

```
## Context
Shoppers build lists over several days, a few words at a time. Most lists
are a mix of staples and good intentions.

## Gap
The list says what to buy. It doesn't say what's for dinner, or what's
missing to make it.

Framings considered:
1. "Help shoppers find recipes." Puts us up against every recipe site.
2. "Help shoppers finish a dinner they've half bought." Only we have the
   list, the shelf, and the price. Chosen.

## Opportunity
About 52,000 lists a week. At 31%, that's 16,120 orders. At 40%, it's
20,800: about 4,700 more a week. This is a target, not a forecast.

Hypothesis: We believe the share of lists that become orders will rise from
31% to 40% if the weeknight shopper attains a dinner they can finish in one
trip with dinner ideas built from their own list.

| Assumption | Risk | Value | Plan |
|---|---|---|---|
| AI-built dinners are as good as hand-written ones | High | High | Test first: kitchen team cooks 30 |
| Shoppers will tap "Have it" for food at home | Low | High | Build, ship, measure |
| Shoppers want to chat about recipes | High | Low | Drop |

## User Hats
- The weeknight planner: on the couch, adding to the list, tired of deciding.
- The in-aisle shopper: one hand on the cart, needs the missing item now.
- The allergy shopper: buying for someone who can't have nuts. Needs facts.

## Guiding principles
- Start from their list, not our recipes.
- Look up what must be right. Suggest the rest.

## Proposed scope
Phase 1: list reading, up to 3 dinner ideas, missing items, allergen rules,
"Have it." Phase 2: a full week of dinners.
Out: recipe chat, nutrition claims.
```

---

## Step 4 · Heimdall (Systems Architect)

**Prompt:** `/viking-design map`

```
## Things
List item, Product, Tested recipe, Dinner idea, Missing item,
Household allergens

## States (per object)
List item: Typed | Matched | Unclear
Dinner idea: Building | Suggested | Held back | Out of date | Saved
Missing item: Needed | Have it | Adding | In cart | Couldn't add
Product: In stock | Out of stock
Household allergens: Not set | Set

## Rules
- When a List item match is below 0.7 confidence -> Unclear. Keep the
  shopper's words and ask. Don't use it in a dinner.
- When 4+ food items are Matched -> offer dinner ideas. Build only when the
  shopper asks.
- A Dinner idea uses 3+ items from the list and needs 3 or fewer more.
- The AI may swap only ingredients on the Tested recipe's swap list. It
  never swaps the meat, fish, or eggs, and never edits a temperature or time.
- When Household allergens are Set AND a Product contains one, or its
  allergen data is missing -> Held back.
- When any Product in a dinner changes -> run the allergen rule again
  before showing it.
- When a Missing item is Out of stock -> use a listed swap, or drop the idea.
- When the cart service confirms -> In cart. Until then it's Adding.
- When the list changes -> unsaved ideas become Out of date. Offer a refresh.
- When building takes > 5s or fails -> show the Tested recipes that share
  the most items with the list, unchanged.

## AI Placement
List -> AI matches items to products -> Shopper fixes any that are wrong ->
AI fits tested recipes to the list -> Rules check allergens, stock, and
price -> Shopper checks the dinner -> Missing items go in the cart

| AI touchpoint | Collaboration mode | Who evaluates, and where | What they can do |
|---|---|---|---|
| Read the list | Generative: suggests a product for each item | Shopper, on the list, before any dinner uses it | Change the match |
| Find dinners | Exploratory: finds dinners the shopper didn't see in the list | Shopper, on the ideas list | Open one, ask for others, ignore |
| Fit the recipe | Generative: drafts swaps and amounts | Shopper, on the dinner page, before anything goes in the cart | Undo a swap, mark "Have it," leave an item out |

## Mirror
Product has no allergen data -> dinners that use it are held back ->
20+ times in a week -> product data owner sees it in their weekly list ->
still blank after 30 days -> head of merchandising sees it

## Technical Constraints
- Building takes 2-5s. Past the 400ms Doherty threshold, so "Building"
  is a designed state.
- Stock refreshes every 15 minutes. Check again when adding to the cart.
- 94% of food products have allergen data. The other 6% are never guessed.
```

The collaboration modes earn their place here. "Find dinners" and "Fit the recipe" sound like one AI step, but the shopper judges them differently. A dinner they don't fancy costs a glance. A bad swap costs them dinner. So the swaps get their own evaluate step, on the page where the shopper can undo them.

"In cart" follows *User Friendly*: show what happened, not what was asked for. Tapping the button doesn't put lemons in the cart. The cart service does.

The mirror points at the store, not the shopper. Holding back a dinner protects the person tonight. It also hides a blank field in the product catalog, and that's someone's job to fill.

---

## Step 5 · Loki (Flow Designer)

**Prompt:** `/viking-design shape`

```
## Recipes: Dinner ideas

### Task flow
List -> Show dinner ideas -> Building -> Pick an idea -> Check swaps and
missing items -> Undo or mark "Have it" -> Add to cart -> In cart

### Recipe: Ideas list
**Appears when:** 1-3 Dinner ideas are Suggested
**Shows:** One row per idea: name, items used, items needed, price to finish
**Hides:** Steps and photos. The choice is "which one," not "how."
**Primary action:** Open a dinner
**AI states:** Before (button on the list) | In progress (list stays usable,
status line below it) | After (up to 3 rows) | Failed (kitchen recipes,
labeled as such)

### Recipe: Dinner page
**Appears when:** The shopper opens a Dinner idea
**Shows:** Missing items with "Have it," swaps with "Undo," allergens, steps
**Hides:** Items already on the list, behind "Uses 5 from your list"
**Primary action:** Add the missing items
**AI states:** Before (row in the ideas list) | In progress (an undone swap
updates its own row) | After (swaps marked) | Failed (original ingredient
stays, shopper is told)

### Edge cases
| Case | What the user sees | Recovery |
|---|---|---|
| Unclear list item | Their own words, with a question | Pick from 3 products, or skip |
| Allergen data missing | "We left out 1 dinner," with the reason | Nothing to fix; other ideas still show |
| Item sells out before it's added | That item says it wasn't added | Take the swap, or leave it off |
| Fewer than 4 food items | No dinner button | Keep adding to the list |
| List changes after ideas are built | "Your list changed" note | Refresh, or keep the saved dinner |

### Copy moments
Dinner button, building state, ideas heading, idea row, swap note, missing
items, allergens, held back, sold out, unclear item, kitchen fallback
```

Three ideas is a Hick's Law limit: more choices would bring back the problem the shopper came with. "Have it" exists because 6 of 13 test shoppers bought food twice. A repeated mistake is a design defect.

Keyboard path: focus moves to the ideas heading when building ends, then row by row. On the dinner page, tab order is missing items, swaps, then the Add button.

---

## Step 6 · Bragi (Content Designer)

**Prompt:** `/viking-design content`

```
## Content Spec: Dinner ideas

### Voice & Tone
Friendly and practical, like the person at the counter who cooks. Never
cute about safety.

### Content Inventory
| Surface | Element | Recommended Copy | Rationale |
|---|---|---|---|
| List | Button | Show dinner ideas | Their word, and it says what happens |
| Building | Status | Finding dinners that use your list... | Names the job, not the tech |
| Ideas list | Heading | 3 dinners from your list | Count and source in five words |
| Ideas list | Row detail | Uses 5 from your list. Needs 2 more, $4.10. | Everything needed to choose |
| Dinner page | Swap note | Uses your kale instead of spinach. Undo | What changed, and the way back |
| Dinner page | Item control | Have it | Two words, one tap |
| Dinner page | Button | Add 2 items, $4.10 | No surprise at checkout |
| Dinner page | Allergens | Contains milk and wheat, based on product labels. Check the pack before you cook. | Names the source and the last check |
| Ideas list | Held back | We left out 1 dinner because a product is missing allergen info. | Honest, and no alarm |
| Cart | Couldn't add | The lemons just sold out, so we didn't add them. Use limes, or leave them off. | What happened, then the fix |
| List | Unclear item | Which yogurt did you mean? | A question, not an error |
| Fallback | Heading | Dinners from our kitchen that use your list | Says these weren't fitted to the list |

### The Sandwich Frame (AI)
- **Top:** "AI fitted a recipe from our test kitchen to your list. Check the
  swaps before you shop." (deterministic)
- **AI Body:** Dinner name, 6 words or fewer. Swap notes, one line each. No
  health claims, no temperatures, no adjectives like "delicious."
- **Bottom:** Missing items + "Add 2 items, $4.10" (deterministic)
```

The top line is a disclosure that does some work. It says what the AI did, where the recipe came from, and what's left for the shopper to decide. An "AI-generated" badge says none of that.

---

## Step 7 · Thor (Handoff Specialist)

**Prompt:** `/viking-design craft`

```
## Spec: Dinner ideas

### What this build should prove
The share of lists that become orders will rise from 31% to 40% if the
weeknight shopper can finish a dinner in one trip.
**Measure:** lists that become orders, among shoppers who are offered ideas
vs. a holdout group who aren't.
**Stop if:** any dinner is shown with a household allergen in it.

### Component rationale
| Component | What it is | Why | How it's better |
|---|---|---|---|
| IdeaRow | Text row with items used, items needed, price | Shoppers choose on effort and cost | Three options compared at a glance |
| SwapRow | The changed ingredient with Undo | The swap is the AI's riskiest guess | Evaluated before money is spent |
| MissingItemRow | Item, price, "Have it" | We can't see the pantry | Fewer double purchases |

### States
#### Building
**Trigger:** Shopper taps "Show dinner ideas"
**Components:** StatusLine (aria-live="polite"); list stays editable
**Rule:** After 5s, or on error, show kitchen recipes with the fallback heading

#### Suggested
**Trigger:** Allergen, stock, and price rules have all passed
**Components:** IdeaRow x1-3, HeldBackNote (if any)
**Tokens:** geist-sans; name 18px/600; detail 16px/400; row padding 12px;
1px divider

#### Adding
**Trigger:** Shopper taps Add
**Components:** MissingItemRow (status: Adding), PrimaryButton (disabled)
**Rule:** Each row changes to In cart only when the cart service confirms it

#### Couldn't add
**Trigger:** Cart service rejects an item
**Components:** MissingItemRow (reason + swap); confirmed items stay In cart

### Acceptance Criteria
- [ ] No dinner with a household allergen, or with missing allergen data when
      allergens are set, is ever shown -> Pass/Fail
- [ ] Temperatures and times match the tested recipe exactly -> Pass/Fail
- [ ] Changing a product reruns the allergen rule before the page updates -> Pass/Fail
- [ ] Nothing goes in the cart without a tap on Add -> Pass/Fail
- [ ] "In cart" never appears before the cart service confirms -> Pass/Fail
- [ ] List match below 0.7 is asked about, not used -> Pass/Fail

### QA Checklist
- [ ] Building, ideas ready, and couldn't add are announced via aria-live
- [ ] Focus moves to the ideas heading when ideas are ready
- [ ] Undo and "Have it" work by keyboard and name their item to screen readers
- [ ] Allergens and item status appear as text, not color alone
- [ ] All touch targets >= 44x44px; focus indicator visible
- [ ] Body text contrast >= 4.5:1
```

---

## After the chain · Odin's audit

**Prompt:** `/viking-design audit src/dinner-ideas`

The slop detector runs first:

```
🛡️  EYE OF MIMIR: Design Slop Detected
------------------------------------
[Generic AI Purple Gradient] src/dinner-ideas/IdeasHeader.jsx:4: REJECT: Found generic AI-marketing purple/blue gradient. Use functional, brand-aware colors instead.
[Side-Stripe Accents] src/dinner-ideas/idea-row.css:7: REJECT: Side-stripe borders > 1px are banned. Use full borders or background tints.
```

The header had `from-purple-500 to-blue-500` on it, because that's what "AI feature" looks like in a lot of kits. Odin's critique: this is a grocery store. The dinner is the interesting part. Use the store's own surface color, let the dinner names carry the weight, and separate rows with a plain divider.

Fix, rerun, pass.

---

## What the chain changed

The ask was "AI builds recipes from the list." What shipped:

- **AI** reads the list and fits a tested recipe to it.
- **The shopper** checks the swaps and decides what goes in the cart.
- **Lookups and rules** handle temperatures, allergens, price, and stock. No model guessing at what's safe.
- **A question** covers the pantry, because the data isn't there.
- **A mirror** shows the store its own missing allergen data, so held-back dinners don't quietly become normal.

The shopper still gets what the grocer pictured: dinner, built from their list. The difference is which parts the AI was allowed to make up.
