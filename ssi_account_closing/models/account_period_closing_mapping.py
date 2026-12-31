# Copyright 2022 OpenSynergy Indonesia
# Copyright 2022 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).


import re

from odoo import _, fields, models
from odoo.exceptions import UserError

from odoo.addons.mis_builder.models.accounting_none import AccountingNone
from odoo.addons.mis_builder.models.aep import AccountingExpressionProcessor as AEP
from odoo.addons.mis_builder.models.data_error import DataError
from odoo.addons.mis_builder.models.mis_safe_eval import mis_safe_eval

# Only the ``[account]`` placeholder is replaced, never the word "account"
# elsewhere in the expression (e.g. in ``analytic_account_id``).
ACCOUNT_TOKEN_RE = re.compile(r"\[\s*account\s*\]")


class AccountPeriodClosingMapping(models.Model):
    """Mapping line of a period closing document.

    Holds the computation and the accounts of one closing step. Each line is
    copied from the mappings of the closing type and turned into journal
    lines when the document is finished.
    """

    _name = "account.period_closing_mapping"
    _description = "Period Closing Mapping"
    _order = "closing_id, sequence, id"

    closing_id = fields.Many2one(
        string="Period Closing",
        comodel_name="account.period_closing",
        required=True,
        ondelete="cascade",
    )
    name = fields.Char(
        string="Description",
        required=True,
    )
    sequence = fields.Integer(
        string="Sequence",
        default=5,
        required=True,
    )
    python_computation = fields.Text(
        string="Computation",
        required=True,
        default="AccountingNone",
    )
    account_ids = fields.Many2many(
        string="Account(s)",
        comodel_name="account.account",
        relation="rel_period_closing_mapping_2_account",
        column1="mapping_id",
        column2="account_id",
    )

    def _prepare_create_move_line(self, account, amount):
        """Build the values of one journal line of this mapping.

        A positive ``amount`` is posted as debit, a negative one as credit.
        Extension point: override to add values to the journal line.

        :param account: ``account.account`` record of the line
        :param amount: signed amount of the line
        :return: dict of ``account.move.line`` values
        """
        self.ensure_one()
        return {
            "name": self.name,
            "account_id": account.id,
            "debit": amount > 0 and abs(amount) or 0.0,
            "credit": amount < 0 and abs(amount) or 0.0,
        }

    def _prepare_move_line(self):
        """Build the journal line commands of this mapping.

        The computation is evaluated once for every record of
        ``account_ids``. An account whose result is ``AccountingNone`` gets
        no line; any other number gets one line.

        :return: list of ``(0, 0, values)`` one2many commands
        :raises UserError: if the computation fails or returns something
            that is not a number
        """
        self.ensure_one()
        result = []
        for account in self.account_ids:
            amount = self._compute_amount(account)
            if amount is AccountingNone:
                continue
            if isinstance(amount, bool) or not isinstance(amount, (int, float)):
                detail = amount.name if isinstance(amount, DataError) else repr(amount)
                error_message = (
                    _(
                        """
Context: Create period closing entry
Database ID: %s
Problem: Computation of mapping %s for account %s returned %s
Solution: Fix the computation of the mapping
"""
                    )
                    % (self.id, self.name, account.code, detail)
                )
                raise UserError(error_message)
            result.append(
                (0, 0, self._prepare_create_move_line(account, float(amount)))
            )
        return result

    def _compute_amount(self, account):
        """Evaluate ``python_computation`` for one account.

        Every ``[account]`` placeholder is replaced by the account code and
        the expression is evaluated with the ``mis_builder``
        ``AccountingExpressionProcessor`` over ``date_start`` to
        ``date_end`` of the closing document.

        :param account: ``account.account`` record to evaluate
        :return: a number, ``AccountingNone`` or a ``mis_builder``
            ``DataError``
        """
        self.ensure_one()
        aep = AEP(self.closing_id.company_id, False, "account.account")
        computation = ACCOUNT_TOKEN_RE.sub(
            lambda match: "[%s]" % account.code, self.python_computation
        )
        aep.parse_expr(computation)
        aep.done_parsing()
        aep.do_queries(self.closing_id.date_start, self.closing_id.date_end)
        computation = aep.replace_expr(computation)
        return mis_safe_eval(computation, {"AccountingNone": AccountingNone})
