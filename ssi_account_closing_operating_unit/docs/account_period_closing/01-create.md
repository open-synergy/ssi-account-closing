# Create Period Closing

> **Module:** `ssi_account_closing_operating_unit`\
> **Extends:** ssi_account_closing — model `account.period_closing`, action `01-create`

## Additional Pre-Condition

- **Module:** `ssi_account_closing_operating_unit` is installed.
- **Access:** User is in the _Multiple Operating Unit_ group
  (`operating_unit.group_multi_operating_unit`); without it the **Operating Unit** field
  described below is not visible.

## Additional Fields

When this module is installed, the create form gains one field:

- **Operating Unit**: The operating unit that owns this period closing. Filled from the
  user's default operating unit; change it if needed. The journal entry created when the
  closing is done, and all its journal items, take this operating unit.

## Modified — Record Visibility

- A user in the _Operating Unit_ data ownership group of Period Closing sees period
  closings whose **Operating Unit** is one of the operating units assigned to them
  (record rule `account_period_closing_rule_ou`). This is not a Flow step.
