# Create Period Closing Type

> **Module:** `ssi_account_closing`\
> **Model:** `account.period_closing_type`\
> **Menu:** Financial Accounting > Configuration > Miscellaneous > Period Closing Types\
> **Actor:** _Period Closing Type_ configurator group\
> **Inline Actions:** `action_generate_code` (Generate Code)

## Pre-Condition

- **Data:** A journal of type _Miscellaneous_ exists to be used as default journal.
- **Data:** Date range types exist to be used as period types.
- **Access:** User is in the _Period Closing Type_ configurator group.

## Flow

1. Open the **Financial Accounting > Configuration > Miscellaneous > Period Closing
   Types** menu.
2. Click **Create**.
3. Fill in the fields:
   - **Name** _(required)_: name of the closing type.
   - **Code** _(required)_: unique code; keep **/** and click **Generate Code** to use
     the configured sequence.
   - **Period Types**: date range types that may be chosen as closing period.
   - **Default Journal**: journal proposed on new closings.
4. On the **Mapping** tab, click **Add a line** and fill in the line in the dialog:

   - **Sequence**: order of the line.
   - **Name** _(required)_: becomes the label of the journal items.
   - **Python Computation** _(required)_: an accounting expression. Every `[account]` is
     replaced by the code of the processed account, e.g. `-balp[account]`.
   - **Destination Account Domain** _(required)_: selects the accounts the line applies
     to.

   Click **Save & Close**.

5. Click **Save**.

## Post-Condition

- A new period closing type is created.
