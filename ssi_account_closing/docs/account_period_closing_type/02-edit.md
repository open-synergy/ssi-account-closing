# Edit Period Closing Type

> **Module:** `ssi_account_closing`\
> **Model:** `account.period_closing_type`\
> **Menu:** Financial Accounting > Configuration > Miscellaneous > Period Closing Types\
> **Actor:** _Period Closing Type_ configurator group\
> **Requires:** `01-create`\
> **Inline Actions:** `action_generate_code` (Generate Code), `action_reset_code` (Reset
> code)

## Pre-Condition

- **Record:** The period closing type exists.
- **Access:** User is in the _Period Closing Type_ configurator group.

## Flow

1. Open the **Financial Accounting > Configuration > Miscellaneous > Period Closing
   Types** menu.
2. Open the record to edit.
3. Click **Edit**.
4. Change the required fields, including the lines on the **Mapping** tab. After
   changing **Code**, **Generate Code** assigns a code from the configured sequence.
5. Click **Save**.

## Post-Condition

- The record is updated with the new values.
- The accounts matched by a mapping follow its **Destination Account Domain**.
