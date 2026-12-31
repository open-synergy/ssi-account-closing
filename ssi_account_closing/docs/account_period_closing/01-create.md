# Create Period Closing

> **Module:** `ssi_account_closing`\
> **Model:** `account.period_closing`\
> **Menu:** Financial Accounting > Periodic Processing > Period Closings\
> **Actor:** _Period Closing_ **User** group\
> **State:** `-` → `draft`

## Pre-Condition

- **Data:** A period closing type with mappings exists.
- **Data:** A date range of one of the period types of that closing type exists.
- **Data:** A journal of type _Miscellaneous_ exists.
- **Config:** An active `sequence.template` exists for this model.
- **Access:** User is in the _Period Closing_ **User** group.

## Flow

1. Open the **Financial Accounting > Periodic Processing > Period Closings** menu.
2. Click **Create**.
3. Fill in the fields:
   - **Type** _(required)_: the closing type; it fills **Journal** and the
     **Mapping(s)** tab.
   - **Date** _(required)_: accounting date of the journal entry.
   - **Period** _(required)_: only date ranges of the period types of the type; it fills
     **Date Start** and **Date End**.
4. On the **Accounting** tab, check **Journal** _(required)_ and change it if needed.
5. Click **Save**.

## Post-Condition

- A new period closing is created in **Draft** status.
