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
export const benchmarkPost = {
  id:'terminal-bench-2', topic:'validation', author:'Origo Labs', date:'BENCHMARK REPORT',
  title:'How Indra solved two hard tasks with $0 in model fees',
  excerpt:'On a 10-task Terminal-Bench 2.0 sample, Indra solved 50% of tasks and a basic agent solved 40%. Both recorded $0 in model fees.',
  sections:[
    ['How we scored the run', 'Origo Labs ran the same 10 tasks from the 89-task Terminal-Bench 2.0 suite in Docker using Harbor 0.28.0. Hidden verifiers awarded credit only for a full pass. The sample included three easy, four medium and three hard tasks. All ten tasks counted toward the score, including one verifier timeout.'],
    ['Two hard tasks made the difference', 'Indra solved fix-code-vulnerability and configure-git-webserver. The baseline solved none of the three hard tasks. That gave Indra a 66.7% hard-task success rate against 0% for the baseline. On the seven easy and medium tasks, the baseline led 57.1% to 42.9%. That leaves Indra ahead by one task, or 10 percentage points overall.'],
    ['What the second check caught', 'Skeptic flagged 12 issues and triggered seven repair attempts. The run summary records two tasks that passed after a repair, sqlite-db-truncate and fix-code-vulnerability. Those passes are already included in the five.'],
    ['Which models did we use?', 'Indra is open source. Both agents used the same free service, auto/coding:free, with no paid GPT subscription or premium API key required for this run. The service selected a model for each request.'],
    ['What 74.7% cached means', 'The provider counted about 1.33 million of 1.78 million prompt tokens as cached. It could reuse earlier prompt processing for those tokens. That allowed the provider to reuse work across requests.'],
  ],
  takeaway:'Indra finished 10 percentage points ahead on this sample. Two of its five successful runs passed after an automatic repair.',
  source:'Explore the interactive comparison', sourceLink:'../../#benchmark',
}
