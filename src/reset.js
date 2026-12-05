import _ from './wrap/lodash'
import * as quibble from 'quibble'
import store from './store'

const onResetHandlers = []
let onNextResetHandlers = []

export default _.tap(() => {
  store.reset()
  quibble.reset()
  _.each(onResetHandlers, (resetHandler) =>
    resetHandler())
  // Undo the newest replacement first so repeated replacements restore the original.
  _.each(onNextResetHandlers.slice().reverse(), (resetHandler) =>
    resetHandler())
  onNextResetHandlers = []
}, (reset) => {
  reset.onReset = (func) =>
    onResetHandlers.push(func)

  reset.onNextReset = (func) =>
    onNextResetHandlers.push(func)
})
