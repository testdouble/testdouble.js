import _ from './wrap/lodash'
import log from './log'
import store from './store'
import stringifyArgs from './stringify/arguments'
import symbols from './symbols'

export default function printReport () {
  const descriptions = []
  store.forEach(entry => descriptions.push(describeDouble(entry)))

  log.warn('td.reset', descriptions.length > 0
    ? `Test double report:\n\n${descriptions.join('\n\n')}`
    : 'Test double report:\n\nNo test doubles were created since the last reset.')
}

function describeDouble (entry) {
  return `This test double${stringifyName(entry)} has ${entry.stubbings.length} stubbings and ${entry.calls.length} invocations.` +
    describeStubbings(entry.stubbings) +
    describeInvocations(entry.calls)
}

function describeStubbings (stubbings) {
  return stubbings.length > 0
    ? _.reduce(stubbings, (description, stubbing) =>
      description + `\n  - when called with \`(${stringifyArgs(stubbing.args)})\` ${satisfactionFor(stubbing)}.`
    , '\n\nStubbings:')
    : ''
}

function describeInvocations (calls) {
  return calls.length > 0
    ? _.reduce(calls, (description, call) => {
      let argDescription
      if (call.cloneArgs !== symbols.uncloneable) {
        argDescription = `\`(${stringifyArgs(call.cloneArgs)})\`.`
      } else {
        argDescription = `\`(${stringifyArgs(call.args)})\` [Cloning argument values failed; displaying current references]`
      }
      return description + `\n  - called with ${argDescription}`
    }, '\n\nInvocations:')
    : ''
}

function satisfactionFor (stubbing) {
  return stubbing.callCount === 0
    ? 'was never satisfied'
    : `was satisfied ${stubbing.callCount} ${stubbing.callCount === 1 ? 'time' : 'times'}`
}

function stringifyName (entry) {
  return entry.name ? ` \`${entry.name}\`` : ''
}
