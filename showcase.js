/*
  SHOWCASE: files people can open right on the site. Edit this list to add or change items.
  Use double quotes "..." and keep the commas.

  kind    : "excel", "sheet" (Google Sheets), "word", "powerpoint", "pdf", "image" or "link"
  title, note : what it is, in your own words
  updated : e.g. "November 2026" (optional)
  topics  : short lines, e.g. ["SUM and AVERAGE", "IF"] (optional)
  embed   : for excel, word and powerpoint. The address inside src="..." from OneDrive:
            open the file in Office for the web, then File > Share > Embed.
  file    : for pdf and image. A file in this repo, e.g. "files/report.pdf" or "images/chart.png"
            (a Google Drive preview address also works for pdf)
  For a Google Sheet: File > Share > Publish to web > Embed tab > Web page > Publish, then copy the address in src="..."
  view    : optional normal share link, for the "Open in a new tab" button
*/
window.SHOWCASE = [
  {
    kind: "sheet",
    title: "B2B Lead Research: Logistics & Warehousing, East Java",
    note: "A researched list of 20 logistics and warehousing companies, each with a named contact, work email, source and date checked. Emails are marked Verified or Domain Only, and formulas check that every email domain matches the company website.",
    updated: "December 2026",
    topics: [
      "Web research with source and date logging",
      "Email domain check (SEARCH, MATCH)",
      "COUNTIF / COUNTIFS summary with bar chart",
      "VLOOKUP lookup tab with dropdown",
      "Conditional formatting and data validation"
    ],
    embed: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTD3COvxtsN8EknTsFEWW6Spr7-6n4YgtD7sOK0bONQvH29gOoUMtSWg7hVRm9nRa3dEgN17DrBXEQ6/pubhtml?widget=true&amp;headers=false",
    view: ""
  },
  {
    kind: "sheet",
    title: "Supplier Invoices: PDF to Excel Ledger",
    note: "16 supplier invoice PDFs typed into one ledger, with the source file name on every row. Tax and totals are formulas, expense categories come from a supplier list, and overdue or soon-due invoices are highlighted based on a report date.",
    updated: "December 2026",
    topics: [
      "PDF to structured table",
      "ROUND, SUM, SUMIF",
      "VLOOKUP for expense categories",
      "Days past due and colour flags",
      "Built-in checks: totals tie, no duplicate invoice numbers"
    ],
    embed: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTwh2GCRrb-B_DdSUuVu2UDFbi4DWzM7lMnDKXP3udpo9YUV_0mh4UitBLlsKSMdbiQZ61TTQCEBNVy/pubhtml?widget=true&amp;headers=false",
    view: ""
  },
  {
    kind: "sheet",
    title: "CRM Contact Cleaning & Deduplication",
    note: "A messy CRM export cleaned with formulas only, with raw and clean columns side by side. It fixes names, company suffixes, emails, phone numbers and state codes, flags duplicates, and shows which record each duplicate repeats.",
    updated: "December 2026",
    topics: [
      "TRIM, PROPER, LOWER, SUBSTITUTE",
      "Phone number standardising",
      "Duplicate flag with COUNTIF",
      "INDEX / MATCH and VLOOKUP",
      "Values-only final list ready to import"
    ],
    embed: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSSaJV54cWB-xZGmyPn7enCQuP8cMQyhkYFt-JzAVOfHuqOOy9P-o_GK6tmpqaLLfBjJgeifeo-r3-Q/pubhtml?widget=true&amp;headers=false",
    view: ""
  },
  {
    kind: "sheet",
    title: "E-commerce Product Catalog Upload Sheet",
    note: "A master sheet for 15 new products with consistent SKU codes, discounted prices, margin %, a shipping class based on weight, and an automatic stock status (In Stock, Low Stock, Out of Stock).",
    updated: "December 2026",
    topics: [
      "SKU standardising with a prefix check",
      "Nested IF for stock status",
      "VLOOKUP, exact and approximate match",
      "Discount and margin formulas",
      "Dropdowns and input validation"
    ],
    embed: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSgQjLtUGsomyYbgFIYPrKVBBHH3Ww6Ykoeqw1RAdUUZNWReodKFp8kLQwUwuVvDAkOioolOLefKq3H/pubhtml?widget=true&amp;headers=false",
    view: ""
  },
  {
    kind: "sheet",
    title: "Business Cards to Excel Contact List",
    note: "12 business cards from two photos typed into a clean contact list. Phone numbers are standardised to one international format, and there are email and duplicate checks plus a follow-up column for the sales team.",
    updated: "December 2026",
    topics: [
      "Image to spreadsheet data entry",
      "Phone number standardising",
      "Email and duplicate checks",
      "Yes / No dropdown for follow-up",
      "Summary by city with COUNTIF"
    ],
    embed: "",
    view: ""
  },
  {
    kind: "sheet",
    title: "Handwritten Timesheets to Excel",
    note: "Two weeks of daily timesheets for five staff typed into one log. Worked hours, regular and overtime hours are calculated by formula, with a payroll summary on top. Unclear entries are flagged as queries instead of guessed.",
    updated: "December 2026",
    topics: [
      "Time calculations and overtime split",
      "VLOOKUP for names and hourly rates",
      "SUMIF / COUNTIFS payroll summary",
      "Missing punch and unusual hours flags",
      "Settings cells instead of hard-coded numbers"
    ],
    embed: "",
    view: ""
  },
  {
    kind: "sheet",
    title: "WordPress Content Upload & QA Log",
    note: "A tracking workbook for 8 blog posts and 7 page updates in WordPress: slugs, categories, meta title and description length checks, image alt text, a pre-publish QA checklist and a summary by status.",
    updated: "December 2026",
    topics: [
      "LEN checks for SEO titles and descriptions",
      "Pre-publish QA checklist with Pass / Fix",
      "Page update log with desktop and mobile checks",
      "VLOOKUP for category URLs",
      "Summary with COUNTIF and AVERAGEIF"
    ],
    embed: "",
    view: ""
  }

  /* Optional, remove the comment marks to show it. Better kept as a separate product listing.
  ,{
    kind: "sheet",
    title: "CRM Cleaning & Deduplication Template",
    note: "A paste-and-go template: drop a raw contact export into one tab and get clean names, emails and +62 phone numbers, duplicate flags and a summary, without changing the original data.",
    updated: "December 2026",
    topics: [
      "Live formulas for 500 rows",
      "Duplicate and Needs Review flags",
      "Summary dashboard with chart"
    ],
    embed: "",
    view: ""
  }
  */
];
