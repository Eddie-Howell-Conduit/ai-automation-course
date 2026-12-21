from datetime import date

import streamlit as st

from leave_calculator import calculate_accrued_leave


st.set_page_config(page_title="Annual leave calculator")
st.title("Annual leave calculator")
st.write("Enter your employment start date and the date you want to check.")

left, right = st.columns(2)
start_date = left.date_input(
    "Start date", value=None, min_value=date(1900, 1, 1), format="DD/MM/YYYY"
)
check_date = right.date_input(
    "Date to check", min_value=date(1900, 1, 1), format="DD/MM/YYYY"
)

left, right = st.columns(2)
carry_over = left.number_input("Days carried over", min_value=0.0, step=0.5)
leave_taken = right.number_input("Days taken", min_value=0.0, step=0.5)
st.caption(
    "Up to 3 days can carry over from the previous year. "
    "Count only leave taken from 1 January up to and including the date you’re checking."
)

st.divider()
if start_date is None or check_date is None:
    st.info("Select both dates to see your leave balance.")
else:
    try:
        earned = calculate_accrued_leave(check_date, start_date)
    except ValueError as error:
        st.error(str(error))
    else:
        balance = earned + min(carry_over, 3) - leave_taken
        st.metric(f"Leave balance on {check_date:%d %B %Y}", f"{balance:.1f} days")
