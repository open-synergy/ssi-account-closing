# Restart Period Closing

> **Module:** `ssi_account_closing`\
> **Model:** `account.period_closing`\
> **Menu:** Financial Accounting > Periodic Processing > Period Closings\
> **Actor:** _Period Closing_ **Validator** group\
> **State:** `cancel` → `draft`\
> **Requires:** `10-cancel`

## Pre-Condition

- **Record:** Status is **Cancelled**.
- **Config:** An active `policy.template` for this model grants `restart_ok` for state
  that status to the actor's group.
- **Access:** User is in the _Period Closing_ **Validator** group.

## Flow

1. Open the **Financial Accounting > Periodic Processing > Period Closings** menu.
2. Open the record to restart.
3. Click **Restart**.
4. Click **OK** on the confirmation dialog.

## Post-Condition

- Status returns to **Draft**.
- Approval records are removed.
