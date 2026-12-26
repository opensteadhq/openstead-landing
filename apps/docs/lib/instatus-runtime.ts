import { metrics } from '@opentelemetry/api'

let observed = false

export function observeRuntime(serviceName: string) {
  if (observed) return
  observed = true
  const meter = metrics.getMeter(serviceName)
  meter.createObservableGauge('process.memory.usage', { unit: 'By' }).addCallback((result) => {
    result.observe(process.memoryUsage.rss())
  })
}
