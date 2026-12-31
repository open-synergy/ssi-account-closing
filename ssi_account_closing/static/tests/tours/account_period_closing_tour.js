odoo.define("ssi_account_closing.account_period_closing_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // IK: docs/account_period_closing/01-create.md
    tour.register(
        "ssi_account_closing_period_closing_create",
        {
            test: true,
            url: "/web",
        },
        [
            // ── Flow 1 — Open the Period Closings menu.
            tour.stepUtils.showAppsMenuItem(),
            {
                content: "Open the Financial Accounting app",
                trigger:
                    '.o_app[data-menu-xmlid="ssi_financial_accounting.menu_root_financial_accounting"]',
            },
            {
                content: "Open the menu section",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_financial_accounting.menu_periodic_processing"]',
            },
            {
                content: "Open the menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_account_closing.period_closing_menu"]',
            },
            {
                content: "The list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Period Closings)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 2 — Click Create.
            {
                content: "Click Create",
                trigger: ".o_list_button_add",
            },
            {
                content: "A new form is displayed",
                trigger: ".o_form_view.o_form_editable",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 3 — Fill in Type, Date and Period.
            {
                content: "Type in type_id",
                trigger: ".o_field_many2one[name='type_id'] input",
                run: "text UI Create Type",
            },
            {
                content: "Pick type_id from the dropdown",
                trigger: ".ui-autocomplete .ui-menu-item a:contains(UI Create Type)",
                in_modal: false,
            },
            {
                content: "Fill Date",
                trigger: ".o_field_widget[name='date'] input",
                run: "text 01/31/2024",
            },
            {
                content: "Type in period_id",
                trigger: ".o_field_many2one[name='period_id'] input",
                run: "text UI Create Period",
            },
            {
                content: "Pick period_id from the dropdown",
                trigger: ".ui-autocomplete .ui-menu-item a:contains(UI Create Period)",
                in_modal: false,
            },
            // ── Flow 4 — On the Accounting tab, check Journal.
            {
                content: "Open the Accounting tab",
                trigger: ".o_notebook .nav-link:contains(Accounting)",
            },
            {
                content: "Journal is filled",
                trigger:
                    ".o_field_many2one[name='journal_id'] input:propValueContains(UI Journal)",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 5 — Click Save.
            {
                content: "Click Save",
                trigger: ".o_form_button_save",
            },
            // ── Post-Condition — A new period closing is in Draft status.
            {
                content: "The record is saved",
                trigger: ".o_form_view.o_form_readonly",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Status is Draft",
                trigger:
                    ".o_statusbar_status .o_arrow_button[data-value='draft'].btn-primary",
                extra_trigger: "body:not(:has(.modal))",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );

    // IK: docs/account_period_closing/04-confirm.md
    tour.register(
        "ssi_account_closing_period_closing_confirm",
        {
            test: true,
            url: "/web",
        },
        [
            // ── Flow 1 — Open the Period Closings menu.
            tour.stepUtils.showAppsMenuItem(),
            {
                content: "Open the Financial Accounting app",
                trigger:
                    '.o_app[data-menu-xmlid="ssi_financial_accounting.menu_root_financial_accounting"]',
            },
            {
                content: "Open the menu section",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_financial_accounting.menu_periodic_processing"]',
            },
            {
                content: "Open the menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_account_closing.period_closing_menu"]',
            },
            {
                content: "The list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Period Closings)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 2 — Open the record to confirm.
            {
                content: "Open the record",
                trigger: ".o_data_row:contains(UI Confirm Type) td.o_data_cell:first",
            },
            {
                content: "The form is displayed",
                trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 3 — Click Confirm.
            {
                content: "Click Confirm",
                trigger: ".o_statusbar_buttons button[name='action_confirm']",
                extra_trigger: ".o_form_view",
            },
            // ── Flow 4 — Click OK on the confirmation dialog.
            {
                content: "Confirm the dialog",
                trigger: ".modal-footer button.btn-primary",
            },
            // ── Post-Condition — Status is Waiting for Approval.
            {
                content: "Status is Waiting for Approval",
                trigger:
                    ".o_statusbar_status .o_arrow_button[data-value='confirm'].btn-primary",
                extra_trigger: "body:not(:has(.modal))",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );

    // IK: docs/account_period_closing/05-approve.md
    tour.register(
        "ssi_account_closing_period_closing_approve",
        {
            test: true,
            url: "/web",
        },
        [
            // ── Flow 1 — Open the Period Closings menu.
            tour.stepUtils.showAppsMenuItem(),
            {
                content: "Open the Financial Accounting app",
                trigger:
                    '.o_app[data-menu-xmlid="ssi_financial_accounting.menu_root_financial_accounting"]',
            },
            {
                content: "Open the menu section",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_financial_accounting.menu_periodic_processing"]',
            },
            {
                content: "Open the menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_account_closing.period_closing_menu"]',
            },
            {
                content: "The list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Period Closings)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 2 — Open the record to approve.
            {
                content: "Open the record",
                trigger: ".o_data_row:contains(UI Approve Type) td.o_data_cell:first",
            },
            {
                content: "The form is displayed",
                trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 3 — Click Approve.
            {
                content: "Click Approve",
                trigger: ".o_statusbar_buttons button[name='action_approve_approval']",
                extra_trigger: ".o_form_view",
            },
            // ── Flow 4 — Click OK on the confirmation dialog.
            {
                content: "Confirm the dialog",
                trigger: ".modal-footer button.btn-primary",
            },
            // ── Post-Condition — Status is Done.
            {
                content: "Status is Done",
                trigger:
                    ".o_statusbar_status .o_arrow_button[data-value='done'].btn-primary",
                extra_trigger: "body:not(:has(.modal))",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );

    // IK: docs/account_period_closing/06-reject.md
    tour.register(
        "ssi_account_closing_period_closing_reject",
        {
            test: true,
            url: "/web",
        },
        [
            // ── Flow 1 — Open the Period Closings menu.
            tour.stepUtils.showAppsMenuItem(),
            {
                content: "Open the Financial Accounting app",
                trigger:
                    '.o_app[data-menu-xmlid="ssi_financial_accounting.menu_root_financial_accounting"]',
            },
            {
                content: "Open the menu section",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_financial_accounting.menu_periodic_processing"]',
            },
            {
                content: "Open the menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_account_closing.period_closing_menu"]',
            },
            {
                content: "The list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Period Closings)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 2 — Open the record to reject.
            {
                content: "Open the record",
                trigger: ".o_data_row:contains(UI Reject Type) td.o_data_cell:first",
            },
            {
                content: "The form is displayed",
                trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 3 — Click Reject.
            {
                content: "Click Reject",
                trigger: ".o_statusbar_buttons button[name='action_reject_approval']",
                extra_trigger: ".o_form_view",
            },
            // ── Flow 4 — Click OK on the confirmation dialog.
            {
                content: "Confirm the dialog",
                trigger: ".modal-footer button.btn-primary",
            },
            // ── Post-Condition — Status is Rejected.
            {
                content: "Status is Rejected",
                trigger:
                    ".o_statusbar_status .o_arrow_button[data-value='reject'].btn-primary",
                extra_trigger: "body:not(:has(.modal))",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );

    // IK: docs/account_period_closing/10-cancel.md
    tour.register(
        "ssi_account_closing_period_closing_cancel",
        {
            test: true,
            url: "/web",
        },
        [
            // ── Flow 1 — Open the Period Closings menu.
            tour.stepUtils.showAppsMenuItem(),
            {
                content: "Open the Financial Accounting app",
                trigger:
                    '.o_app[data-menu-xmlid="ssi_financial_accounting.menu_root_financial_accounting"]',
            },
            {
                content: "Open the menu section",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_financial_accounting.menu_periodic_processing"]',
            },
            {
                content: "Open the menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_account_closing.period_closing_menu"]',
            },
            {
                content: "The list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Period Closings)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 2 — Open the record to cancel.
            {
                content: "Open the record",
                trigger: ".o_data_row:contains(UI Cancel Type) td.o_data_cell:first",
            },
            {
                content: "The form is displayed",
                trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 3 — Click Cancel.
            {
                content: "Click Cancel",
                trigger: ".o_statusbar_buttons button:enabled:contains(Cancel)",
                extra_trigger: ".o_form_view",
            },
            {
                content: "The wizard is open",
                trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 4 — Select the cancellation reason.
            {
                content: "Select the reason",
                trigger:
                    ".o_field_widget[name='cancel_reason_id'] .o_radio_item:contains(UI Tour Reason) input",
            },
            // ── Flow 5 — Click Confirm.
            {
                content: "Confirm the wizard",
                trigger: ".modal-footer button[name='action_confirm']",
            },
            {
                content: "Confirm the dialog",
                trigger: ".modal-footer button.btn-primary",
            },
            // ── Post-Condition — Status is Cancelled.
            {
                content: "Status is Cancelled",
                trigger:
                    ".o_statusbar_status .o_arrow_button[data-value='cancel'].btn-primary",
                extra_trigger: "body:not(:has(.modal))",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );
});
