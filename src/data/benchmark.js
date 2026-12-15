// Origo Labs run summary. Counts include the verifier timeout as unresolved.
const overall = { label:'All tasks', total:10, indra:5, baseline:4 }
const hard = { label:'Hard', total:3, indra:2, baseline:0 }
export const scopes = [overall, hard, {
  label:'Easy + medium',
  total:overall.total-hard.total,
  indra:overall.indra-hard.indra,
  baseline:overall.baseline-hard.baseline,
}]
export const rate = (count,total) => Number((100*count/total).toFixed(1))
export const percent = (scope,key='indra') => rate(scope[key],scope.total)+'%'
export const cacheShare = rate(1330000,1780000)+'%'
