# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo_yaml_test import YamlTransactionCase

from odoo.tests.common import tagged


@tagged("post_install", "-at_install")
class TestSsiAccountClosing(YamlTransactionCase):
    """Cover period closing types, mappings and the closing workflow."""

    def test_ssi_account_closing(self):
        """Run the period closing scenarios."""
        self.run_yaml_scenario("test_data_ssi_account_closing.yaml")
