export function rollbackDecision({
  healthy,
  failed,
  schemaCompatible,
  attempted,
  incident,
}) {
  return Boolean(
    !incident &&
    !attempted &&
    schemaCompatible === true &&
    healthy?.smoke === true &&
    healthy.version &&
    healthy.sha &&
    failed?.version &&
    healthy.version !== failed.version,
  )
}
