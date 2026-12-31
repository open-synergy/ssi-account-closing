# Edit Period Closing

> **Module:** `ssi_account_closing`\
> **Model:** `account.period_closing`\
> **Menu:** Financial Accounting > Periodic Processing > Period Closings\
> **Actor:** _Period Closing_ **User** group\
> **Requires:** `01-create`\
> **Inline Actions:** `action_reload_policy_template` (Reload Template Policy)

## Pre-Condition

- **Record:** Status is **Draft**.
- **Access:** User is in the _Period Closing_ **User** group.

## Flow

1. Open the **Financial Accounting > Periodic Processing > Period Closings** menu.
2. Open the record to edit.
3. Click **Edit**.
4. Change the fields. Changing **Type** rebuilds the lines of the **Mapping(s)** tab and
   the **Journal**.
5. On the **Policies** tab, users of the _Settings_ group may click **Reload Template
   Policy** to apply the current policy template.
6. Click **Save**.

## Post-Condition

- The record is updated with the new values.
