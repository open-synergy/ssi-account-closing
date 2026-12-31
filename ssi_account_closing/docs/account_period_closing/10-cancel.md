# Cancel Period Closing

> **Module:** `ssi_account_closing`\
> **Model:** `account.period_closing`\
> **Menu:** Financial Accounting > Periodic Processing > Period Closings\
> **Actor:** _Period Closing_ **Validator** group\
> **State:** `draft` / `confirm` / `done` → `cancel`\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** Status is **Draft**, **Waiting for Approval** or **Done**.
- **Config:** An active `policy.template` for this model grants `cancel_ok` for state
  that status to the actor's group.
- **Data:** A cancellation reason that applies to this model exists.
- **Access:** User is in the _Period Closing_ **Validator** group.

## Flow

1. Open the **Financial Accounting > Periodic Processing > Period Closings** menu.
2. Open the record to cancel.
3. Click **Cancel**.
4. In the wizard, select the **Cancellation reason**.
5. Click **Confirm**.

## Post-Condition

- Status changes to **Cancelled**.
- The journal entry of a finished closing is deleted.
