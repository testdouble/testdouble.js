import isFakeable from './is-fakeable'
import isNativePrototype from './is-native-prototype'

export default function gatherProps (thing) {
  const props = {}
  while (isFakeable(thing) && !isNativePrototype(thing)) {
    Object.getOwnPropertyNames(thing).forEach((propName) => {
      if (propName === 'constructor' || propName === '__proto__') return
      if (!Object.prototype.hasOwnProperty.call(props, propName)) {
        props[propName] = Object.getOwnPropertyDescriptor(thing, propName)
      }
    })
    thing = Object.getPrototypeOf(thing)
  }
  return props
}
