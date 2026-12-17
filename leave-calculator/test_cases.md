| # | Start date | Date to check | Carried over | Taken | Expected | Why it's there | Actual | Pass? |
|---|---|---|---|---|---|---|---|---|
| 1 | 2020-01-01 | 2027-01-01 | 0 | 0 | 0 | Edge: first day of the year | | |
| 2 | 2020-01-01 | 2027-06-30 | 0 | 0 | 12.5 | Normal: mid-year | | |
| 3 | 2020-01-01 | 2027-12-31 | 0 | 0 | 25 | Edge: last day of the year | | |
| 4 | 2027-10-01 | 2027-12-31 | 0 | 0 | 6.5 | Normal: started during the year | | |
| 5 | 2020-01-01 | 2027-01-01 | 8 | 0 | 3 | Edge: more carried over than allowed | | |
| 6 | 2020-01-01 | 2027-12-31 | 3 | 0 | 28 | Edge: carry-over at the limit | | |
| 7 | 2020-01-01 | 2027-03-01 | 0 | 6 | -2 | Edge: more taken than built up | | |
| 8 | 2020-01-01 | 2028-12-30 | 0 | 0 | 25 | Edge: leap year | | |
| 9 | 2027-10-01 | 2027-09-15 | 0 | 0 | A message saying the date is before the start date | Wrong input: date before the start date | | |
| 10 | 2020-01-01 | 2027-01-10 | 0 | 0 | 0.5 | Rounding: nearest half day rounds down, not always up | | |
| 11 | 2020-01-01 | 2027-01-11 | 0 | 0 | 1 | Edge: include the date being checked in accrual | | |
| 12 | 2020-01-01 | 2028-04-15 | 0 | 0 | 7 | Edge: using 366 days gives 7; incorrectly using 365 gives 7.5 | | |
| 13 | 2026-12-01 | 2027-01-10 | 0 | 0 | 0.5 | Edge: accrual resets on January 1, excluding last December | | |
| 14 | 2020-01-01 | 2027-12-31 | 1.5 | 2.5 | 24 | Normal: carry-over below the cap and fractional leave taken | | |
