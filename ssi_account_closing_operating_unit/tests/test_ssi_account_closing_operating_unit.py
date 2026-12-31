# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo_yaml_test import YamlTransactionCase

from odoo.tests import tagged


@tagged("post_install", "-at_install")
class TestSsiAccountClosingOperatingUnit(YamlTransactionCase):
    """Scenarios of the operating unit support of the period closing."""

    def test_ssi_account_closing_operating_unit(self):
        """Run the operating unit field and record rule scenarios."""
        self.run_yaml_scenario("test_data_ssi_account_closing_operating_unit.yaml")

    def test_ssi_account_closing_operating_unit_propagation(self):
        """Run the journal entry operating unit propagation scenario."""
        self.run_yaml_scenario(
            "test_data_ssi_account_closing_operating_unit_propagation.yaml"
        )
