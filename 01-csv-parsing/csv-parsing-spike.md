# Technical Spike — CSV data parsing with CSV for Node csv-parse[https://csv.js.org/]

## Question

### What am I trying to find out?

Can I parse a CSV into a useable format for JS/TS?
Can I parse a CSV into a useable format for JS/TS where the CSV contains quotation marks?

## Reason

### Why is this important to MTG Bridge?

This will be one of the main sources of converting files from one program to another, esp manabox -> archidekt conversion and checking.

## Related Requirement

### Which requirement or section of the design specification does this relate to?

FR-5 Automated Import/Export Fallbacks & MVP.

## Timebox

Maximum time allocated: 30 minutes (chatGPT suggestion.)

## Experiment

### What is the smallest piece of code or investigation that will answer the question?

Take a one row CSV and convert it into useable data. Once that works add a second row with quotation marks.

## Success Criteria

### What needs to happen for me to consider the experiment successful?

Proof of concept: card data from a Manabox export (2 cards)CSV can be turned into useable data using CSV parser without issue.

## Results & findings

### What actually happened?

Actual time: 17 mins
8~ mins for reading documentation & first pass (data hardcoded), the rest was parsing the test.csv

CSV parser had easy to read and implement documentation. It works with node promises. It can already parse data within quotation marks with no extra configuration.

## Limitations

### What have I deliberately not investigated?

- I have not investigated using the CSV parser at scale (100 card decks or card collections)
- i have not iinvestigated reading a CSV file from a folder

## Outcome

- [x] Assumption validated
- [ ] Assumption disproved
- [ ] Further investigation required

## Impact on High-Level Design

What architectural decision does this inform?

## Follow-up Tasks

Does this work at a larger scale and still return correct outcomes? (e.g. 100 card decks or even entire collections of cards)

--

Template provided by ChatGPT.
