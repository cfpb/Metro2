import { ITEMS_PER_PAGE } from '@src/constants/settings'
import { listValueValidator } from '@src/pages/Evaluator/utils/listValidator'
import { isNumeric } from '@src/utils/formatNumbers'
import { z } from 'zod'
import BooleanStringValidator from './booleanValidator'
import minMaxValidator from './minMaxValidator'
import sortValidator from './sortValidator'

export const evaluatorSchema = z.object({
  // ui params
  view: z.enum(['all', 'sample']).catch('sample').default('sample'),
  page: z.preprocess(
    val => (isNumeric(val) ? Number(val) : undefined),
    z.number().gt(0).int().catch(1).default(1)
  ),
  page_size: z.preprocess(
    val => (isNumeric(val) ? Number(val) : undefined),
    z.number().gt(0).int().catch(ITEMS_PER_PAGE).default(ITEMS_PER_PAGE)
  ),
  sort: sortValidator,

  // filter params
  amt_past_due_min: minMaxValidator,
  amt_past_due_max: minMaxValidator,
  current_bal_min: minMaxValidator,
  current_bal_max: minMaxValidator,
  acct_stat: listValueValidator('acct_stat'),
  compl_cond_cd: listValueValidator('compl_cond_cd'),
  php1: listValueValidator('php1'),
  pmt_rating: listValueValidator('pmt_rating'),
  spc_com_cd: listValueValidator('spc_com_cd'),
  terms_freq: listValueValidator('terms_freq'),
  l1__change_ind: listValueValidator('l1__change_ind'),
  cons_info_ind: listValueValidator('cons_info_ind'),
  cons_info_ind_assoc: listValueValidator('cons_info_ind_assoc'),
  dofd: BooleanStringValidator,
  date_closed: BooleanStringValidator
})

export type EvaluatorSearch = z.infer<typeof evaluatorSchema>

// filter out the UI params to get a list of filter params
export const filterParams: string[] = evaluatorSchema
  .keyof()
  .options.filter(key => !['page', 'view', 'page_size', 'sort'].includes(key))
