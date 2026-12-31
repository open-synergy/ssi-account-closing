# Delete Period Closing

> **Module:** `ssi_account_closing`\
> **Model:** `account.period_closing`\
> **Menu:** Financial Accounting > Periodic Processing > Period Closings\
> **Actor:** _Period Closing_ **User** group\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** Status is **Draft**.
- **Record:** Document number is still **/** (not yet generated).
- **Access:** User is in the _Period Closing_ **User** group.

## Flow

1. Open the **Financial Accounting > Periodic Processing > Period Closings** menu.
2. Select the records to delete (check the checkbox).
3. Click **Action** > **Delete**. **(19.0 and later: "Actions")**
4. Click **OK** to confirm. **(19.0 and later: "Delete")**

## Post-Condition

- The selected records are permanently removed.
