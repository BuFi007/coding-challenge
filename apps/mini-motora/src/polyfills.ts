import { Buffer } from 'buffer'
import crypto from 'crypto-browserify'
import stream from 'stream-browserify'

interface StreamType {
  Readable: typeof stream.Readable;
  Writable: typeof stream.Writable;
  Duplex: typeof stream.Duplex;
  Transform: typeof stream.Transform;
}

// Add polyfills to global scope
declare global {
  var Buffer: typeof Buffer
  var crypto: typeof crypto
  var stream: any
}

globalThis.Buffer = Buffer
globalThis.crypto = crypto
globalThis.stream = stream as any

export { }