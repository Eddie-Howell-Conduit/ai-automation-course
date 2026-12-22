# Before the build · acceptance checklist

| ID | Action | Expected | Pass / Fail | What I observed and evidence |
| --- | --- | --- | --- | --- |
| C1 | Select A, 10:30, 45 minutes. | The page shows 11:15 and Available. | PASS | Slot is green to show slot is avalible |
| C2 | Select A, 10:15, 15 minutes. | The page shows Unavailable and offers no confirmation. | PASSS | Box appears orange to show no slot is avalible |
| C3 | Try a blank start time. | The page says Choose a start time and creates no booking. | PASS | No confimation button is avabile and box does not chage colour |
| C4 | Compare A at 16:00 for 30 and 45 minutes. | The first ends at 16:30 and is available. The second goes past closing and is rejected. | PASS | Button appears on 30 min booking and disappears on 45 min booking |
| C5 | Confirm A at 10:30 for 45 minutes, then check the same slot again without refreshing. | One summary appears. The repeated check is unavailable. | PASS | Previous booking appear at bottom and when I try to book again the slot show as unavaible |
| C6 | On a fresh page, compare A and B at 10:00 for 15 minutes. | A is unavailable and B is available. | PASS | A appears and unavailbe and B is shows cofimation button|
