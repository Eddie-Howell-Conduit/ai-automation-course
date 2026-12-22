# Event transcript quote finder

Build a small web application that allows members of a private members’ club to check phone booth availability and reserve time slots, reducing manual administration and preventing double bookings.

## First prototype

- Allow members to select between two phone booths, Booth A and Booth B.

- Select a start time in 15-minute intervals and a booking duration of 15, 30, 45 or 60 minutes.

- Check availability against existing fictional bookings and opening hours.
- Display the booking end time and confirm whether the selected slot is available.

- Allow members to confirm an available booking and display a booking summary.

- Provide clear feedback when a slot is unavailable, outside opening hours or required information is missing.

## Recommended stack: Python, Streamlit and SQLite

- Frontend: Next.js and Tailwind CSS to create a responsive, mobile-friendly booking interface.

- Backend: TypeScript handles booking logic, calculates end times, validates inputs and prevents overlapping reservations.

- Data: The initial prototype uses a local CSV file containing fictional bookings. The production version will use Supabase with PostgreSQL to store and manage bookings permanently.

- Email notifications: The production version will use Amazon SES to send booking confirmations, reminders, cancellations and rescheduling notifications.

- Hosting and cost: Develop and test the prototype in GitHub Codespaces using VS Code at no additional software cost. The production application will be hosted on Cloudflare Workers, with estimated combined running costs of approximately $30 per month.

This stack allows me to test whether members can find and reserve available phone booths independently, while providing a foundation for future features such as email verification, booking management and a staff administration dashboard.
