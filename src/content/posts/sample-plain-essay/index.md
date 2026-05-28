---
title: 'Three Similar Lines'
tldr: 'Duplication is cheaper than the wrong abstraction. Wait for the third repetition — it is the one that finally shows you the shape worth naming.'
---

There is a moment, two-thirds of the way through writing a function, when you
notice it resembles one you wrote last week. The instinct is immediate and
almost moral: _factor it out_. Resist, for a little longer than is comfortable.

## The cost nobody prices in

A premature abstraction is not free just because it removes a few lines. It adds
a name you must now understand, a parameter list that grows every time the two
callers disagree, and a gravitational pull on the next person who has a
_third_, subtly different case. They will bend their problem to fit your
function rather than write the three honest lines they actually needed.

> The wrong abstraction is harder to remove than the duplication it replaced,
> because by the time it is wrong, three things depend on it being right.

Duplication is legible. You can read two similar blocks and see exactly how they
differ. An abstraction hides the difference behind a flag:

```ts
// Two callers, one reluctant parameter. The `mode` is a confession that these
// were never really the same operation.
function render(items: Item[], mode: 'compact' | 'full') {
  if (mode === 'compact') return items.map(toLine).join('\n');
  return items.map(toCard).join('\n\n');
}
```

That `mode` argument is a small lie. It says "these are the same thing" while
the body says "no they aren't."

## Wait for the third

The rule I have settled on is unglamorous:

- **First time**, write it inline. It is one place; it is fine.
- **Second time**, copy it. Note the resemblance, do nothing.
- **Third time**, _now_ look. Three examples triangulate the real shape in a way
  two never can. Two points fit any line; three points argue.

The third occurrence is where the abstraction earns its name, because you can
finally see which parts are essential and which were incidental to the first
two. Until then you are guessing, and naming a guess just makes it load-bearing.

None of this is an argument for sprawl. It is an argument for letting the
evidence accumulate before you commit to an interface — the same patience you
would want from anyone designing something you will have to live inside.
