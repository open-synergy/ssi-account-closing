# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests.common import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiAccountPeriodClosingType(HttpSavepointCase):
    """Tour tests for ``account.period_closing_type`` work instructions."""

    @classmethod
    def setUpClass(cls):
        """Create the default journal picked by the tour."""
        super().setUpClass()
        cls.env["account.journal"].create(
            {"name": "UI Journal", "code": "UIPT", "type": "general"}
        )

    def test_create(self):
        """Run the create tour for ``account.period_closing_type``.

        IK: docs/account_period_closing_type/01-create.md
        """
        self.start_tour(
            "/web",
            "ssi_account_closing_period_closing_type_create",
            login="admin",
        )
