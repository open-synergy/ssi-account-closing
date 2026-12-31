# Confirm Period Closing

> **Module:** `ssi_account_closing`\
> **Model:** `account.period_closing`\
> **Menu:** Financial Accounting > Periodic Processing > Period Closings\
> **Actor:** _Period Closing_ **User** group\
> **State:** `draft` → `confirm`\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** Status is **Draft**.
- **Config:** An active `policy.template` for this model grants `confirm_ok` for state
  `draft` to the actor's group.
- **Config:** An active `approval.template` for this model has at least one approver
  level.
- **Config:** An active `sequence.template` exists for this model.
- **Access:** User is in the _Period Closing_ **User** group.

## Flow

1. Open the **Financial Accounting > Periodic Processing > Period Closings** menu.
2. Open the record to confirm.
3. Click **Confirm**.
4. Click **OK** on the confirmation dialog.

## Post-Condition

- Status changes to **Waiting for Approval**.
- Approval records are created for each approver level.
