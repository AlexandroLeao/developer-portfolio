import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const directory = process.argv[2] ?? 'lighthouse-reports'
const metrics = {
  lcpMs: 'largest-contentful-paint',
  cls: 'cumulative-layout-shift',
  tbtMs: 'total-blocking-time',
  fcpMs: 'first-contentful-paint',
  speedIndexMs: 'speed-index',
  transferBytes: 'total-byte-weight',
}

const reports = readdirSync(directory)
  .filter(name => name.endsWith('.report.json'))
  .map(name => ({ name, report: JSON.parse(readFileSync(join(directory, name), 'utf8')) }))
  .sort((a, b) => a.report.fetchTime.localeCompare(b.report.fetchTime))

if (reports.length !== 3 || new Set(reports.map(({ report }) => report.fetchTime)).size !== 3 ||
    reports.some(({ report }) => report.runtimeError || report.configSettings.formFactor !== reports[0].report.configSettings.formFactor)) {
  throw new Error('Expected three successful, distinct Lighthouse reports for one profile')
}

const samples = reports.map(({ name, report }) => {
  const { audits, configSettings } = report
  const subparts = audits['lcp-breakdown-insight']?.details?.items?.find(item => item.type === 'table')?.items ?? []
  return {
    report: name,
    timestamp: report.fetchTime,
    lighthouseVersion: report.lighthouseVersion,
    chrome: report.environment.hostUserAgent.match(/(?:Headless)?Chrome\/([\d.]+)/)?.[1],
    throttlingMethod: configSettings.throttlingMethod,
    throttling: configSettings.throttling,
    screen: configSettings.screenEmulation,
    performanceScore: report.categories.performance.score * 100,
    ...Object.fromEntries(Object.entries(metrics).map(([key, audit]) => [key, audits[audit].numericValue])),
    requests: audits['network-requests']?.details?.items?.length,
    lcpTraceSubpartsMs: Object.fromEntries(subparts.map(({ subpart, duration }) => [subpart, duration])),
  }
})

const summary = Object.fromEntries(['performanceScore', ...Object.keys(metrics)].map(key => {
  const values = samples.map(sample => sample[key]).sort((a, b) => a - b)
  if (!values.every(Number.isFinite)) throw new Error(`Missing numeric Lighthouse value: ${key}`)
  return [key, { min: values[0], median: values[1], max: values[2] }]
}))
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()

console.log(JSON.stringify({
  commit: git('rev-parse', 'HEAD'),
  tree: git('rev-parse', 'HEAD^{tree}'),
  nodeVersion: process.version,
  profile: reports[0].report.configSettings.formFactor,
  samples,
  summary,
}, null, 2))
