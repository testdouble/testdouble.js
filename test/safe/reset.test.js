import * as theredoc from 'theredoc'

let originalWarn, warnings
module.exports = {
  beforeEach () {
    originalWarn = console.warn
    warnings = []
    console.warn = message => warnings.push(message)
  },
  afterEach () {
    console.warn = originalWarn
  },
  'prints stubbing satisfaction and invocations before resetting' () {
    const save = td.func('save')
    td.when(save(1)).thenReturn('one')
    td.when(save(2)).thenReturn('two')
    save(2)
    save(3)

    td.reset({ printReport: true })

    assert._isEqual(warnings, [theredoc`
      Warning: testdouble.js - td.reset - Test double report:

      This test double \`save\` has 2 stubbings and 2 invocations.

      Stubbings:
        - when called with \`(1)\` was never satisfied.
        - when called with \`(2)\` was satisfied 1 time.

      Invocations:
        - called with \`(2)\`.
        - called with \`(3)\`.
    `])
    assert._isEqual(td.explain(save).isTestDouble, false)
  },
  'prints invocation arguments as they were when called' () {
    const save = td.func('save')
    const options = { count: 1 }
    save(options)
    options.count = 2

    td.reset({ printReport: true })

    assert._isEqual(warnings.length, 1)
    assert._isEqual(warnings[0].includes('count: 1'), true)
    assert._isEqual(warnings[0].includes('count: 2'), false)
  },
  'reports when no test doubles were created' () {
    td.reset({ printReport: true })

    assert._isEqual(warnings, [theredoc`
      Warning: testdouble.js - td.reset - Test double report:

      No test doubles were created since the last reset.
    `])
  },
  'does not print a report during an ordinary reset' () {
    td.func('save')()

    td.reset()

    assert._isEqual(warnings, [])
  }
}
