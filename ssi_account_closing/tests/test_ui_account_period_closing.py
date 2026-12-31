# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests.common import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiAccountPeriodClosing(HttpSavepointCase):
    """Tour tests for the ``account.period_closing`` work instructions."""

    @classmethod
    def setUpClass(cls):
        """Create the journal, periods, types and documents of the tours."""
        super().setUpClass()
        cls.admin = cls.env.ref("base.user_admin")
        cls.journal = cls.env["account.journal"].create(
            {"name": "UI Journal", "code": "UIPC", "type": "general"}
        )
        cls.accounts = cls.env["account.account"]
        for code in ["XUI1", "XUI2"]:
            cls.accounts |= cls.env["account.account"].create(
                {
                    "name": "UI closing %s" % code,
                    "code": code,
                    "user_type_id": cls.env.ref("account.data_account_type_revenue").id,
                }
            )
        cls.period_type = cls.env["date.range.type"].create({"name": "UI Period Type"})
        cls.period = cls.env["date.range"].create(
            {
                "name": "UI Create Period",
                "date_start": "2024-01-01",
                "date_end": "2024-01-31",
                "type_id": cls.period_type.id,
            }
        )
        cls.env["base.cancel_reason"].create(
            {"name": "UI Tour Reason", "code": "UITOUR", "global_use": True}
        )
        cls._create_type("UI Create Type", "UICRT")
        cls._create_closing("UI Confirm Type", "UICNF")
        approve = cls._create_closing("UI Approve Type", "UIAPR")
        approve.with_user(cls.admin).action_confirm()
        approve.invalidate_cache()
        reject = cls._create_closing("UI Reject Type", "UIRJT")
        reject.with_user(cls.admin).action_confirm()
        reject.invalidate_cache()
        cls._create_closing("UI Cancel Type", "UICAN")

    @classmethod
    def _create_type(cls, name, code):
        """Create a closing type that allows the fixture period.

        :param name: unique name used by the tour to find the record
        :param code: unique code of the type
        :return: ``account.period_closing_type`` record
        """
        return cls.env["account.period_closing_type"].create(
            {
                "name": name,
                "code": code,
                "journal_id": cls.journal.id,
                "period_type_ids": [(6, 0, cls.period_type.ids)],
            }
        )

    @classmethod
    def _create_closing(cls, type_name, code):
        """Create a draft closing with two balancing mappings.

        :param type_name: name of the closing type, shown in the list view
        :param code: unique code of the closing type
        :return: ``account.period_closing`` record
        """
        lines = [
            (
                0,
                0,
                {
                    "name": "UI line %s" % account.code,
                    "python_computation": computation,
                    "account_ids": [(6, 0, account.ids)],
                },
            )
            for account, computation in zip(cls.accounts, ["100", "-100"])
        ]
        return cls.env["account.period_closing"].create(
            {
                "date": "2024-01-31",
                "date_start": "2024-01-01",
                "date_end": "2024-01-31",
                "type_id": cls._create_type(type_name, code).id,
                "period_id": cls.period.id,
                "journal_id": cls.journal.id,
                "user_id": cls.admin.id,
                "mapping_ids": lines,
            }
        )

    def test_create(self):
        """Run the create tour for ``account.period_closing``.

        IK: docs/account_period_closing/01-create.md
        """
        self.start_tour(
            "/web", "ssi_account_closing_period_closing_create", login="admin"
        )

    def test_confirm(self):
        """Run the confirm tour for ``account.period_closing``.

        IK: docs/account_period_closing/04-confirm.md
        """
        self.start_tour(
            "/web", "ssi_account_closing_period_closing_confirm", login="admin"
        )

    def test_approve(self):
        """Run the approve tour for ``account.period_closing``.

        IK: docs/account_period_closing/05-approve.md
        """
        self.start_tour(
            "/web", "ssi_account_closing_period_closing_approve", login="admin"
        )

    def test_reject(self):
        """Run the reject tour for ``account.period_closing``.

        IK: docs/account_period_closing/06-reject.md
        """
        self.start_tour(
            "/web", "ssi_account_closing_period_closing_reject", login="admin"
        )

    def test_cancel(self):
        """Run the cancel tour for ``account.period_closing``.

        IK: docs/account_period_closing/10-cancel.md
        """
        self.start_tour(
            "/web", "ssi_account_closing_period_closing_cancel", login="admin"
        )
