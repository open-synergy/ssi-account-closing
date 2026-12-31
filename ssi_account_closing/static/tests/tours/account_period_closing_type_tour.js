odoo.define("ssi_account_closing.account_period_closing_type_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // IK: docs/account_period_closing_type/01-create.md
    tour.register(
        "ssi_account_closing_period_closing_type_create",
        {
            test: true,
            url: "/web",
        },
        [
            // ── Flow 1 — Open the Period Closing Types menu.
            tour.stepUtils.showAppsMenuItem(),
            {
                content: "Open the Financial Accounting app",
                trigger:
                    '.o_app[data-menu-xmlid="ssi_financial_accounting.menu_root_financial_accounting"]',
            },
            {
                // The Configuration section is the last one of the app and
                // may be folded into the "+" overflow dropdown. Open that
                // dropdown only then; otherwise the section itself matches
                // first and nothing is clicked here.
                content: "Open the overflow menu if Configuration is folded",
                trigger:
                    ".o_menu_sections > li > " +
                    '[data-menu-xmlid="ssi_financial_accounting.menu_financial_accounting_configuration"], ' +
                    ".o_menu_sections li.o_extra_menu_items > a",
                run: function () {
                    if (this.$anchor.closest("li").hasClass("o_extra_menu_items")) {
                        this.$anchor[0].click();
                    }
                },
            },
            {
                // Directly visible: click the section to open its dropdown.
                // Folded: the "+" dropdown already lists every section
                // expanded and section headers ignore clicks, so only wait.
                content: "Open the Configuration section if it is not folded",
                trigger:
                    ".o_menu_sections > li > " +
                    '[data-menu-xmlid="ssi_financial_accounting.menu_financial_accounting_configuration"]' +
                    ":not(.dropdown-item), " +
                    ".o_menu_sections li.o_extra_menu_items.show > ul",
                run: function () {
                    if (this.$anchor.is("[data-menu-xmlid]")) {
                        this.$anchor[0].click();
                    }
                },
            },
            {
                content: "Open the menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_account_closing.account_period_closing_type_menu"]',
            },
            {
                content: "The list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Period Closing Types)",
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
            // ── Flow 3 — Fill in Name, Code and Default Journal.
            {
                content: "Fill Name",
                trigger: "input[name='name']",
                run: "text UI New Type",
            },
            {
                content: "Fill Code",
                trigger: "input[name='code']",
                run: "text UINEW",
            },
            {
                content: "Type in journal_id",
                trigger: ".o_field_many2one[name='journal_id'] input",
                run: "text UI Journal",
            },
            {
                content: "Pick journal_id from the dropdown",
                trigger: ".ui-autocomplete .ui-menu-item a:contains(UI Journal)",
                in_modal: false,
            },
            // ── Flow 4 — On the Mapping tab, click Add a line and fill in the line.
            {
                content: "Open the Mapping tab",
                trigger: ".o_notebook .nav-link:contains(Mapping)",
            },
            {
                content: "Click Add a line",
                trigger:
                    ".o_field_widget[name='mapping_ids'] .o_field_x2many_list_row_add a",
            },
            {
                // Scoped to the dialog body: before the dialog is rendered,
                // a bare selector would match the Name of the main form.
                content: "Fill the line name",
                trigger: ".modal-body input[name='name']",
                run: "text UI Mapping Line",
            },
            {
                content: "Click Save & Close",
                trigger: ".modal-footer button.btn-primary:contains(Close)",
            },
            // ── Flow 5 — Click Save.
            {
                content: "Click Save",
                trigger: ".o_form_button_save",
                extra_trigger: "body:not(:has(.modal))",
            },
            // ── Post-Condition — A new period closing type is created.
            {
                content: "The record is saved",
                trigger: ".o_form_view.o_form_readonly",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "The mapping line is listed",
                trigger: ".o_data_row:contains(UI Mapping Line)",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );
});
