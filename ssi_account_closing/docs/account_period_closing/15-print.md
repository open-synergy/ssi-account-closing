# Print Period Closing

> **Module:** `ssi_account_closing`\
> **Model:** `account.period_closing`\
> **Menu:** Financial Accounting > Periodic Processing > Period Closings\
> **Actor:** _Period Closing_ **User** group\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** The period closing exists.
- **Config:** A print document type with a report is configured for this model.
- **Access:** User has read access to period closings.

## Flow

1. Open the **Financial Accounting > Periodic Processing > Period Closings** menu.
2. Open the record to print.
3. Click **Print**.
4. In the wizard, select the report and click **Print**.

## Post-Condition

- The selected report is generated.
