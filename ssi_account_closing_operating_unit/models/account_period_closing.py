# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo import models


# Extends the period closing with a single operating unit and propagates that
# operating unit to the accounting entry generated when the closing is done.
class AccountPeriodClosing(models.Model):  # pylint: disable=too-few-public-methods
    _name = "account.period_closing"
    _inherit = [
        "account.period_closing",
        "mixin.single_operating_unit",
    ]

    def _prepare_account_move(self):
        """Add the operating unit of the closing to the journal entry.

        The closing document is the only source of the operating unit of
        the entry, so the value is copied even when it is empty. The
        journal lines take it over from the entry.

        :return: dict of ``account.move`` values
        """
        res = super()._prepare_account_move()
        res["operating_unit_id"] = self.operating_unit_id.id
        return res
