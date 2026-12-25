import _ from './wrap/lodash'
import * as quibble from 'quibble'
import printReport from './report'
import store from './store'

const onResetHandlers = []
let onNextResetHandlers = []

export default _.tap((options = {}) => {
  if (options.printReport) printReport()
  store.reset()
  quibble.reset()
  _.each(onResetHandlers, (resetHandler) =>
    resetHandler())
  _.each(onNextResetHandlers, (resetHandler) =>
    resetHandler())
  onNextResetHandlers = []
}, (reset) => {
  reset.onReset = (func) =>
    onResetHandlers.push(func)

  reset.onNextReset = (func) =>
    onNextResetHandlers.push(func)
})
