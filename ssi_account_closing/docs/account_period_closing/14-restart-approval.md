# Restart Approval Process of Period Closing

> **Module:** `ssi_account_closing`\
> **Model:** `account.period_closing`\
> **Menu:** Financial Accounting > Periodic Processing > Period Closings\
> **Actor:** _Period Closing_ **Validator** group\
> **Requires:** `04-confirm`

## Pre-Condition

- **Record:** Status is **Waiting for Approval**.
- **Config:** An active `policy.template` for this model grants `restart_approval_ok`
  for state `confirm` to the actor's group.
- **Access:** User is in the _Period Closing_ **Validator** group.

## Flow

1. Open the **Financial Accounting > Periodic Processing > Period Closings** menu.
2. Open the record.
3. Click **Restart Approval Process**.
4. Click **OK** on the confirmation dialog.

## Post-Condition

- The approval records are rebuilt from the current approval template; status stays
  **Waiting for Approval**.
