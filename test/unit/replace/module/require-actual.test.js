import * as nodeAssert from 'node:assert/strict'
import * as theredoc from 'theredoc'

import subject from '../../../../src/replace/module/require-actual'

module.exports = {
  'require a relative path' () {
    const thisTestLol = subject('./require-actual.test')

    assert._isEqual(
      thisTestLol['require a relative path'],
      module.exports['require a relative path']
    )
  },
  'require an npm module' () {
    const isNumber = subject('is-number')

    assert._isEqual(isNumber(5), true)
  },
  'preserve a missing transitive dependency when the target resolves' () {
    nodeAssert.throws(() => subject('./require-actual-broken.fixture'), {
      code: 'MODULE_NOT_FOUND',
      message: /Cannot find module '\.\/fixture-dependency-that-does-not-exist'/
    })
  },
  'print a huge error when both fail' () {
    assert.throwsMessage(() => { subject('./lol/not/real') }, theredoc`
      Error: testdouble.js - td.replace - failed to load the module being replaced.

      Why am I seeing this?
      ------------------------
      You called \`td.replace('./lol/not/real')\`, but we failed to locate that
      module. How td.replace() works is that it first loads the actual module
      being faked in order to properly imitate it (i.e. to see whether it exports
      a default function, or an object of other named functions, and so on).

      How do I fix it?
      ----------------
      You probably specified a path that could not be resolved relative
      to your test file (or whatever listing from which you called \`td.replace()\`).
      Be sure you didn't specify the path relative to the subject under test!

      First, we tried to absolutify that path and require it, with:
        \`require('@@@real')\`

      But resolving that absolute path threw this error:
        "Cannot find module '@@@real'"

      Next, we tried to resolve it as you specified it (in case it's the name of
      a Node.js built-in or an npm package), with:
        \`require('./lol/not/real')\`

      But that threw this error:
        "Cannot read properties of undefined (reading 'join')"

      Make sure the path specified exists (either relative to the call-site or
      as an installed module). If any of the paths above seem to be internal to
      testdouble.js or a dependency, that's probably a bug and you should open an
      issue. (see: https://github.com/testdouble/testdouble.js#module-replacement-with-nodejs )
    `)
  }
}
