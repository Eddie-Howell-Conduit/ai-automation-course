# Annual leave calculator

The project in `leave-calculator/` helps employees check how much annual leave
they have earned by a chosen date. It uses Python with a Streamlit page.

## Rules

- Use UK English.
- Never put real personal data in the code. Use fictional examples and test data.
- Follow the [leave-policy skill](.agents/skills/leave-policy/SKILL.md) for all leave calculations.
- Do not change `leave-calculator/leave_calculator.py` unless the user explicitly asks you to.
- Before you say a task on the leave calculator is done, go through leave-calculator/checklist.md and report each item as passed or failed, with how you checked it.

## booth-booking

This small prototype helps a club member check and reserve a phone booth for a sample day. Work only inside booth-booking, apart from this agreed root section.

- Use Next.js with TypeScript and a local CSV of invented bookings. Keep the decision logic separate from the page and share it with the check endpoint.
- Never put real personal data in the code. Use no real company information, names, member records, email addresses, logos or production services.
- Secrets go in `.env`, never in the code. Keep `.env` out of Git. This demo needs no credentials.
- Propose a numbered plan first. Wait for my explicit approval. Build only the feature I approve, show how to check it and stop for my review and screenshot.
- Keep the original sample file unchanged. A confirmed demo booking lasts until the page is refreshed. Do not send email, deploy or connect live accounts.
- I will run run_tests.py myself. Do not run it or change expected answers to match an error.
