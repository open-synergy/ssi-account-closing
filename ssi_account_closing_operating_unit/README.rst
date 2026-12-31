.. image:: https://img.shields.io/badge/licence-AGPL--3-blue.svg
   :target: http://www.gnu.org/licenses/agpl-3.0-standalone.html
   :alt: License: AGPL-3

===============================
Period Closing + Operating Unit
===============================

Glue module that adds Operating Unit support to the Period Closing module.
Extends ``account.period_closing`` with ``mixin.single_operating_unit``, so
period closing documents can be scoped and restricted per operating unit.
The accounting entry of a finished period closing, including all its journal
items, takes the operating unit of the period closing document.


Work Instruction
================

* `Create Period Closing <docs/account_period_closing/01-create.html>`_


Bug Tracker
===========

Bugs are tracked on `GitHub Issues
<https://github.com/open-synergy/ssi-account-closing/issues>`_. In case of trouble, please
check there if your issue has already been reported. If you spotted it first,
help us smash it by providing detailed and welcomed feedback.


Credits
=======

Contributors
------------

* Andhitia Rama <andhitia.r@gmail.com>

Maintainer
----------

.. image:: https://simetri-sinergi.id/logo.png
   :alt: PT. Simetri Sinergi Indonesia
   :target: https://simetri-sinergi.id

This module is maintained by the PT. Simetri Sinergi Indonesia.
