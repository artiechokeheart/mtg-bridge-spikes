# Technical Spike — [Title]

## Question

Can I take 'canonical data' and convert it into something that can be imported into Archidekt?

## Reason

Why is this important to MTG Bridge?
Archidekt is currently the pods 'ideal' source of truth for their decks. The struggle is keeping up with small deck changes.

## Related Requirement

Which requirement or section of the design specification does this relate to?
Tier 3 integrations.

## Timebox

Maximum time allocated: 30 mins

## Experiment

### What is the smallest piece of code or investigation that will answer the question?

single piece of hardcoded data sorted as a json-compatible object, create a CSV from the object (csv-stringify?), import that into archidekt manually.

## Success Criteria

### What needs to happen for me to consider the experiment successful?

The card/s successfully import from my data to archidekt, or I can flag why it doesn't.

## Results

What actually happened?

## Findings

What have I learned?

## Limitations

What have I deliberately not investigated?

## Outcome

- [ ] Assumption validated
- [ ] Assumption disproved
- [ ] Further investigation required

## Impact on High-Level Design

What architectural decision does this inform?

## Follow-up Tasks

What needs investigating or implementing later?

--

Template provided by ChatGPT.
