from datetime import date, datetime


date_text = input("Enter a date (YYYY-MM-DD): ")
target_date = datetime.strptime(date_text, "%Y-%m-%d").date()
days_to_go = (target_date - date.today()).days

print(f"There are {days_to_go} days from today until {target_date}.")
