declare module 'crypto-browserify' {
  export * from 'crypto';
  export default crypto;
} 

declare module 'stream-browserify' {
  export * from 'stream';
  export default stream;
}

declare module 'buffer' {
  export * from 'buffer';
  export default buffer;
}


declare module 'jsonwebtoken' {
  export * from 'jsonwebtoken';
  export default jwt;
}

declare module 'jsonwebtoken/decode' {
  export * from 'jsonwebtoken/decode';
  export default decode;
}
