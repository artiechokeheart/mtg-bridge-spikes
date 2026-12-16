# Technical Spike — [Title]

## Question

Can I convert data sets from different sources into othe same 'canonical model'?
What are the main differences?
What should be our cosiderations when adding a new module to MTG-bridge?

## Reason

### Why is this important to MTG Bridge?

This will be the main way data is recieved, converted and then stored on MTG bridge.

## Related Requirement

Sort of all of it?

## Timebox

Maximum time allocated: 30 mins (reccomended)

## Experiment

### What is the smallest piece of code or investigation that will answer the question?

Use hardcoded examples of data taken from two sources of the same card/s. Normalise them into one model.

## Success Criteria

What needs to happen for me to consider the experiment successful?
This can be created and tested in the given timebox

## Results & Findings

Achieved this, biggest issue is the amount of data provided in the scryfall json vs the manabox CSV. Big discrepancies in how certain things are records (i.e foiling).

scryfall json -
"foil": true,
"nonfoil": true,
"finishes": ["nonfoil", "foil"],

manabox CSV
"Foil": "normal",

## Limitations

What have I deliberately not investigated?
Not every website or data discrepancy was looked at.

## Outcome

- [x] Assumption validated
- [ ] Assumption disproved
- [ ] Further investigation required

## Impact on High-Level Design

### What architectural decision does this inform?

Proof of concept for MPV design/card discrepancy checker.

## Follow-up Tasks

### What needs investigating or implementing later?

What differences there are, where they are, how CSV is limited to JSON data. What our main source of truth will be.

Template provided by ChatGPT.
