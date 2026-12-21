"""Print bank holidays in England and Wales for 2027."""

import json
from urllib.request import urlopen


def main():
    with urlopen("https://www.gov.uk/bank-holidays.json", timeout=15) as response:
        holidays = json.load(response)

    for event in holidays["england-and-wales"]["events"]:
        if event["date"].startswith("2027-"):
            print(f"{event['date']} - {event['title']}")


if __name__ == "__main__":
    main()
