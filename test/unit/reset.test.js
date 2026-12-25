let printReport, quibble, store, subject
module.exports = {
  beforeEach: () => {
    printReport = td.replace('../../src/report').default
    quibble = td.replace('quibble')
    store = td.replace('../../src/store').default

    subject = require('../../src/reset').default
  },
  'resetting the store and modules': () => {
    subject()

    td.verify(store.reset())
    td.verify(quibble.reset())
    assert.equal(td.explain(printReport).callCount, 0)
  },
  'printing a report before resetting': () => {
    const order = []
    td.when(printReport()).thenDo(() => order.push('report'))
    td.when(store.reset()).thenDo(() => order.push('store'))

    subject({ printReport: true })

    assert.deepEqual(order, ['report', 'store'])
    td.verify(quibble.reset())
  },
  'not printing a report when the option is false': () => {
    subject({ printReport: false })

    assert.equal(td.explain(printReport).callCount, 0)
  },
  'calling onReset on reset': () => {
    const resetHandler = td.function()

    subject.onReset(() => resetHandler())

    subject()

    td.verify(resetHandler())
  },
  'calling onReset after each reset': () => {
    const resetHandler = td.function()

    subject.onReset(() => resetHandler())

    subject()
    assert.equal(td.explain(resetHandler).callCount, 1)

    subject()
    assert.equal(td.explain(resetHandler).callCount, 2)
  },
  'calling onNextReset on reset': () => {
    const resetHandler = td.function()

    subject.onNextReset(() => resetHandler())

    subject()

    td.verify(resetHandler())
  },
  'calling onNextReset after each reset': () => {
    const resetHandler = td.function()

    subject.onNextReset(() => resetHandler())

    subject()
    assert.equal(td.explain(resetHandler).callCount, 1)

    subject()
    assert.equal(td.explain(resetHandler).callCount, 1)
  }
}
