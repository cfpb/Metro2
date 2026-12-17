/* eslint-disable @typescript-eslint/no-unsafe-return */
import COL_DEF_CONSTANTS from '@src/constants/colDefConstants'
import getHeaderName from '@src/utils/getHeaderName'
import { Link } from '@tanstack/react-router'
import type { ColDef } from 'ag-grid-community'
import type { ReactElement } from 'react'

const groups = new Map([
  ['Present state', ['acct_stat', 'php', 'php1']],
  ['Dates', ['dofd', 'date_closed', 'doai', 'dolp']],
  [
    'Amounts',
    [
      'current_bal',
      'amt_past_due',
      'smpa',
      'actual_pmt_amt',
      'orig_chg_off_amt',
      'credit_limit',
      'hcola'
    ]
  ],
  [
    'Special conditions',
    [
      'spc_com_cd',
      'compl_cond_cd',
      'cons_info_ind',
      'cons_info_ind_assoc',
      'l1__change_ind'
    ]
  ],
  [
    'Account level info',
    [
      'port_type',
      'acct_type',
      'pmt_rating',
      'terms_freq',
      'date_open',
      'terms_dur',
      'int_type_ind',
      'id_num'
    ]
  ],

  ['Consumer info (J1/J2)', ['ecoa', 'ecoa_assoc']],
  ['Purchased / sold (K2)', ['k2__purch_sold_ind', 'k2__purch_sold_name']],
  [
    'Specialized payment (K4)',
    [
      'k4__balloon_pmt_amt',
      'k4__balloon_pmt_due_dt',
      'k4__spc_pmt_ind',
      'k4__deferred_pmt_st_dt'
    ]
  ],
  ['Account change (L1)', ['l1__new_acc_num', 'l1__new_id_num']],
  [
    'Previous values',
    [
      'previous_values__activity_date',
      'previous_values__acct_stat',
      'previous_values__dofd',
      'previous_values__date_closed',
      'previous_values__current_bal',
      'previous_values__orig_chg_off_amt',
      'previous_values__port_type',
      'previous_values__acct_type',
      'previous_values__date_open',
      'previous_values__pmt_rating',
      'previous_values__id_num',
      'previous_values__ecoa',
      'previous_values__ecoa_assoc',
      'previous_values__cons_info_ind',
      'previous_values__cons_info_ind_assoc',
      'previous_values__l1__change_ind',
      'previous_values__l1__new_acc_num',
      'previous_values__l1__new_id_num'
    ]
  ]
])

const getEvaluatorColDefs = (fieldsUsed: string[], eventId: string): ColDef[] => {
  const defaults = new Set(['cons_acct_num', 'activity_date'])
  const openByDefault = new Set([
    'Special conditions',
    'Amounts',
    'Dates',
    'Present state'
  ])


  // Make sure php1 follows php if php is in fields used
  if (fieldsUsed.includes('php') && !fieldsUsed.includes('php1')) {
    fieldsUsed.splice(fieldsUsed.indexOf('php'), 0, 'php1')
  }

  const defs = [
    {
      field: 'cons_acct_num',
      headerName: 'Account number',
      initialWidth: 200,
      pinned: 'left' as const,
      lockPinned: true,
      cellRenderer: ({ value }: { value: string }): ReactElement => (
        <Link
          to='/events/$eventId/accounts/$accountId'
          params={{ accountId: value, eventId }}
          className='a-link'>
          {value}
        </Link>
      ),
      suppressSpanHeaderHeight: true
    },
    {
      field: 'activity_date',
      headerName: 'Activity date',
      ...COL_DEF_CONSTANTS.activity_date,
      suppressSpanHeaderHeight: true
    }
  ]

  defs.push({
    headerName: 'Fields used by the evaluator',
    headerStyle: { backgroundColor: '#fff6ec' },
    children: fieldsUsed.map((field, i) => ({
      field,
      headerName: getHeaderName(field),
      headerStyle: { backgroundColor: '#fff6ec' },
      ...COL_DEF_CONSTANTS[field],
      columnGroupShow: i == 0 ? '' : 'open'
    })),
    suppressStickyLabel: true,
    openByDefault: true,
    groupId: 'fields_used'
  })

  const groupArray = [...groups]
  for (const [key, value] of groupArray) {
    const items = value.filter(
      item => !fieldsUsed.includes(item) && !defaults.has(item)
    )
    const itemDefs = items.map((field, i) => ({
      field,
      headerName: getHeaderName(field),
      ...COL_DEF_CONSTANTS[field],
      columnGroupShow:
        key === 'Previous values'
          ? field === 'previous_values__acct_stat'
            ? ''
            : 'open'
          : i == 0
            ? ''
            : 'open'
    }))
    defs.push({
      headerName: key,
      children: itemDefs,
      suppressStickyLabel: true,
      openByDefault: openByDefault.has(key),
      groupId: key.replaceAll(' ', '_').toLowerCase()
    })
  }

  return defs
}

export default getEvaluatorColDefs
