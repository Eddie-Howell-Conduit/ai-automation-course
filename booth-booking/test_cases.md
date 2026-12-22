| ID | Booth | Start | Minutes | Expected | Why |
| --- | --- | --- | --- | --- | --- |
| T01 | A | 10:30 | 45 | Available | Starts exactly when D02 ends. |
| T02 | A | 10:15 | 15 | Unavailable | Overlaps D02. |
| T03 | A |  | 30 | Choose a start time | Missing input should give a helpful message. |
| T04 | A | 16:00 | 30 | Available | Ends exactly at closing time. |
| T05 | A | 16:00 | 45 | Outside opening hours | Runs past closing time. |
| T06 | B | 10:00 | 15 | Available | Booth A is busy and B is free. |
| T07 | A | 15:00 | 15 | Unavailable | D05 has an empty optional note but still occupies A. |
| T08 | A | 09:45 | 60 | Unavailable | The request surrounds an existing booking. |
| T09 | A | 10:00 | 15 | Unavailable | Same time as T06, different booth. |