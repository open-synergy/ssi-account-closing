odoo.define("ssi_account_closing_operating_unit.account_period_closing_tour", function (
    require
) {
    "use strict";

    var tour = require("web_tour.tour");

    // IK: docs/account_period_closing/01-create.md (delta: Additional Fields)
    // Menu and Create steps are retraced from the base work instruction
    // ssi_account_closing/docs/account_period_closing/01-create.md, Flow 1-2.
    // The tour stops at the Operating Unit field and does not save.
    tour.register(
        "ssi_account_closing_operating_unit_account_period_closing_field_ou",
        {
            test: true,
            url: "/web",
        },
        [
            // ── Base Flow 1 — Open the Period Closings menu.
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
            // ── Base Flow 2 — Click Create.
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
            // ── Delta — the Operating Unit field is shown and can be filled.
            {
                content: "Type in operating_unit_id",
                trigger: ".o_field_many2one[name='operating_unit_id'] input",
                run: "text UI Closing Operating Unit",
            },
            {
                content: "Pick operating_unit_id from the dropdown",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(UI Closing Operating Unit)",
                in_modal: false,
            },
            {
                content: "Operating Unit is filled",
                trigger:
                    ".o_field_many2one[name='operating_unit_id'] input:propValueContains(UI Closing Operating Unit)",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );
});
