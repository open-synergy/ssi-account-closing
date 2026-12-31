# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests.common import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiAccountPeriodClosing(HttpSavepointCase):
    """Tour test of the operating unit field of the period closing."""

    @classmethod
    def setUpClass(cls):
        """Grant ``admin`` the groups and operating unit used by the tour."""
        super().setUpClass()
        admin = cls.env.ref("base.user_admin")
        partner = cls.env["res.partner"].create({"name": "UI Closing OU Partner"})
        operating_unit = cls.env["operating.unit"].create(
            {
                "name": "UI Closing Operating Unit",
                "code": "UICOU",
                "partner_id": partner.id,
            }
        )
        admin.write(
            {
                "groups_id": [
                    (
                        4,
                        cls.env.ref("ssi_account_closing.period_closing_user_group").id,
                    ),
                    (4, cls.env.ref("operating_unit.group_multi_operating_unit").id),
                ],
                "assigned_operating_unit_ids": [(4, operating_unit.id)],
            }
        )

    def test_field_operating_unit(self):
        """Run the create tour of the operating unit field.

        IK: docs/account_period_closing/01-create.md
        """
        self.start_tour(
            "/web",
            "ssi_account_closing_operating_unit_account_period_closing_field_ou",
            login="admin",
        )
