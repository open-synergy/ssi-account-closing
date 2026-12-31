# Reset Document Number — Period Closing

> **Module:** `ssi_account_closing`\
> **Model:** `account.period_closing`\
> **Menu:** Financial Accounting > Periodic Processing > Period Closings\
> **Actor:** _Period Closing_ **Validator** group\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** Status is **Draft**.
- **Config:** An active `policy.template` for this model grants `manual_number_ok` for
  state `draft` to the actor's group.
- **Access:** User is in the _Period Closing_ **Validator** group.

## Flow

1. Open the **Financial Accounting > Periodic Processing > Period Closings** menu.
2. Open the record.
3. Click **Reset Document Number**.
4. Click **OK** on the confirmation dialog.

## Post-Condition

- The document number returns to **/** and is assigned again by the sequence template
  later.
