# Event transcript quote finder

Build a small internal app so colleagues can search across event transcripts and copy accurately attributed quotes without opening each document.

## First prototype

- Upload Word or plain-text transcripts and record the event name, date and speakers.
- Search by keyword or exact phrase and filter by event, date or speaker.
- Show each match in the original wording, with the surrounding text so colleagues can check the context.
- Let colleagues copy the quote with the speaker, event and date. If the speaker is unknown, say so rather than guessing.

## Recommended stack: Python, Streamlit and SQLite

- **Frontend:** A Streamlit page for uploading transcripts, searching and reviewing quotes.
- **Backend:** Python reads the documents, organises passages by speaker and returns matching text with its source.
- **Data:** SQLite stores the transcripts and event details in one database file. Its full-text search finds words and phrases without an AI service.
- **Hosting and cost:** Start on a work computer at no extra software cost. For team access, use an approved internal server or budget roughly £5–£15 a month for basic cloud hosting with persistent storage. Restrict access to authorised colleagues.

This stack lets us test whether colleagues can find and verify quotes faster without setting up a separate database server or building a custom website.
