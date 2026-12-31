# Approve Period Closing

> **Module:** `ssi_account_closing`\
> **Model:** `account.period_closing`\
> **Menu:** Financial Accounting > Periodic Processing > Period Closings\
> **Actor:** Approver on the pending approval level (**Validator** group)\
> **State:** `confirm` → `done`\
> **Requires:** `04-confirm`

## Pre-Condition

- **Record:** Status is **Waiting for Approval**.
- **Config:** An active `policy.template` for this model grants `approve_ok` for state
  `confirm` to the actor's group.
- **Access:** User is an approver of the pending approval level.

## Flow

1. Open the **Financial Accounting > Periodic Processing > Period Closings** menu.
2. Open the record to approve.
3. Click **Approve**.
4. Click **OK** on the confirmation dialog.

## Post-Condition

- When all approval levels are fulfilled, the closing is finished automatically and
  status changes to **Done**.
- The document number is assigned.
- A posted journal entry is created from the mappings and shown in **# Accounting
  Entry** on the **Accounting** tab.
- An error is shown, and nothing changes, when a computation fails.
