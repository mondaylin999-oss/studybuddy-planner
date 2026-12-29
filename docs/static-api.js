globalThis.__STATIC_APP_ID__ = "studybuddy-planner";
globalThis.__STATIC_SEED_FILES__ = {"/app/data/seed.json":"ewogICJzdHVkZW50TmFtZSI6ICJBeWUgQ2hhbiIsCiAgImRhaWx5SG91cnMiOiAzLAogICJzdGFydERhdGUiOiAiMjAyNy0wMS0yMCIsCiAgInN1YmplY3RzIjogWwogICAgewogICAgICAiaWQiOiAic3ViLXBoeSIsCiAgICAgICJuYW1lIjogIlBoeXNpY3MiLAogICAgICAiZXhhbURhdGUiOiAiMjAyNy0wMi0wMiIsCiAgICAgICJ0b3BpY3MiOiBbCiAgICAgICAgeyAiaWQiOiAicGh5LTEiLCAibmFtZSI6ICJOZXd0b24ncyBsYXdzIiwgImNvbmZpZGVuY2UiOiA0IH0sCiAgICAgICAgeyAiaWQiOiAicGh5LTIiLCAibmFtZSI6ICJPaG0ncyBsYXcgYW5kIGNpcmN1aXRzIiwgImNvbmZpZGVuY2UiOiAyIH0sCiAgICAgICAgeyAiaWQiOiAicGh5LTMiLCAibmFtZSI6ICJXYXZlcyBhbmQgc291bmQiLCAiY29uZmlkZW5jZSI6IDMgfSwKICAgICAgICB7ICJpZCI6ICJwaHktNCIsICJuYW1lIjogIkVsZWN0cm9tYWduZXRpYyBpbmR1Y3Rpb24iLCAiY29uZmlkZW5jZSI6IDEgfQogICAgICBdCiAgICB9LAogICAgewogICAgICAiaWQiOiAic3ViLWNoZW0iLAogICAgICAibmFtZSI6ICJDaGVtaXN0cnkiLAogICAgICAiZXhhbURhdGUiOiAiMjAyNy0wMi0wNCIsCiAgICAgICJ0b3BpY3MiOiBbCiAgICAgICAgeyAiaWQiOiAiY2hlbS0xIiwgIm5hbWUiOiAiQWNpZHMsIGJhc2VzIGFuZCBwSCIsICJjb25maWRlbmNlIjogMiB9LAogICAgICAgIHsgImlkIjogImNoZW0tMiIsICJuYW1lIjogIlBlcmlvZGljIHRhYmxlIHRyZW5kcyIsICJjb25maWRlbmNlIjogMyB9LAogICAgICAgIHsgImlkIjogImNoZW0tMyIsICJuYW1lIjogIkNoZW1pY2FsIGJvbmRpbmciLCAiY29uZmlkZW5jZSI6IDQgfSwKICAgICAgICB7ICJpZCI6ICJjaGVtLTQiLCAibmFtZSI6ICJPcmdhbmljIHJlYWN0aW9uIGJhc2ljcyIsICJjb25maWRlbmNlIjogMSB9CiAgICAgIF0KICAgIH0sCiAgICB7CiAgICAgICJpZCI6ICJzdWItbWF0aCIsCiAgICAgICJuYW1lIjogIk1hdGhlbWF0aWNzIiwKICAgICAgImV4YW1EYXRlIjogIjIwMjctMDItMDYiLAogICAgICAidG9waWNzIjogWwogICAgICAgIHsgImlkIjogIm1hdGgtMSIsICJuYW1lIjogIlF1YWRyYXRpYyBlcXVhdGlvbnMiLCAiY29uZmlkZW5jZSI6IDIgfSwKICAgICAgICB7ICJpZCI6ICJtYXRoLTIiLCAibmFtZSI6ICJUcmlnb25vbWV0cmljIGlkZW50aXRpZXMiLCAiY29uZmlkZW5jZSI6IDEgfSwKICAgICAgICB7ICJpZCI6ICJtYXRoLTMiLCAibmFtZSI6ICJDb29yZGluYXRlIGdlb21ldHJ5IiwgImNvbmZpZGVuY2UiOiAzIH0sCiAgICAgICAgeyAiaWQiOiAibWF0aC00IiwgIm5hbWUiOiAiUHJvYmFiaWxpdHkiLCAiY29uZmlkZW5jZSI6IDQgfQogICAgICBdCiAgICB9CiAgXSwKICAic2Vzc2lvbnMiOiBbXSwKICAic2FtcGxlU3lsbGFidXMiOiAiVW5pdCAxOiBNb3Rpb24gYW5kIGZvcmNlc1xuVW5pdCAyOiBFbGVjdHJpY2l0eSBhbmQgY2lyY3VpdHNcbi0gT2htJ3MgbGF3XG4tIFNlcmllcyBhbmQgcGFyYWxsZWwgY2lyY3VpdHNcblVuaXQgMzogV2F2ZXNcblNvdW5kLCBmcmVxdWVuY3ksIHJlc29uYW5jZSIKfQo="};
"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // shims/process.js
  var process, process_default;
  var init_process = __esm({
    "shims/process.js"() {
      init_process_inject();
      process = {
        env: {},
        argv: [],
        platform: "browser",
        exit() {
        },
        cwd() {
          return "/app";
        },
        nextTick(fn, ...a) {
          queueMicrotask(() => fn(...a));
        }
      };
      process_default = process;
    }
  });

  // shims/process-inject.js
  var init_process_inject = __esm({
    "shims/process-inject.js"() {
      init_process();
    }
  });

  // node_modules/base64-js/index.js
  var require_base64_js = __commonJS({
    "node_modules/base64-js/index.js"(exports) {
      "use strict";
      init_process_inject();
      exports.byteLength = byteLength;
      exports.toByteArray = toByteArray;
      exports.fromByteArray = fromByteArray;
      var lookup = [];
      var revLookup = [];
      var Arr = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
      var code = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      for (i = 0, len = code.length; i < len; ++i) {
        lookup[i] = code[i];
        revLookup[code.charCodeAt(i)] = i;
      }
      var i;
      var len;
      revLookup["-".charCodeAt(0)] = 62;
      revLookup["_".charCodeAt(0)] = 63;
      function getLens(b64) {
        var len2 = b64.length;
        if (len2 % 4 > 0) {
          throw new Error("Invalid string. Length must be a multiple of 4");
        }
        var validLen = b64.indexOf("=");
        if (validLen === -1) validLen = len2;
        var placeHoldersLen = validLen === len2 ? 0 : 4 - validLen % 4;
        return [validLen, placeHoldersLen];
      }
      function byteLength(b64) {
        var lens = getLens(b64);
        var validLen = lens[0];
        var placeHoldersLen = lens[1];
        return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
      }
      function _byteLength(b64, validLen, placeHoldersLen) {
        return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
      }
      function toByteArray(b64) {
        var tmp;
        var lens = getLens(b64);
        var validLen = lens[0];
        var placeHoldersLen = lens[1];
        var arr = new Arr(_byteLength(b64, validLen, placeHoldersLen));
        var curByte = 0;
        var len2 = placeHoldersLen > 0 ? validLen - 4 : validLen;
        var i2;
        for (i2 = 0; i2 < len2; i2 += 4) {
          tmp = revLookup[b64.charCodeAt(i2)] << 18 | revLookup[b64.charCodeAt(i2 + 1)] << 12 | revLookup[b64.charCodeAt(i2 + 2)] << 6 | revLookup[b64.charCodeAt(i2 + 3)];
          arr[curByte++] = tmp >> 16 & 255;
          arr[curByte++] = tmp >> 8 & 255;
          arr[curByte++] = tmp & 255;
        }
        if (placeHoldersLen === 2) {
          tmp = revLookup[b64.charCodeAt(i2)] << 2 | revLookup[b64.charCodeAt(i2 + 1)] >> 4;
          arr[curByte++] = tmp & 255;
        }
        if (placeHoldersLen === 1) {
          tmp = revLookup[b64.charCodeAt(i2)] << 10 | revLookup[b64.charCodeAt(i2 + 1)] << 4 | revLookup[b64.charCodeAt(i2 + 2)] >> 2;
          arr[curByte++] = tmp >> 8 & 255;
          arr[curByte++] = tmp & 255;
        }
        return arr;
      }
      function tripletToBase64(num) {
        return lookup[num >> 18 & 63] + lookup[num >> 12 & 63] + lookup[num >> 6 & 63] + lookup[num & 63];
      }
      function encodeChunk(uint8, start, end) {
        var tmp;
        var output = [];
        for (var i2 = start; i2 < end; i2 += 3) {
          tmp = (uint8[i2] << 16 & 16711680) + (uint8[i2 + 1] << 8 & 65280) + (uint8[i2 + 2] & 255);
          output.push(tripletToBase64(tmp));
        }
        return output.join("");
      }
      function fromByteArray(uint8) {
        var tmp;
        var len2 = uint8.length;
        var extraBytes = len2 % 3;
        var parts = [];
        var maxChunkLength = 16383;
        for (var i2 = 0, len22 = len2 - extraBytes; i2 < len22; i2 += maxChunkLength) {
          parts.push(encodeChunk(uint8, i2, i2 + maxChunkLength > len22 ? len22 : i2 + maxChunkLength));
        }
        if (extraBytes === 1) {
          tmp = uint8[len2 - 1];
          parts.push(
            lookup[tmp >> 2] + lookup[tmp << 4 & 63] + "=="
          );
        } else if (extraBytes === 2) {
          tmp = (uint8[len2 - 2] << 8) + uint8[len2 - 1];
          parts.push(
            lookup[tmp >> 10] + lookup[tmp >> 4 & 63] + lookup[tmp << 2 & 63] + "="
          );
        }
        return parts.join("");
      }
    }
  });

  // node_modules/ieee754/index.js
  var require_ieee754 = __commonJS({
    "node_modules/ieee754/index.js"(exports) {
      init_process_inject();
      exports.read = function(buffer, offset, isLE, mLen, nBytes) {
        var e, m;
        var eLen = nBytes * 8 - mLen - 1;
        var eMax = (1 << eLen) - 1;
        var eBias = eMax >> 1;
        var nBits = -7;
        var i = isLE ? nBytes - 1 : 0;
        var d = isLE ? -1 : 1;
        var s = buffer[offset + i];
        i += d;
        e = s & (1 << -nBits) - 1;
        s >>= -nBits;
        nBits += eLen;
        for (; nBits > 0; e = e * 256 + buffer[offset + i], i += d, nBits -= 8) {
        }
        m = e & (1 << -nBits) - 1;
        e >>= -nBits;
        nBits += mLen;
        for (; nBits > 0; m = m * 256 + buffer[offset + i], i += d, nBits -= 8) {
        }
        if (e === 0) {
          e = 1 - eBias;
        } else if (e === eMax) {
          return m ? NaN : (s ? -1 : 1) * Infinity;
        } else {
          m = m + Math.pow(2, mLen);
          e = e - eBias;
        }
        return (s ? -1 : 1) * m * Math.pow(2, e - mLen);
      };
      exports.write = function(buffer, value, offset, isLE, mLen, nBytes) {
        var e, m, c;
        var eLen = nBytes * 8 - mLen - 1;
        var eMax = (1 << eLen) - 1;
        var eBias = eMax >> 1;
        var rt = mLen === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
        var i = isLE ? 0 : nBytes - 1;
        var d = isLE ? 1 : -1;
        var s = value < 0 || value === 0 && 1 / value < 0 ? 1 : 0;
        value = Math.abs(value);
        if (isNaN(value) || value === Infinity) {
          m = isNaN(value) ? 1 : 0;
          e = eMax;
        } else {
          e = Math.floor(Math.log(value) / Math.LN2);
          if (value * (c = Math.pow(2, -e)) < 1) {
            e--;
            c *= 2;
          }
          if (e + eBias >= 1) {
            value += rt / c;
          } else {
            value += rt * Math.pow(2, 1 - eBias);
          }
          if (value * c >= 2) {
            e++;
            c /= 2;
          }
          if (e + eBias >= eMax) {
            m = 0;
            e = eMax;
          } else if (e + eBias >= 1) {
            m = (value * c - 1) * Math.pow(2, mLen);
            e = e + eBias;
          } else {
            m = value * Math.pow(2, eBias - 1) * Math.pow(2, mLen);
            e = 0;
          }
        }
        for (; mLen >= 8; buffer[offset + i] = m & 255, i += d, m /= 256, mLen -= 8) {
        }
        e = e << mLen | m;
        eLen += mLen;
        for (; eLen > 0; buffer[offset + i] = e & 255, i += d, e /= 256, eLen -= 8) {
        }
        buffer[offset + i - d] |= s * 128;
      };
    }
  });

  // node_modules/buffer/index.js
  var require_buffer = __commonJS({
    "node_modules/buffer/index.js"(exports) {
      "use strict";
      init_process_inject();
      var base64 = require_base64_js();
      var ieee754 = require_ieee754();
      var customInspectSymbol = typeof Symbol === "function" && typeof Symbol["for"] === "function" ? Symbol["for"]("nodejs.util.inspect.custom") : null;
      exports.Buffer = Buffer6;
      exports.SlowBuffer = SlowBuffer;
      exports.INSPECT_MAX_BYTES = 50;
      var K_MAX_LENGTH = 2147483647;
      exports.kMaxLength = K_MAX_LENGTH;
      Buffer6.TYPED_ARRAY_SUPPORT = typedArraySupport();
      if (!Buffer6.TYPED_ARRAY_SUPPORT && typeof console !== "undefined" && typeof console.error === "function") {
        console.error(
          "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."
        );
      }
      function typedArraySupport() {
        try {
          const arr = new Uint8Array(1);
          const proto = { foo: function() {
            return 42;
          } };
          Object.setPrototypeOf(proto, Uint8Array.prototype);
          Object.setPrototypeOf(arr, proto);
          return arr.foo() === 42;
        } catch (e) {
          return false;
        }
      }
      Object.defineProperty(Buffer6.prototype, "parent", {
        enumerable: true,
        get: function() {
          if (!Buffer6.isBuffer(this)) return void 0;
          return this.buffer;
        }
      });
      Object.defineProperty(Buffer6.prototype, "offset", {
        enumerable: true,
        get: function() {
          if (!Buffer6.isBuffer(this)) return void 0;
          return this.byteOffset;
        }
      });
      function createBuffer(length) {
        if (length > K_MAX_LENGTH) {
          throw new RangeError('The value "' + length + '" is invalid for option "size"');
        }
        const buf = new Uint8Array(length);
        Object.setPrototypeOf(buf, Buffer6.prototype);
        return buf;
      }
      function Buffer6(arg, encodingOrOffset, length) {
        if (typeof arg === "number") {
          if (typeof encodingOrOffset === "string") {
            throw new TypeError(
              'The "string" argument must be of type string. Received type number'
            );
          }
          return allocUnsafe(arg);
        }
        return from(arg, encodingOrOffset, length);
      }
      Buffer6.poolSize = 8192;
      function from(value, encodingOrOffset, length) {
        if (typeof value === "string") {
          return fromString(value, encodingOrOffset);
        }
        if (ArrayBuffer.isView(value)) {
          return fromArrayView(value);
        }
        if (value == null) {
          throw new TypeError(
            "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
          );
        }
        if (isInstance(value, ArrayBuffer) || value && isInstance(value.buffer, ArrayBuffer)) {
          return fromArrayBuffer(value, encodingOrOffset, length);
        }
        if (typeof SharedArrayBuffer !== "undefined" && (isInstance(value, SharedArrayBuffer) || value && isInstance(value.buffer, SharedArrayBuffer))) {
          return fromArrayBuffer(value, encodingOrOffset, length);
        }
        if (typeof value === "number") {
          throw new TypeError(
            'The "value" argument must not be of type number. Received type number'
          );
        }
        const valueOf = value.valueOf && value.valueOf();
        if (valueOf != null && valueOf !== value) {
          return Buffer6.from(valueOf, encodingOrOffset, length);
        }
        const b = fromObject(value);
        if (b) return b;
        if (typeof Symbol !== "undefined" && Symbol.toPrimitive != null && typeof value[Symbol.toPrimitive] === "function") {
          return Buffer6.from(value[Symbol.toPrimitive]("string"), encodingOrOffset, length);
        }
        throw new TypeError(
          "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
        );
      }
      Buffer6.from = function(value, encodingOrOffset, length) {
        return from(value, encodingOrOffset, length);
      };
      Object.setPrototypeOf(Buffer6.prototype, Uint8Array.prototype);
      Object.setPrototypeOf(Buffer6, Uint8Array);
      function assertSize(size) {
        if (typeof size !== "number") {
          throw new TypeError('"size" argument must be of type number');
        } else if (size < 0) {
          throw new RangeError('The value "' + size + '" is invalid for option "size"');
        }
      }
      function alloc(size, fill, encoding) {
        assertSize(size);
        if (size <= 0) {
          return createBuffer(size);
        }
        if (fill !== void 0) {
          return typeof encoding === "string" ? createBuffer(size).fill(fill, encoding) : createBuffer(size).fill(fill);
        }
        return createBuffer(size);
      }
      Buffer6.alloc = function(size, fill, encoding) {
        return alloc(size, fill, encoding);
      };
      function allocUnsafe(size) {
        assertSize(size);
        return createBuffer(size < 0 ? 0 : checked(size) | 0);
      }
      Buffer6.allocUnsafe = function(size) {
        return allocUnsafe(size);
      };
      Buffer6.allocUnsafeSlow = function(size) {
        return allocUnsafe(size);
      };
      function fromString(string, encoding) {
        if (typeof encoding !== "string" || encoding === "") {
          encoding = "utf8";
        }
        if (!Buffer6.isEncoding(encoding)) {
          throw new TypeError("Unknown encoding: " + encoding);
        }
        const length = byteLength(string, encoding) | 0;
        let buf = createBuffer(length);
        const actual = buf.write(string, encoding);
        if (actual !== length) {
          buf = buf.slice(0, actual);
        }
        return buf;
      }
      function fromArrayLike(array) {
        const length = array.length < 0 ? 0 : checked(array.length) | 0;
        const buf = createBuffer(length);
        for (let i = 0; i < length; i += 1) {
          buf[i] = array[i] & 255;
        }
        return buf;
      }
      function fromArrayView(arrayView) {
        if (isInstance(arrayView, Uint8Array)) {
          const copy = new Uint8Array(arrayView);
          return fromArrayBuffer(copy.buffer, copy.byteOffset, copy.byteLength);
        }
        return fromArrayLike(arrayView);
      }
      function fromArrayBuffer(array, byteOffset, length) {
        if (byteOffset < 0 || array.byteLength < byteOffset) {
          throw new RangeError('"offset" is outside of buffer bounds');
        }
        if (array.byteLength < byteOffset + (length || 0)) {
          throw new RangeError('"length" is outside of buffer bounds');
        }
        let buf;
        if (byteOffset === void 0 && length === void 0) {
          buf = new Uint8Array(array);
        } else if (length === void 0) {
          buf = new Uint8Array(array, byteOffset);
        } else {
          buf = new Uint8Array(array, byteOffset, length);
        }
        Object.setPrototypeOf(buf, Buffer6.prototype);
        return buf;
      }
      function fromObject(obj) {
        if (Buffer6.isBuffer(obj)) {
          const len = checked(obj.length) | 0;
          const buf = createBuffer(len);
          if (buf.length === 0) {
            return buf;
          }
          obj.copy(buf, 0, 0, len);
          return buf;
        }
        if (obj.length !== void 0) {
          if (typeof obj.length !== "number" || numberIsNaN(obj.length)) {
            return createBuffer(0);
          }
          return fromArrayLike(obj);
        }
        if (obj.type === "Buffer" && Array.isArray(obj.data)) {
          return fromArrayLike(obj.data);
        }
      }
      function checked(length) {
        if (length >= K_MAX_LENGTH) {
          throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + K_MAX_LENGTH.toString(16) + " bytes");
        }
        return length | 0;
      }
      function SlowBuffer(length) {
        if (+length != length) {
          length = 0;
        }
        return Buffer6.alloc(+length);
      }
      Buffer6.isBuffer = function isBuffer(b) {
        return b != null && b._isBuffer === true && b !== Buffer6.prototype;
      };
      Buffer6.compare = function compare(a, b) {
        if (isInstance(a, Uint8Array)) a = Buffer6.from(a, a.offset, a.byteLength);
        if (isInstance(b, Uint8Array)) b = Buffer6.from(b, b.offset, b.byteLength);
        if (!Buffer6.isBuffer(a) || !Buffer6.isBuffer(b)) {
          throw new TypeError(
            'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
          );
        }
        if (a === b) return 0;
        let x = a.length;
        let y = b.length;
        for (let i = 0, len = Math.min(x, y); i < len; ++i) {
          if (a[i] !== b[i]) {
            x = a[i];
            y = b[i];
            break;
          }
        }
        if (x < y) return -1;
        if (y < x) return 1;
        return 0;
      };
      Buffer6.isEncoding = function isEncoding(encoding) {
        switch (String(encoding).toLowerCase()) {
          case "hex":
          case "utf8":
          case "utf-8":
          case "ascii":
          case "latin1":
          case "binary":
          case "base64":
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return true;
          default:
            return false;
        }
      };
      Buffer6.concat = function concat(list, length) {
        if (!Array.isArray(list)) {
          throw new TypeError('"list" argument must be an Array of Buffers');
        }
        if (list.length === 0) {
          return Buffer6.alloc(0);
        }
        let i;
        if (length === void 0) {
          length = 0;
          for (i = 0; i < list.length; ++i) {
            length += list[i].length;
          }
        }
        const buffer = Buffer6.allocUnsafe(length);
        let pos = 0;
        for (i = 0; i < list.length; ++i) {
          let buf = list[i];
          if (isInstance(buf, Uint8Array)) {
            if (pos + buf.length > buffer.length) {
              if (!Buffer6.isBuffer(buf)) buf = Buffer6.from(buf);
              buf.copy(buffer, pos);
            } else {
              Uint8Array.prototype.set.call(
                buffer,
                buf,
                pos
              );
            }
          } else if (!Buffer6.isBuffer(buf)) {
            throw new TypeError('"list" argument must be an Array of Buffers');
          } else {
            buf.copy(buffer, pos);
          }
          pos += buf.length;
        }
        return buffer;
      };
      function byteLength(string, encoding) {
        if (Buffer6.isBuffer(string)) {
          return string.length;
        }
        if (ArrayBuffer.isView(string) || isInstance(string, ArrayBuffer)) {
          return string.byteLength;
        }
        if (typeof string !== "string") {
          throw new TypeError(
            'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof string
          );
        }
        const len = string.length;
        const mustMatch = arguments.length > 2 && arguments[2] === true;
        if (!mustMatch && len === 0) return 0;
        let loweredCase = false;
        for (; ; ) {
          switch (encoding) {
            case "ascii":
            case "latin1":
            case "binary":
              return len;
            case "utf8":
            case "utf-8":
              return utf8ToBytes(string).length;
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return len * 2;
            case "hex":
              return len >>> 1;
            case "base64":
              return base64ToBytes(string).length;
            default:
              if (loweredCase) {
                return mustMatch ? -1 : utf8ToBytes(string).length;
              }
              encoding = ("" + encoding).toLowerCase();
              loweredCase = true;
          }
        }
      }
      Buffer6.byteLength = byteLength;
      function slowToString(encoding, start, end) {
        let loweredCase = false;
        if (start === void 0 || start < 0) {
          start = 0;
        }
        if (start > this.length) {
          return "";
        }
        if (end === void 0 || end > this.length) {
          end = this.length;
        }
        if (end <= 0) {
          return "";
        }
        end >>>= 0;
        start >>>= 0;
        if (end <= start) {
          return "";
        }
        if (!encoding) encoding = "utf8";
        while (true) {
          switch (encoding) {
            case "hex":
              return hexSlice(this, start, end);
            case "utf8":
            case "utf-8":
              return utf8Slice(this, start, end);
            case "ascii":
              return asciiSlice(this, start, end);
            case "latin1":
            case "binary":
              return latin1Slice(this, start, end);
            case "base64":
              return base64Slice(this, start, end);
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return utf16leSlice(this, start, end);
            default:
              if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
              encoding = (encoding + "").toLowerCase();
              loweredCase = true;
          }
        }
      }
      Buffer6.prototype._isBuffer = true;
      function swap(b, n, m) {
        const i = b[n];
        b[n] = b[m];
        b[m] = i;
      }
      Buffer6.prototype.swap16 = function swap16() {
        const len = this.length;
        if (len % 2 !== 0) {
          throw new RangeError("Buffer size must be a multiple of 16-bits");
        }
        for (let i = 0; i < len; i += 2) {
          swap(this, i, i + 1);
        }
        return this;
      };
      Buffer6.prototype.swap32 = function swap32() {
        const len = this.length;
        if (len % 4 !== 0) {
          throw new RangeError("Buffer size must be a multiple of 32-bits");
        }
        for (let i = 0; i < len; i += 4) {
          swap(this, i, i + 3);
          swap(this, i + 1, i + 2);
        }
        return this;
      };
      Buffer6.prototype.swap64 = function swap64() {
        const len = this.length;
        if (len % 8 !== 0) {
          throw new RangeError("Buffer size must be a multiple of 64-bits");
        }
        for (let i = 0; i < len; i += 8) {
          swap(this, i, i + 7);
          swap(this, i + 1, i + 6);
          swap(this, i + 2, i + 5);
          swap(this, i + 3, i + 4);
        }
        return this;
      };
      Buffer6.prototype.toString = function toString() {
        const length = this.length;
        if (length === 0) return "";
        if (arguments.length === 0) return utf8Slice(this, 0, length);
        return slowToString.apply(this, arguments);
      };
      Buffer6.prototype.toLocaleString = Buffer6.prototype.toString;
      Buffer6.prototype.equals = function equals(b) {
        if (!Buffer6.isBuffer(b)) throw new TypeError("Argument must be a Buffer");
        if (this === b) return true;
        return Buffer6.compare(this, b) === 0;
      };
      Buffer6.prototype.inspect = function inspect() {
        let str = "";
        const max = exports.INSPECT_MAX_BYTES;
        str = this.toString("hex", 0, max).replace(/(.{2})/g, "$1 ").trim();
        if (this.length > max) str += " ... ";
        return "<Buffer " + str + ">";
      };
      if (customInspectSymbol) {
        Buffer6.prototype[customInspectSymbol] = Buffer6.prototype.inspect;
      }
      Buffer6.prototype.compare = function compare(target, start, end, thisStart, thisEnd) {
        if (isInstance(target, Uint8Array)) {
          target = Buffer6.from(target, target.offset, target.byteLength);
        }
        if (!Buffer6.isBuffer(target)) {
          throw new TypeError(
            'The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof target
          );
        }
        if (start === void 0) {
          start = 0;
        }
        if (end === void 0) {
          end = target ? target.length : 0;
        }
        if (thisStart === void 0) {
          thisStart = 0;
        }
        if (thisEnd === void 0) {
          thisEnd = this.length;
        }
        if (start < 0 || end > target.length || thisStart < 0 || thisEnd > this.length) {
          throw new RangeError("out of range index");
        }
        if (thisStart >= thisEnd && start >= end) {
          return 0;
        }
        if (thisStart >= thisEnd) {
          return -1;
        }
        if (start >= end) {
          return 1;
        }
        start >>>= 0;
        end >>>= 0;
        thisStart >>>= 0;
        thisEnd >>>= 0;
        if (this === target) return 0;
        let x = thisEnd - thisStart;
        let y = end - start;
        const len = Math.min(x, y);
        const thisCopy = this.slice(thisStart, thisEnd);
        const targetCopy = target.slice(start, end);
        for (let i = 0; i < len; ++i) {
          if (thisCopy[i] !== targetCopy[i]) {
            x = thisCopy[i];
            y = targetCopy[i];
            break;
          }
        }
        if (x < y) return -1;
        if (y < x) return 1;
        return 0;
      };
      function bidirectionalIndexOf(buffer, val, byteOffset, encoding, dir) {
        if (buffer.length === 0) return -1;
        if (typeof byteOffset === "string") {
          encoding = byteOffset;
          byteOffset = 0;
        } else if (byteOffset > 2147483647) {
          byteOffset = 2147483647;
        } else if (byteOffset < -2147483648) {
          byteOffset = -2147483648;
        }
        byteOffset = +byteOffset;
        if (numberIsNaN(byteOffset)) {
          byteOffset = dir ? 0 : buffer.length - 1;
        }
        if (byteOffset < 0) byteOffset = buffer.length + byteOffset;
        if (byteOffset >= buffer.length) {
          if (dir) return -1;
          else byteOffset = buffer.length - 1;
        } else if (byteOffset < 0) {
          if (dir) byteOffset = 0;
          else return -1;
        }
        if (typeof val === "string") {
          val = Buffer6.from(val, encoding);
        }
        if (Buffer6.isBuffer(val)) {
          if (val.length === 0) {
            return -1;
          }
          return arrayIndexOf(buffer, val, byteOffset, encoding, dir);
        } else if (typeof val === "number") {
          val = val & 255;
          if (typeof Uint8Array.prototype.indexOf === "function") {
            if (dir) {
              return Uint8Array.prototype.indexOf.call(buffer, val, byteOffset);
            } else {
              return Uint8Array.prototype.lastIndexOf.call(buffer, val, byteOffset);
            }
          }
          return arrayIndexOf(buffer, [val], byteOffset, encoding, dir);
        }
        throw new TypeError("val must be string, number or Buffer");
      }
      function arrayIndexOf(arr, val, byteOffset, encoding, dir) {
        let indexSize = 1;
        let arrLength = arr.length;
        let valLength = val.length;
        if (encoding !== void 0) {
          encoding = String(encoding).toLowerCase();
          if (encoding === "ucs2" || encoding === "ucs-2" || encoding === "utf16le" || encoding === "utf-16le") {
            if (arr.length < 2 || val.length < 2) {
              return -1;
            }
            indexSize = 2;
            arrLength /= 2;
            valLength /= 2;
            byteOffset /= 2;
          }
        }
        function read(buf, i2) {
          if (indexSize === 1) {
            return buf[i2];
          } else {
            return buf.readUInt16BE(i2 * indexSize);
          }
        }
        let i;
        if (dir) {
          let foundIndex = -1;
          for (i = byteOffset; i < arrLength; i++) {
            if (read(arr, i) === read(val, foundIndex === -1 ? 0 : i - foundIndex)) {
              if (foundIndex === -1) foundIndex = i;
              if (i - foundIndex + 1 === valLength) return foundIndex * indexSize;
            } else {
              if (foundIndex !== -1) i -= i - foundIndex;
              foundIndex = -1;
            }
          }
        } else {
          if (byteOffset + valLength > arrLength) byteOffset = arrLength - valLength;
          for (i = byteOffset; i >= 0; i--) {
            let found = true;
            for (let j = 0; j < valLength; j++) {
              if (read(arr, i + j) !== read(val, j)) {
                found = false;
                break;
              }
            }
            if (found) return i;
          }
        }
        return -1;
      }
      Buffer6.prototype.includes = function includes(val, byteOffset, encoding) {
        return this.indexOf(val, byteOffset, encoding) !== -1;
      };
      Buffer6.prototype.indexOf = function indexOf(val, byteOffset, encoding) {
        return bidirectionalIndexOf(this, val, byteOffset, encoding, true);
      };
      Buffer6.prototype.lastIndexOf = function lastIndexOf(val, byteOffset, encoding) {
        return bidirectionalIndexOf(this, val, byteOffset, encoding, false);
      };
      function hexWrite(buf, string, offset, length) {
        offset = Number(offset) || 0;
        const remaining = buf.length - offset;
        if (!length) {
          length = remaining;
        } else {
          length = Number(length);
          if (length > remaining) {
            length = remaining;
          }
        }
        const strLen = string.length;
        if (length > strLen / 2) {
          length = strLen / 2;
        }
        let i;
        for (i = 0; i < length; ++i) {
          const parsed = parseInt(string.substr(i * 2, 2), 16);
          if (numberIsNaN(parsed)) return i;
          buf[offset + i] = parsed;
        }
        return i;
      }
      function utf8Write(buf, string, offset, length) {
        return blitBuffer(utf8ToBytes(string, buf.length - offset), buf, offset, length);
      }
      function asciiWrite(buf, string, offset, length) {
        return blitBuffer(asciiToBytes(string), buf, offset, length);
      }
      function base64Write(buf, string, offset, length) {
        return blitBuffer(base64ToBytes(string), buf, offset, length);
      }
      function ucs2Write(buf, string, offset, length) {
        return blitBuffer(utf16leToBytes(string, buf.length - offset), buf, offset, length);
      }
      Buffer6.prototype.write = function write(string, offset, length, encoding) {
        if (offset === void 0) {
          encoding = "utf8";
          length = this.length;
          offset = 0;
        } else if (length === void 0 && typeof offset === "string") {
          encoding = offset;
          length = this.length;
          offset = 0;
        } else if (isFinite(offset)) {
          offset = offset >>> 0;
          if (isFinite(length)) {
            length = length >>> 0;
            if (encoding === void 0) encoding = "utf8";
          } else {
            encoding = length;
            length = void 0;
          }
        } else {
          throw new Error(
            "Buffer.write(string, encoding, offset[, length]) is no longer supported"
          );
        }
        const remaining = this.length - offset;
        if (length === void 0 || length > remaining) length = remaining;
        if (string.length > 0 && (length < 0 || offset < 0) || offset > this.length) {
          throw new RangeError("Attempt to write outside buffer bounds");
        }
        if (!encoding) encoding = "utf8";
        let loweredCase = false;
        for (; ; ) {
          switch (encoding) {
            case "hex":
              return hexWrite(this, string, offset, length);
            case "utf8":
            case "utf-8":
              return utf8Write(this, string, offset, length);
            case "ascii":
            case "latin1":
            case "binary":
              return asciiWrite(this, string, offset, length);
            case "base64":
              return base64Write(this, string, offset, length);
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return ucs2Write(this, string, offset, length);
            default:
              if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
              encoding = ("" + encoding).toLowerCase();
              loweredCase = true;
          }
        }
      };
      Buffer6.prototype.toJSON = function toJSON() {
        return {
          type: "Buffer",
          data: Array.prototype.slice.call(this._arr || this, 0)
        };
      };
      function base64Slice(buf, start, end) {
        if (start === 0 && end === buf.length) {
          return base64.fromByteArray(buf);
        } else {
          return base64.fromByteArray(buf.slice(start, end));
        }
      }
      function utf8Slice(buf, start, end) {
        end = Math.min(buf.length, end);
        const res = [];
        let i = start;
        while (i < end) {
          const firstByte = buf[i];
          let codePoint = null;
          let bytesPerSequence = firstByte > 239 ? 4 : firstByte > 223 ? 3 : firstByte > 191 ? 2 : 1;
          if (i + bytesPerSequence <= end) {
            let secondByte, thirdByte, fourthByte, tempCodePoint;
            switch (bytesPerSequence) {
              case 1:
                if (firstByte < 128) {
                  codePoint = firstByte;
                }
                break;
              case 2:
                secondByte = buf[i + 1];
                if ((secondByte & 192) === 128) {
                  tempCodePoint = (firstByte & 31) << 6 | secondByte & 63;
                  if (tempCodePoint > 127) {
                    codePoint = tempCodePoint;
                  }
                }
                break;
              case 3:
                secondByte = buf[i + 1];
                thirdByte = buf[i + 2];
                if ((secondByte & 192) === 128 && (thirdByte & 192) === 128) {
                  tempCodePoint = (firstByte & 15) << 12 | (secondByte & 63) << 6 | thirdByte & 63;
                  if (tempCodePoint > 2047 && (tempCodePoint < 55296 || tempCodePoint > 57343)) {
                    codePoint = tempCodePoint;
                  }
                }
                break;
              case 4:
                secondByte = buf[i + 1];
                thirdByte = buf[i + 2];
                fourthByte = buf[i + 3];
                if ((secondByte & 192) === 128 && (thirdByte & 192) === 128 && (fourthByte & 192) === 128) {
                  tempCodePoint = (firstByte & 15) << 18 | (secondByte & 63) << 12 | (thirdByte & 63) << 6 | fourthByte & 63;
                  if (tempCodePoint > 65535 && tempCodePoint < 1114112) {
                    codePoint = tempCodePoint;
                  }
                }
            }
          }
          if (codePoint === null) {
            codePoint = 65533;
            bytesPerSequence = 1;
          } else if (codePoint > 65535) {
            codePoint -= 65536;
            res.push(codePoint >>> 10 & 1023 | 55296);
            codePoint = 56320 | codePoint & 1023;
          }
          res.push(codePoint);
          i += bytesPerSequence;
        }
        return decodeCodePointsArray(res);
      }
      var MAX_ARGUMENTS_LENGTH = 4096;
      function decodeCodePointsArray(codePoints) {
        const len = codePoints.length;
        if (len <= MAX_ARGUMENTS_LENGTH) {
          return String.fromCharCode.apply(String, codePoints);
        }
        let res = "";
        let i = 0;
        while (i < len) {
          res += String.fromCharCode.apply(
            String,
            codePoints.slice(i, i += MAX_ARGUMENTS_LENGTH)
          );
        }
        return res;
      }
      function asciiSlice(buf, start, end) {
        let ret = "";
        end = Math.min(buf.length, end);
        for (let i = start; i < end; ++i) {
          ret += String.fromCharCode(buf[i] & 127);
        }
        return ret;
      }
      function latin1Slice(buf, start, end) {
        let ret = "";
        end = Math.min(buf.length, end);
        for (let i = start; i < end; ++i) {
          ret += String.fromCharCode(buf[i]);
        }
        return ret;
      }
      function hexSlice(buf, start, end) {
        const len = buf.length;
        if (!start || start < 0) start = 0;
        if (!end || end < 0 || end > len) end = len;
        let out = "";
        for (let i = start; i < end; ++i) {
          out += hexSliceLookupTable[buf[i]];
        }
        return out;
      }
      function utf16leSlice(buf, start, end) {
        const bytes = buf.slice(start, end);
        let res = "";
        for (let i = 0; i < bytes.length - 1; i += 2) {
          res += String.fromCharCode(bytes[i] + bytes[i + 1] * 256);
        }
        return res;
      }
      Buffer6.prototype.slice = function slice(start, end) {
        const len = this.length;
        start = ~~start;
        end = end === void 0 ? len : ~~end;
        if (start < 0) {
          start += len;
          if (start < 0) start = 0;
        } else if (start > len) {
          start = len;
        }
        if (end < 0) {
          end += len;
          if (end < 0) end = 0;
        } else if (end > len) {
          end = len;
        }
        if (end < start) end = start;
        const newBuf = this.subarray(start, end);
        Object.setPrototypeOf(newBuf, Buffer6.prototype);
        return newBuf;
      };
      function checkOffset(offset, ext, length) {
        if (offset % 1 !== 0 || offset < 0) throw new RangeError("offset is not uint");
        if (offset + ext > length) throw new RangeError("Trying to access beyond buffer length");
      }
      Buffer6.prototype.readUintLE = Buffer6.prototype.readUIntLE = function readUIntLE(offset, byteLength2, noAssert) {
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) checkOffset(offset, byteLength2, this.length);
        let val = this[offset];
        let mul = 1;
        let i = 0;
        while (++i < byteLength2 && (mul *= 256)) {
          val += this[offset + i] * mul;
        }
        return val;
      };
      Buffer6.prototype.readUintBE = Buffer6.prototype.readUIntBE = function readUIntBE(offset, byteLength2, noAssert) {
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) {
          checkOffset(offset, byteLength2, this.length);
        }
        let val = this[offset + --byteLength2];
        let mul = 1;
        while (byteLength2 > 0 && (mul *= 256)) {
          val += this[offset + --byteLength2] * mul;
        }
        return val;
      };
      Buffer6.prototype.readUint8 = Buffer6.prototype.readUInt8 = function readUInt8(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 1, this.length);
        return this[offset];
      };
      Buffer6.prototype.readUint16LE = Buffer6.prototype.readUInt16LE = function readUInt16LE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 2, this.length);
        return this[offset] | this[offset + 1] << 8;
      };
      Buffer6.prototype.readUint16BE = Buffer6.prototype.readUInt16BE = function readUInt16BE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 2, this.length);
        return this[offset] << 8 | this[offset + 1];
      };
      Buffer6.prototype.readUint32LE = Buffer6.prototype.readUInt32LE = function readUInt32LE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return (this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16) + this[offset + 3] * 16777216;
      };
      Buffer6.prototype.readUint32BE = Buffer6.prototype.readUInt32BE = function readUInt32BE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return this[offset] * 16777216 + (this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3]);
      };
      Buffer6.prototype.readBigUInt64LE = defineBigIntMethod(function readBigUInt64LE(offset) {
        offset = offset >>> 0;
        validateNumber(offset, "offset");
        const first = this[offset];
        const last = this[offset + 7];
        if (first === void 0 || last === void 0) {
          boundsError(offset, this.length - 8);
        }
        const lo = first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24;
        const hi = this[++offset] + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + last * 2 ** 24;
        return BigInt(lo) + (BigInt(hi) << BigInt(32));
      });
      Buffer6.prototype.readBigUInt64BE = defineBigIntMethod(function readBigUInt64BE(offset) {
        offset = offset >>> 0;
        validateNumber(offset, "offset");
        const first = this[offset];
        const last = this[offset + 7];
        if (first === void 0 || last === void 0) {
          boundsError(offset, this.length - 8);
        }
        const hi = first * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
        const lo = this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last;
        return (BigInt(hi) << BigInt(32)) + BigInt(lo);
      });
      Buffer6.prototype.readIntLE = function readIntLE(offset, byteLength2, noAssert) {
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) checkOffset(offset, byteLength2, this.length);
        let val = this[offset];
        let mul = 1;
        let i = 0;
        while (++i < byteLength2 && (mul *= 256)) {
          val += this[offset + i] * mul;
        }
        mul *= 128;
        if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
        return val;
      };
      Buffer6.prototype.readIntBE = function readIntBE(offset, byteLength2, noAssert) {
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) checkOffset(offset, byteLength2, this.length);
        let i = byteLength2;
        let mul = 1;
        let val = this[offset + --i];
        while (i > 0 && (mul *= 256)) {
          val += this[offset + --i] * mul;
        }
        mul *= 128;
        if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
        return val;
      };
      Buffer6.prototype.readInt8 = function readInt8(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 1, this.length);
        if (!(this[offset] & 128)) return this[offset];
        return (255 - this[offset] + 1) * -1;
      };
      Buffer6.prototype.readInt16LE = function readInt16LE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 2, this.length);
        const val = this[offset] | this[offset + 1] << 8;
        return val & 32768 ? val | 4294901760 : val;
      };
      Buffer6.prototype.readInt16BE = function readInt16BE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 2, this.length);
        const val = this[offset + 1] | this[offset] << 8;
        return val & 32768 ? val | 4294901760 : val;
      };
      Buffer6.prototype.readInt32LE = function readInt32LE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16 | this[offset + 3] << 24;
      };
      Buffer6.prototype.readInt32BE = function readInt32BE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return this[offset] << 24 | this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3];
      };
      Buffer6.prototype.readBigInt64LE = defineBigIntMethod(function readBigInt64LE(offset) {
        offset = offset >>> 0;
        validateNumber(offset, "offset");
        const first = this[offset];
        const last = this[offset + 7];
        if (first === void 0 || last === void 0) {
          boundsError(offset, this.length - 8);
        }
        const val = this[offset + 4] + this[offset + 5] * 2 ** 8 + this[offset + 6] * 2 ** 16 + (last << 24);
        return (BigInt(val) << BigInt(32)) + BigInt(first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24);
      });
      Buffer6.prototype.readBigInt64BE = defineBigIntMethod(function readBigInt64BE(offset) {
        offset = offset >>> 0;
        validateNumber(offset, "offset");
        const first = this[offset];
        const last = this[offset + 7];
        if (first === void 0 || last === void 0) {
          boundsError(offset, this.length - 8);
        }
        const val = (first << 24) + // Overflow
        this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
        return (BigInt(val) << BigInt(32)) + BigInt(this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last);
      });
      Buffer6.prototype.readFloatLE = function readFloatLE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return ieee754.read(this, offset, true, 23, 4);
      };
      Buffer6.prototype.readFloatBE = function readFloatBE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return ieee754.read(this, offset, false, 23, 4);
      };
      Buffer6.prototype.readDoubleLE = function readDoubleLE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 8, this.length);
        return ieee754.read(this, offset, true, 52, 8);
      };
      Buffer6.prototype.readDoubleBE = function readDoubleBE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 8, this.length);
        return ieee754.read(this, offset, false, 52, 8);
      };
      function checkInt(buf, value, offset, ext, max, min) {
        if (!Buffer6.isBuffer(buf)) throw new TypeError('"buffer" argument must be a Buffer instance');
        if (value > max || value < min) throw new RangeError('"value" argument is out of bounds');
        if (offset + ext > buf.length) throw new RangeError("Index out of range");
      }
      Buffer6.prototype.writeUintLE = Buffer6.prototype.writeUIntLE = function writeUIntLE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) {
          const maxBytes = Math.pow(2, 8 * byteLength2) - 1;
          checkInt(this, value, offset, byteLength2, maxBytes, 0);
        }
        let mul = 1;
        let i = 0;
        this[offset] = value & 255;
        while (++i < byteLength2 && (mul *= 256)) {
          this[offset + i] = value / mul & 255;
        }
        return offset + byteLength2;
      };
      Buffer6.prototype.writeUintBE = Buffer6.prototype.writeUIntBE = function writeUIntBE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) {
          const maxBytes = Math.pow(2, 8 * byteLength2) - 1;
          checkInt(this, value, offset, byteLength2, maxBytes, 0);
        }
        let i = byteLength2 - 1;
        let mul = 1;
        this[offset + i] = value & 255;
        while (--i >= 0 && (mul *= 256)) {
          this[offset + i] = value / mul & 255;
        }
        return offset + byteLength2;
      };
      Buffer6.prototype.writeUint8 = Buffer6.prototype.writeUInt8 = function writeUInt8(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 1, 255, 0);
        this[offset] = value & 255;
        return offset + 1;
      };
      Buffer6.prototype.writeUint16LE = Buffer6.prototype.writeUInt16LE = function writeUInt16LE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
        this[offset] = value & 255;
        this[offset + 1] = value >>> 8;
        return offset + 2;
      };
      Buffer6.prototype.writeUint16BE = Buffer6.prototype.writeUInt16BE = function writeUInt16BE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
        this[offset] = value >>> 8;
        this[offset + 1] = value & 255;
        return offset + 2;
      };
      Buffer6.prototype.writeUint32LE = Buffer6.prototype.writeUInt32LE = function writeUInt32LE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
        this[offset + 3] = value >>> 24;
        this[offset + 2] = value >>> 16;
        this[offset + 1] = value >>> 8;
        this[offset] = value & 255;
        return offset + 4;
      };
      Buffer6.prototype.writeUint32BE = Buffer6.prototype.writeUInt32BE = function writeUInt32BE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
        this[offset] = value >>> 24;
        this[offset + 1] = value >>> 16;
        this[offset + 2] = value >>> 8;
        this[offset + 3] = value & 255;
        return offset + 4;
      };
      function wrtBigUInt64LE(buf, value, offset, min, max) {
        checkIntBI(value, min, max, buf, offset, 7);
        let lo = Number(value & BigInt(4294967295));
        buf[offset++] = lo;
        lo = lo >> 8;
        buf[offset++] = lo;
        lo = lo >> 8;
        buf[offset++] = lo;
        lo = lo >> 8;
        buf[offset++] = lo;
        let hi = Number(value >> BigInt(32) & BigInt(4294967295));
        buf[offset++] = hi;
        hi = hi >> 8;
        buf[offset++] = hi;
        hi = hi >> 8;
        buf[offset++] = hi;
        hi = hi >> 8;
        buf[offset++] = hi;
        return offset;
      }
      function wrtBigUInt64BE(buf, value, offset, min, max) {
        checkIntBI(value, min, max, buf, offset, 7);
        let lo = Number(value & BigInt(4294967295));
        buf[offset + 7] = lo;
        lo = lo >> 8;
        buf[offset + 6] = lo;
        lo = lo >> 8;
        buf[offset + 5] = lo;
        lo = lo >> 8;
        buf[offset + 4] = lo;
        let hi = Number(value >> BigInt(32) & BigInt(4294967295));
        buf[offset + 3] = hi;
        hi = hi >> 8;
        buf[offset + 2] = hi;
        hi = hi >> 8;
        buf[offset + 1] = hi;
        hi = hi >> 8;
        buf[offset] = hi;
        return offset + 8;
      }
      Buffer6.prototype.writeBigUInt64LE = defineBigIntMethod(function writeBigUInt64LE(value, offset = 0) {
        return wrtBigUInt64LE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
      });
      Buffer6.prototype.writeBigUInt64BE = defineBigIntMethod(function writeBigUInt64BE(value, offset = 0) {
        return wrtBigUInt64BE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
      });
      Buffer6.prototype.writeIntLE = function writeIntLE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) {
          const limit = Math.pow(2, 8 * byteLength2 - 1);
          checkInt(this, value, offset, byteLength2, limit - 1, -limit);
        }
        let i = 0;
        let mul = 1;
        let sub = 0;
        this[offset] = value & 255;
        while (++i < byteLength2 && (mul *= 256)) {
          if (value < 0 && sub === 0 && this[offset + i - 1] !== 0) {
            sub = 1;
          }
          this[offset + i] = (value / mul >> 0) - sub & 255;
        }
        return offset + byteLength2;
      };
      Buffer6.prototype.writeIntBE = function writeIntBE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) {
          const limit = Math.pow(2, 8 * byteLength2 - 1);
          checkInt(this, value, offset, byteLength2, limit - 1, -limit);
        }
        let i = byteLength2 - 1;
        let mul = 1;
        let sub = 0;
        this[offset + i] = value & 255;
        while (--i >= 0 && (mul *= 256)) {
          if (value < 0 && sub === 0 && this[offset + i + 1] !== 0) {
            sub = 1;
          }
          this[offset + i] = (value / mul >> 0) - sub & 255;
        }
        return offset + byteLength2;
      };
      Buffer6.prototype.writeInt8 = function writeInt8(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 1, 127, -128);
        if (value < 0) value = 255 + value + 1;
        this[offset] = value & 255;
        return offset + 1;
      };
      Buffer6.prototype.writeInt16LE = function writeInt16LE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
        this[offset] = value & 255;
        this[offset + 1] = value >>> 8;
        return offset + 2;
      };
      Buffer6.prototype.writeInt16BE = function writeInt16BE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
        this[offset] = value >>> 8;
        this[offset + 1] = value & 255;
        return offset + 2;
      };
      Buffer6.prototype.writeInt32LE = function writeInt32LE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
        this[offset] = value & 255;
        this[offset + 1] = value >>> 8;
        this[offset + 2] = value >>> 16;
        this[offset + 3] = value >>> 24;
        return offset + 4;
      };
      Buffer6.prototype.writeInt32BE = function writeInt32BE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
        if (value < 0) value = 4294967295 + value + 1;
        this[offset] = value >>> 24;
        this[offset + 1] = value >>> 16;
        this[offset + 2] = value >>> 8;
        this[offset + 3] = value & 255;
        return offset + 4;
      };
      Buffer6.prototype.writeBigInt64LE = defineBigIntMethod(function writeBigInt64LE(value, offset = 0) {
        return wrtBigUInt64LE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
      });
      Buffer6.prototype.writeBigInt64BE = defineBigIntMethod(function writeBigInt64BE(value, offset = 0) {
        return wrtBigUInt64BE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
      });
      function checkIEEE754(buf, value, offset, ext, max, min) {
        if (offset + ext > buf.length) throw new RangeError("Index out of range");
        if (offset < 0) throw new RangeError("Index out of range");
      }
      function writeFloat(buf, value, offset, littleEndian, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) {
          checkIEEE754(buf, value, offset, 4, 34028234663852886e22, -34028234663852886e22);
        }
        ieee754.write(buf, value, offset, littleEndian, 23, 4);
        return offset + 4;
      }
      Buffer6.prototype.writeFloatLE = function writeFloatLE(value, offset, noAssert) {
        return writeFloat(this, value, offset, true, noAssert);
      };
      Buffer6.prototype.writeFloatBE = function writeFloatBE(value, offset, noAssert) {
        return writeFloat(this, value, offset, false, noAssert);
      };
      function writeDouble(buf, value, offset, littleEndian, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) {
          checkIEEE754(buf, value, offset, 8, 17976931348623157e292, -17976931348623157e292);
        }
        ieee754.write(buf, value, offset, littleEndian, 52, 8);
        return offset + 8;
      }
      Buffer6.prototype.writeDoubleLE = function writeDoubleLE(value, offset, noAssert) {
        return writeDouble(this, value, offset, true, noAssert);
      };
      Buffer6.prototype.writeDoubleBE = function writeDoubleBE(value, offset, noAssert) {
        return writeDouble(this, value, offset, false, noAssert);
      };
      Buffer6.prototype.copy = function copy(target, targetStart, start, end) {
        if (!Buffer6.isBuffer(target)) throw new TypeError("argument should be a Buffer");
        if (!start) start = 0;
        if (!end && end !== 0) end = this.length;
        if (targetStart >= target.length) targetStart = target.length;
        if (!targetStart) targetStart = 0;
        if (end > 0 && end < start) end = start;
        if (end === start) return 0;
        if (target.length === 0 || this.length === 0) return 0;
        if (targetStart < 0) {
          throw new RangeError("targetStart out of bounds");
        }
        if (start < 0 || start >= this.length) throw new RangeError("Index out of range");
        if (end < 0) throw new RangeError("sourceEnd out of bounds");
        if (end > this.length) end = this.length;
        if (target.length - targetStart < end - start) {
          end = target.length - targetStart + start;
        }
        const len = end - start;
        if (this === target && typeof Uint8Array.prototype.copyWithin === "function") {
          this.copyWithin(targetStart, start, end);
        } else {
          Uint8Array.prototype.set.call(
            target,
            this.subarray(start, end),
            targetStart
          );
        }
        return len;
      };
      Buffer6.prototype.fill = function fill(val, start, end, encoding) {
        if (typeof val === "string") {
          if (typeof start === "string") {
            encoding = start;
            start = 0;
            end = this.length;
          } else if (typeof end === "string") {
            encoding = end;
            end = this.length;
          }
          if (encoding !== void 0 && typeof encoding !== "string") {
            throw new TypeError("encoding must be a string");
          }
          if (typeof encoding === "string" && !Buffer6.isEncoding(encoding)) {
            throw new TypeError("Unknown encoding: " + encoding);
          }
          if (val.length === 1) {
            const code = val.charCodeAt(0);
            if (encoding === "utf8" && code < 128 || encoding === "latin1") {
              val = code;
            }
          }
        } else if (typeof val === "number") {
          val = val & 255;
        } else if (typeof val === "boolean") {
          val = Number(val);
        }
        if (start < 0 || this.length < start || this.length < end) {
          throw new RangeError("Out of range index");
        }
        if (end <= start) {
          return this;
        }
        start = start >>> 0;
        end = end === void 0 ? this.length : end >>> 0;
        if (!val) val = 0;
        let i;
        if (typeof val === "number") {
          for (i = start; i < end; ++i) {
            this[i] = val;
          }
        } else {
          const bytes = Buffer6.isBuffer(val) ? val : Buffer6.from(val, encoding);
          const len = bytes.length;
          if (len === 0) {
            throw new TypeError('The value "' + val + '" is invalid for argument "value"');
          }
          for (i = 0; i < end - start; ++i) {
            this[i + start] = bytes[i % len];
          }
        }
        return this;
      };
      var errors = {};
      function E(sym, getMessage, Base) {
        errors[sym] = class NodeError extends Base {
          constructor() {
            super();
            Object.defineProperty(this, "message", {
              value: getMessage.apply(this, arguments),
              writable: true,
              configurable: true
            });
            this.name = `${this.name} [${sym}]`;
            this.stack;
            delete this.name;
          }
          get code() {
            return sym;
          }
          set code(value) {
            Object.defineProperty(this, "code", {
              configurable: true,
              enumerable: true,
              value,
              writable: true
            });
          }
          toString() {
            return `${this.name} [${sym}]: ${this.message}`;
          }
        };
      }
      E(
        "ERR_BUFFER_OUT_OF_BOUNDS",
        function(name) {
          if (name) {
            return `${name} is outside of buffer bounds`;
          }
          return "Attempt to access memory outside buffer bounds";
        },
        RangeError
      );
      E(
        "ERR_INVALID_ARG_TYPE",
        function(name, actual) {
          return `The "${name}" argument must be of type number. Received type ${typeof actual}`;
        },
        TypeError
      );
      E(
        "ERR_OUT_OF_RANGE",
        function(str, range, input) {
          let msg = `The value of "${str}" is out of range.`;
          let received = input;
          if (Number.isInteger(input) && Math.abs(input) > 2 ** 32) {
            received = addNumericalSeparator(String(input));
          } else if (typeof input === "bigint") {
            received = String(input);
            if (input > BigInt(2) ** BigInt(32) || input < -(BigInt(2) ** BigInt(32))) {
              received = addNumericalSeparator(received);
            }
            received += "n";
          }
          msg += ` It must be ${range}. Received ${received}`;
          return msg;
        },
        RangeError
      );
      function addNumericalSeparator(val) {
        let res = "";
        let i = val.length;
        const start = val[0] === "-" ? 1 : 0;
        for (; i >= start + 4; i -= 3) {
          res = `_${val.slice(i - 3, i)}${res}`;
        }
        return `${val.slice(0, i)}${res}`;
      }
      function checkBounds(buf, offset, byteLength2) {
        validateNumber(offset, "offset");
        if (buf[offset] === void 0 || buf[offset + byteLength2] === void 0) {
          boundsError(offset, buf.length - (byteLength2 + 1));
        }
      }
      function checkIntBI(value, min, max, buf, offset, byteLength2) {
        if (value > max || value < min) {
          const n = typeof min === "bigint" ? "n" : "";
          let range;
          if (byteLength2 > 3) {
            if (min === 0 || min === BigInt(0)) {
              range = `>= 0${n} and < 2${n} ** ${(byteLength2 + 1) * 8}${n}`;
            } else {
              range = `>= -(2${n} ** ${(byteLength2 + 1) * 8 - 1}${n}) and < 2 ** ${(byteLength2 + 1) * 8 - 1}${n}`;
            }
          } else {
            range = `>= ${min}${n} and <= ${max}${n}`;
          }
          throw new errors.ERR_OUT_OF_RANGE("value", range, value);
        }
        checkBounds(buf, offset, byteLength2);
      }
      function validateNumber(value, name) {
        if (typeof value !== "number") {
          throw new errors.ERR_INVALID_ARG_TYPE(name, "number", value);
        }
      }
      function boundsError(value, length, type) {
        if (Math.floor(value) !== value) {
          validateNumber(value, type);
          throw new errors.ERR_OUT_OF_RANGE(type || "offset", "an integer", value);
        }
        if (length < 0) {
          throw new errors.ERR_BUFFER_OUT_OF_BOUNDS();
        }
        throw new errors.ERR_OUT_OF_RANGE(
          type || "offset",
          `>= ${type ? 1 : 0} and <= ${length}`,
          value
        );
      }
      var INVALID_BASE64_RE = /[^+/0-9A-Za-z-_]/g;
      function base64clean(str) {
        str = str.split("=")[0];
        str = str.trim().replace(INVALID_BASE64_RE, "");
        if (str.length < 2) return "";
        while (str.length % 4 !== 0) {
          str = str + "=";
        }
        return str;
      }
      function utf8ToBytes(string, units) {
        units = units || Infinity;
        let codePoint;
        const length = string.length;
        let leadSurrogate = null;
        const bytes = [];
        for (let i = 0; i < length; ++i) {
          codePoint = string.charCodeAt(i);
          if (codePoint > 55295 && codePoint < 57344) {
            if (!leadSurrogate) {
              if (codePoint > 56319) {
                if ((units -= 3) > -1) bytes.push(239, 191, 189);
                continue;
              } else if (i + 1 === length) {
                if ((units -= 3) > -1) bytes.push(239, 191, 189);
                continue;
              }
              leadSurrogate = codePoint;
              continue;
            }
            if (codePoint < 56320) {
              if ((units -= 3) > -1) bytes.push(239, 191, 189);
              leadSurrogate = codePoint;
              continue;
            }
            codePoint = (leadSurrogate - 55296 << 10 | codePoint - 56320) + 65536;
          } else if (leadSurrogate) {
            if ((units -= 3) > -1) bytes.push(239, 191, 189);
          }
          leadSurrogate = null;
          if (codePoint < 128) {
            if ((units -= 1) < 0) break;
            bytes.push(codePoint);
          } else if (codePoint < 2048) {
            if ((units -= 2) < 0) break;
            bytes.push(
              codePoint >> 6 | 192,
              codePoint & 63 | 128
            );
          } else if (codePoint < 65536) {
            if ((units -= 3) < 0) break;
            bytes.push(
              codePoint >> 12 | 224,
              codePoint >> 6 & 63 | 128,
              codePoint & 63 | 128
            );
          } else if (codePoint < 1114112) {
            if ((units -= 4) < 0) break;
            bytes.push(
              codePoint >> 18 | 240,
              codePoint >> 12 & 63 | 128,
              codePoint >> 6 & 63 | 128,
              codePoint & 63 | 128
            );
          } else {
            throw new Error("Invalid code point");
          }
        }
        return bytes;
      }
      function asciiToBytes(str) {
        const byteArray = [];
        for (let i = 0; i < str.length; ++i) {
          byteArray.push(str.charCodeAt(i) & 255);
        }
        return byteArray;
      }
      function utf16leToBytes(str, units) {
        let c, hi, lo;
        const byteArray = [];
        for (let i = 0; i < str.length; ++i) {
          if ((units -= 2) < 0) break;
          c = str.charCodeAt(i);
          hi = c >> 8;
          lo = c % 256;
          byteArray.push(lo);
          byteArray.push(hi);
        }
        return byteArray;
      }
      function base64ToBytes(str) {
        return base64.toByteArray(base64clean(str));
      }
      function blitBuffer(src, dst, offset, length) {
        let i;
        for (i = 0; i < length; ++i) {
          if (i + offset >= dst.length || i >= src.length) break;
          dst[i + offset] = src[i];
        }
        return i;
      }
      function isInstance(obj, type) {
        return obj instanceof type || obj != null && obj.constructor != null && obj.constructor.name != null && obj.constructor.name === type.name;
      }
      function numberIsNaN(obj) {
        return obj !== obj;
      }
      var hexSliceLookupTable = (function() {
        const alphabet = "0123456789abcdef";
        const table = new Array(256);
        for (let i = 0; i < 16; ++i) {
          const i16 = i * 16;
          for (let j = 0; j < 16; ++j) {
            table[i16 + j] = alphabet[i] + alphabet[j];
          }
        }
        return table;
      })();
      function defineBigIntMethod(fn) {
        return typeof BigInt === "undefined" ? BufferBigIntNotDefined : fn;
      }
      function BufferBigIntNotDefined() {
        throw new Error("BigInt not supported");
      }
    }
  });

  // shims/server-core.js
  var server_core_exports = {};
  __export(server_core_exports, {
    dispatch: () => dispatch,
    makeReq: () => makeReq,
    makeRes: () => makeRes,
    registry: () => registry
  });
  function makeRes() {
    const listeners = {};
    const res = {
      statusCode: 200,
      headers: {},
      chunks: [],
      finished: false,
      _resolve: null,
      _onWrite: null,
      status(code) {
        this.statusCode = code;
        return this;
      },
      setHeader(k, v) {
        this.headers[String(k).toLowerCase()] = v;
        return this;
      },
      getHeader(k) {
        return this.headers[String(k).toLowerCase()];
      },
      set(k, v) {
        return this.setHeader(k, v);
      },
      type(t) {
        const map = { html: "text/html; charset=utf-8", json: "application/json; charset=utf-8", text: "text/plain; charset=utf-8" };
        return this.setHeader("Content-Type", map[t] || t);
      },
      contentType(t) {
        return this.type(t);
      },
      flushHeaders() {
      },
      write(chunk) {
        if (chunk !== void 0 && chunk !== null) this.chunks.push(chunk);
        if (this._onWrite) this._onWrite(chunk);
        return true;
      },
      _finish(body) {
        if (this.finished) return;
        if (body !== void 0 && body !== null) this.chunks.push(body);
        this.finished = true;
        (listeners.finish || []).forEach((f) => f());
        if (this._resolve) this._resolve(this);
      },
      end(body) {
        this._finish(body);
        return this;
      },
      json(obj) {
        if (!this.getHeader("content-type")) this.setHeader("Content-Type", "application/json; charset=utf-8");
        this._finish(JSON.stringify(obj));
        return this;
      },
      send(body) {
        if (body !== void 0 && body !== null && typeof body === "object" && !(body instanceof Uint8Array) && !import_buffer.Buffer.isBuffer(body)) {
          return this.json(body);
        }
        if (typeof body === "string" && !this.getHeader("content-type")) this.setHeader("Content-Type", "text/html; charset=utf-8");
        this._finish(body === void 0 ? "" : body);
        return this;
      },
      sendFile(p) {
        this.setHeader("Content-Type", "text/html; charset=utf-8");
        this._finish("<!doctype html><title>static</title>");
        return this;
      },
      writeHead(code, headers) {
        this.statusCode = code;
        if (headers && typeof headers === "object") for (const [k, v] of Object.entries(headers)) this.setHeader(k, v);
        return this;
      },
      redirect(url2) {
        this.statusCode = 302;
        this.setHeader("Location", url2);
        this._finish("");
        return this;
      },
      on(ev, fn) {
        (listeners[ev] ||= []).push(fn);
        return this;
      },
      once(ev, fn) {
        return this.on(ev, fn);
      },
      bodyBytes() {
        const parts = this.chunks.map((c) => typeof c === "string" ? new TextEncoder().encode(c) : new Uint8Array(c.buffer ? c.buffer.slice(c.byteOffset, c.byteOffset + c.byteLength) : c));
        const len = parts.reduce((a, b) => a + b.length, 0);
        const out = new Uint8Array(len);
        let o = 0;
        for (const p of parts) {
          out.set(p, o);
          o += p.length;
        }
        return out;
      },
      bodyText() {
        return new TextDecoder().decode(this.bodyBytes());
      }
    };
    return res;
  }
  function makeReq({ method, url: url2, headers, bodyText }) {
    const listeners = {};
    const u = new URL(url2, "http://localhost");
    const query = {};
    for (const [k, v] of u.searchParams) {
      if (k in query) query[k] = [].concat(query[k], v);
      else query[k] = v;
    }
    const req = {
      method: method.toUpperCase(),
      url: url2,
      originalUrl: url2,
      path: decodeURIComponent(u.pathname),
      query,
      params: {},
      headers: { host: "localhost", ...headers },
      protocol: "http",
      body: void 0,
      rawBody: bodyText || "",
      get(name) {
        return this.headers[String(name).toLowerCase()];
      },
      header(name) {
        return this.get(name);
      },
      on(ev, fn) {
        (listeners[ev] ||= []).push(fn);
        if (ev === "end") {
          queueMicrotask(() => {
            const data = this.rawBody ? [import_buffer.Buffer.from(this.rawBody, "utf8")] : [];
            for (const d of data) (listeners.data || []).forEach((f) => f(d));
            (listeners.end || []).forEach((f) => f());
          });
        }
        return this;
      },
      once(ev, fn) {
        return this.on(ev, fn);
      },
      emit(ev) {
        (listeners[ev] || []).forEach((f) => f());
      },
      pipe() {
      }
    };
    return req;
  }
  function parseBody(req) {
    const ct = String(req.headers["content-type"] || "");
    const raw = req.rawBody;
    if (!raw) {
      req.body = req.body ?? {};
      return;
    }
    if (ct.includes("application/json") || raw.trim().startsWith("{") || raw.trim().startsWith("[")) {
      try {
        req.body = JSON.parse(raw);
      } catch {
        req.body = {};
      }
    } else if (ct.includes("application/x-www-form-urlencoded")) {
      const out = {};
      for (const [k, v] of new URLSearchParams(raw)) out[k] = v;
      req.body = out;
    } else {
      req.body = raw;
    }
  }
  function matchRoute(routePath, pathname) {
    if (routePath === "*" || routePath === "/*") return {};
    if (routePath instanceof RegExp) return routePath.test(pathname) ? {} : null;
    const rp = String(routePath).split("/").filter(Boolean);
    const pp = pathname.split("/").filter(Boolean);
    const params = {};
    for (let i = 0; i < rp.length; i++) {
      const seg = rp[i];
      if (seg === "*") return params;
      if (i >= pp.length) return null;
      if (seg.startsWith(":")) {
        let name = seg.slice(1);
        let optional = false;
        if (name.endsWith("?")) {
          name = name.slice(0, -1);
          optional = true;
        }
        params[name] = decodeURIComponent(pp[i]);
        continue;
      }
      if (seg.toLowerCase() !== pp[i].toLowerCase()) return null;
    }
    return rp.length === pp.length ? params : null;
  }
  async function runExpress(app2, req, res) {
    const layers = app2._layers;
    let i = 0;
    return new Promise((resolve2) => {
      res._resolve = resolve2;
      const next = (err) => {
        if (res.finished) return;
        if (err) {
          res.statusCode = 500;
          res._finish(JSON.stringify({ error: String(err.message || err) }));
          return;
        }
        if (i >= layers.length) {
          res.statusCode = 404;
          res._finish(JSON.stringify({ error: "Not found" }));
          return;
        }
        const layer = layers[i++];
        try {
          if (layer.kind === "mw") {
            if (layer.path && !(req.path === layer.path || req.path.startsWith(layer.path.replace(/\/$/, "") + "/"))) return next();
            const r = layer.fn(req, res, next);
            if (r && typeof r.catch === "function") r.catch(next);
            return;
          }
          if (layer.method !== req.method && !(layer.method === "GET" && req.method === "HEAD")) return next();
          const params = matchRoute(layer.path, req.path);
          if (!params) return next();
          req.params = params;
          let h = 0;
          const nextHandler = (e) => {
            if (e || res.finished) return next(e);
            if (h >= layer.handlers.length) return next();
            const fn = layer.handlers[h++];
            try {
              const rr = fn(req, res, nextHandler);
              if (rr && typeof rr.catch === "function") rr.catch(nextHandler);
            } catch (ex) {
              nextHandler(ex);
            }
          };
          nextHandler();
        } catch (ex) {
          next(ex);
        }
      };
      next();
    });
  }
  async function dispatch({ method = "GET", url: url2, headers = {}, body = "" }) {
    if (globalThis.__staticReady) await globalThis.__staticReady;
    if (!globalThis.__staticServerImported) await Promise.all(registry.ready);
    const req = makeReq({ method, url: url2, headers, bodyText: body });
    const res = makeRes();
    parseBody(req);
    if (registry.httpHandlers.length) {
      await new Promise((resolve2) => {
        res._resolve = resolve2;
        try {
          const r = registry.httpHandlers[0](req, res);
          if (r && typeof r.catch === "function") r.catch((e) => {
            res.statusCode = 500;
            res._finish(JSON.stringify({ error: String(e.message || e) }));
          });
        } catch (e) {
          res.statusCode = 500;
          res._finish(JSON.stringify({ error: String(e.message || e) }));
        }
      });
      return res;
    }
    const app2 = registry.apps[0];
    if (!app2) {
      res.statusCode = 500;
      res._finish(JSON.stringify({ error: "No static API registered" }));
      return res;
    }
    await runExpress(app2, req, res);
    return res;
  }
  var import_buffer, registry;
  var init_server_core = __esm({
    "shims/server-core.js"() {
      init_process_inject();
      import_buffer = __toESM(require_buffer());
      registry = {
        apps: [],
        httpHandlers: [],
        ready: []
      };
    }
  });

  // shims/express.js
  var require_express = __commonJS({
    "shims/express.js"(exports, module) {
      init_process_inject();
      var { registry: registry2 } = (init_server_core(), __toCommonJS(server_core_exports));
      function express2() {
        const app2 = { _layers: [] };
        app2.use = (...args) => {
          let path2 = null;
          if (typeof args[0] === "string") path2 = args.shift();
          for (const fn of args) if (typeof fn === "function") app2._layers.push({ kind: "mw", path: path2, fn });
          return app2;
        };
        for (const m of ["get", "post", "put", "patch", "delete", "options", "head", "all"]) {
          app2[m] = (path2, ...handlers) => {
            app2._layers.push({ kind: "route", method: m.toUpperCase(), path: path2, handlers: handlers.flat() });
            return app2;
          };
        }
        app2.listen = (...args) => {
          const cb = args.find((a) => typeof a === "function");
          registry2.ready.push(Promise.resolve().then(() => cb ? cb() : void 0).catch((e) => console.error("static server start failed", e)));
          return { close() {
          }, on() {
            return this;
          } };
        };
        app2.set = () => app2;
        app2.disable = () => app2;
        app2.enable = () => app2;
        app2.engine = () => app2;
        registry2.apps.push(app2);
        return app2;
      }
      express2.json = () => (req, res, next) => next();
      express2.urlencoded = () => (req, res, next) => next();
      express2.static = () => (req, res, next) => next();
      express2.Router = () => express2();
      module.exports = express2;
    }
  });

  // shims/vfs.js
  function norm(p) {
    p = String(p);
    if (p.startsWith("file://")) p = p.slice(7);
    if (!p.startsWith("/")) p = "/app/" + p;
    const parts = [];
    for (const seg of p.split("/")) {
      if (!seg || seg === ".") continue;
      if (seg === "..") parts.pop();
      else parts.push(seg);
    }
    return "/" + parts.join("/");
  }
  function b64encode(bytes) {
    let s = "";
    for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
    return btoa(s);
  }
  function b64decode(str) {
    const s = atob(str);
    const out = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }
  function toBytes(data, enc) {
    if (data instanceof Uint8Array) return new Uint8Array(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength));
    if (typeof data === "string") return new TextEncoder().encode(data);
    return new TextEncoder().encode(String(data));
  }
  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify(overlay));
    } catch (e) {
      console.warn("Could not persist demo data", e);
    }
  }
  function enoent(p) {
    const e = new Error("ENOENT: no such file or directory, open '" + p + "'");
    e.code = "ENOENT";
    return e;
  }
  var import_buffer2, KEY, files, dirs, overlay, seed, vfs, fs, vfs_default, existsSync, readFileSync, writeFileSync, appendFileSync, copyFileSync, renameSync, unlinkSync, rmSync, mkdirSync, statSync, readdirSync;
  var init_vfs = __esm({
    "shims/vfs.js"() {
      init_process_inject();
      import_buffer2 = __toESM(require_buffer());
      KEY = "ghpages-static-fs:" + (globalThis.__STATIC_APP_ID__ || "app");
      files = /* @__PURE__ */ new Map();
      dirs = /* @__PURE__ */ new Set(["/", "/app"]);
      overlay = {};
      try {
        overlay = JSON.parse(localStorage.getItem(KEY) || "{}") || {};
      } catch {
        overlay = {};
      }
      seed = globalThis.__STATIC_SEED_FILES__ || {};
      for (const [p, b64] of Object.entries(seed)) {
        const n = norm(p);
        files.set(n, b64decode(b64));
        let d = n.slice(0, n.lastIndexOf("/")) || "/";
        while (d && d !== "/") {
          dirs.add(d);
          d = d.slice(0, d.lastIndexOf("/")) || "/";
        }
      }
      for (const [p, v] of Object.entries(overlay)) {
        if (v === null) files.delete(p);
        else files.set(p, b64decode(v));
      }
      vfs = {
        norm,
        has: (p) => files.has(norm(p)),
        read(p) {
          const n = norm(p);
          if (!files.has(n)) throw enoent(n);
          return files.get(n);
        },
        write(p, data) {
          const n = norm(p);
          const bytes = toBytes(data);
          files.set(n, bytes);
          overlay[n] = b64encode(bytes);
          persist();
        },
        remove(p) {
          const n = norm(p);
          files.delete(n);
          overlay[n] = null;
          persist();
        },
        isDir(p) {
          return dirs.has(norm(p));
        },
        mkdir(p) {
          dirs.add(norm(p));
        },
        reset() {
          overlay = {};
          try {
            localStorage.removeItem(KEY);
          } catch {
          }
        }
      };
      fs = {
        existsSync(p) {
          const n = norm(p);
          return files.has(n) || dirs.has(n);
        },
        readFileSync(p, opts) {
          const bytes = vfs.read(p);
          const enc = typeof opts === "string" ? opts : opts && opts.encoding;
          if (enc) return new TextDecoder(enc === "utf8" ? "utf-8" : enc).decode(bytes);
          return import_buffer2.Buffer.from(bytes);
        },
        writeFileSync(p, data) {
          vfs.write(p, data);
        },
        appendFileSync(p, data) {
          const prev = files.has(norm(p)) ? import_buffer2.Buffer.from(vfs.read(p)).toString("utf8") : "";
          vfs.write(p, prev + String(data));
        },
        copyFileSync(a, b) {
          vfs.write(b, vfs.read(a));
        },
        renameSync(a, b) {
          vfs.write(b, vfs.read(a));
          vfs.remove(a);
        },
        unlinkSync(p) {
          if (!files.has(norm(p))) throw enoent(p);
          vfs.remove(p);
        },
        rmSync(p) {
          if (files.has(norm(p))) vfs.remove(p);
        },
        mkdirSync(p) {
          vfs.mkdir(p);
        },
        statSync(p) {
          const n = norm(p);
          if (files.has(n)) return { isDirectory: () => false, isFile: () => true, size: files.get(n).length };
          if (dirs.has(n)) return { isDirectory: () => true, isFile: () => false, size: 0 };
          throw enoent(n);
        },
        readdirSync(p) {
          const n = norm(p);
          const pre = n === "/" ? "/" : n + "/";
          const out = /* @__PURE__ */ new Set();
          for (const f of [...files.keys(), ...dirs]) if (f.startsWith(pre) && f !== n) out.add(f.slice(pre.length).split("/")[0]);
          return [...out];
        }
      };
      fs.promises = {};
      vfs_default = fs;
      ({ existsSync, readFileSync, writeFileSync, appendFileSync, copyFileSync, renameSync, unlinkSync, rmSync, mkdirSync, statSync, readdirSync } = fs);
    }
  });

  // shims/path.js
  function normalizeArray(parts, allowAboveRoot) {
    const res = [];
    for (const p of parts) {
      if (!p || p === ".") continue;
      if (p === "..") {
        if (res.length && res[res.length - 1] !== "..") res.pop();
        else if (allowAboveRoot) res.push("..");
      } else res.push(p);
    }
    return res;
  }
  function normalize(p) {
    p = String(p);
    const abs = p.startsWith("/");
    const trailing = p.length > 1 && p.endsWith("/");
    let r = normalizeArray(p.split("/"), !abs).join("/");
    if (!r && !abs) r = ".";
    if (r && trailing) r += "/";
    return (abs ? "/" : "") + r;
  }
  function join(...args) {
    const joined = args.filter((a) => a !== void 0 && a !== "").join("/");
    return joined ? normalize(joined) : ".";
  }
  function resolve(...args) {
    let resolved = "";
    let abs = false;
    for (let i = args.length - 1; i >= -1 && !abs; i--) {
      const p = i >= 0 ? String(args[i]) : "/app";
      if (!p) continue;
      resolved = p + "/" + resolved;
      abs = p.startsWith("/");
    }
    const r = normalizeArray(resolved.split("/"), !abs).join("/");
    return abs ? "/" + r : r || ".";
  }
  function dirname(p) {
    p = String(p);
    const abs = p.startsWith("/");
    const parts = p.split("/").filter(Boolean);
    parts.pop();
    if (!parts.length) return abs ? "/" : ".";
    return (abs ? "/" : "") + parts.join("/");
  }
  function basename(p, ext) {
    let b = String(p).split("/").filter(Boolean).pop() || "";
    if (ext && b.endsWith(ext) && b !== ext) b = b.slice(0, -ext.length);
    return b;
  }
  function extname(p) {
    const b = basename(p);
    const i = b.lastIndexOf(".");
    return i <= 0 ? "" : b.slice(i);
  }
  function isAbsolute(p) {
    return String(p).startsWith("/");
  }
  var sep, path, path_default;
  var init_path = __esm({
    "shims/path.js"() {
      init_process_inject();
      sep = "/";
      path = { normalize, join, resolve, dirname, basename, extname, isAbsolute, sep, posix: null };
      path.posix = path;
      path_default = path;
    }
  });

  // shims/child_process.js
  function spawn() {
    return { on() {
      return this;
    }, kill() {
    }, stdout: null, stderr: null };
  }
  var init_child_process = __esm({
    "shims/child_process.js"() {
      init_process_inject();
    }
  });

  // shims/url.js
  function fileURLToPath(u) {
    let s = typeof u === "string" ? u : u && u.href ? u.href : String(u);
    if (s.startsWith("file://")) s = s.slice(7);
    try {
      s = decodeURIComponent(s);
    } catch {
    }
    return s;
  }
  function pathToFileURL(p) {
    return new URL2("file://" + p);
  }
  var url, URL2, URLSearchParams2;
  var init_url = __esm({
    "shims/url.js"() {
      init_process_inject();
      url = { fileURLToPath, pathToFileURL, URL: globalThis.URL, URLSearchParams: globalThis.URLSearchParams };
      URL2 = globalThis.URL;
      URLSearchParams2 = globalThis.URLSearchParams;
    }
  });

  // shims/pdfkit.js
  function pdfEscape(s) {
    let out = "";
    for (const ch of String(s)) {
      const c = ch.charCodeAt(0);
      if (ch === "\\" || ch === "(" || ch === ")") out += "\\" + ch;
      else if (c === 183) out += "\\267";
      else if (c < 32) out += " ";
      else if (c < 127) out += ch;
      else if (c < 256) out += "\\" + c.toString(8).padStart(3, "0");
      else out += "?";
    }
    return out;
  }
  var import_buffer3, PDFDocument;
  var init_pdfkit = __esm({
    "shims/pdfkit.js"() {
      init_process_inject();
      import_buffer3 = __toESM(require_buffer());
      PDFDocument = class {
        constructor(opts = {}) {
          this.margin = opts.margin ?? 48;
          this.lines = [];
          this.size = 12;
          this.color = "#000";
          this.listeners = {};
        }
        on(ev, fn) {
          (this.listeners[ev] ||= []).push(fn);
          return this;
        }
        fontSize(n) {
          this.size = n;
          return this;
        }
        fillColor(c) {
          this.color = c;
          return this;
        }
        font() {
          return this;
        }
        moveDown(n = 1) {
          this.lines.push({ gap: n * this.size * 0.6, text: null });
          return this;
        }
        text(t) {
          this.lines.push({ text: String(t), size: this.size, color: this.color });
          return this;
        }
        end() {
          const pages = [];
          let cur = [];
          let y = 842 - this.margin;
          for (const line of this.lines) {
            if (line.text === null) {
              y -= line.gap;
              continue;
            }
            const lh = line.size * 1.35;
            if (y - lh < this.margin) {
              pages.push(cur);
              cur = [];
              y = 842 - this.margin;
            }
            y -= lh;
            cur.push({ ...line, y });
          }
          pages.push(cur);
          const objs = [];
          const add = (s) => {
            objs.push(s);
            return objs.length;
          };
          const catalogId = add("");
          const pagesId = add("");
          const fontId = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
          const pageIds = [];
          for (const pg of pages) {
            let content = "";
            for (const l of pg) {
              const m = /^#([0-9a-f]{6})$/i.exec(l.color || "");
              const rgb = m ? [0, 2, 4].map((i) => (parseInt(m[1].slice(i, i + 2), 16) / 255).toFixed(3)).join(" ") : "0 0 0";
              content += `BT /F1 ${l.size} Tf ${rgb} rg ${this.margin} ${l.y.toFixed(2)} Td (${pdfEscape(l.text)}) Tj ET
`;
            }
            const cid = add(`<< /Length ${content.length} >>
stream
${content}endstream`);
            const pid = add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fontId} 0 R >> >> /Contents ${cid} 0 R >>`);
            pageIds.push(pid);
          }
          objs[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
          objs[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((i) => i + " 0 R").join(" ")}] /Count ${pageIds.length} >>`;
          let pdf = "%PDF-1.4\n";
          const offsets = [];
          objs.forEach((o, i) => {
            offsets.push(pdf.length);
            pdf += `${i + 1} 0 obj
${o}
endobj
`;
          });
          const xref = pdf.length;
          pdf += `xref
0 ${objs.length + 1}
0000000000 65535 f 
` + offsets.map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("");
          pdf += `trailer
<< /Size ${objs.length + 1} /Root ${catalogId} 0 R >>
startxref
${xref}
%%EOF
`;
          const bytes = import_buffer3.Buffer.from(pdf, "latin1");
          setTimeout(() => {
            (this.listeners.data || []).forEach((f) => f(bytes));
            (this.listeners.end || []).forEach((f) => f());
          }, 0);
        }
      };
    }
  });

  // ../github-publish/studybuddy-planner/server/export.js
  function planToCsv(store) {
    const header = ["date", "subject", "topic", "kind", "minutes", "status"];
    const rows = store.sessions.map(
      (session) => [session.date, session.subjectName, session.topicName, session.kind, session.minutes, session.status].map(csvCell).join(",")
    );
    return [header.join(","), ...rows].join("\n");
  }
  function planToPdf(store) {
    return new Promise((resolve2, reject) => {
      const doc = new PDFDocument({ margin: 48, size: "A4" });
      const chunks = [];
      doc.on("data", (chunk) => chunks.push(chunk));
      doc.on("end", () => resolve2(Buffer.concat(chunks)));
      doc.on("error", reject);
      doc.fontSize(20).text("StudyBuddy Planner");
      doc.moveDown(0.3);
      doc.fontSize(11).fillColor("#333").text(`Student: ${store.studentName}`);
      doc.text(`Daily hours: ${store.dailyHours}`);
      doc.text(`Plan start: ${store.startDate}`);
      doc.moveDown();
      let currentDate = "";
      for (const session of store.sessions) {
        if (session.date !== currentDate) {
          currentDate = session.date;
          doc.moveDown(0.4);
          doc.fontSize(13).fillColor("#1e3a8a").text(currentDate);
        }
        doc.fontSize(10).fillColor("#111").text(
          `${session.status.toUpperCase()} \xB7 ${session.minutes} min \xB7 ${session.title}${session.kind === "buffer" ? " (buffer)" : ""}`
        );
      }
      doc.end();
    });
  }
  function csvCell(value) {
    const text = String(value ?? "");
    if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
    return text;
  }
  var init_export = __esm({
    "../github-publish/studybuddy-planner/server/export.js"() {
      "use strict";
      init_process_inject();
      init_pdfkit();
    }
  });

  // ../github-publish/studybuddy-planner/server/llm.js
  function liveProvider() {
    if (process_default.env.GROQ_API_KEY) return "groq";
    if (process_default.env.GEMINI_API_KEY) return "gemini";
    return null;
  }
  async function extractTopicsWithLlm(syllabus) {
    const provider = liveProvider();
    if (!provider) return null;
    const prompt = `Extract a flat list of study topics from this syllabus. Return ONLY JSON: {"topics":["topic 1","topic 2"]}.

${syllabus}`;
    const raw = provider === "groq" ? await callGroq(prompt) : await callGemini(prompt);
    const parsed = JSON.parse(stripFences(raw));
    if (!Array.isArray(parsed.topics) || !parsed.topics.length) {
      throw new Error("Live model returned no topics");
    }
    return parsed.topics.map((topic) => String(topic).trim()).filter(Boolean).slice(0, 40);
  }
  async function callGroq(prompt) {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process_default.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        temperature: 0,
        response_format: { type: "json_object" },
        messages: [{ role: "user", content: prompt }]
      })
    });
    if (!response.ok) throw new Error(`Groq request failed (${response.status})`);
    const data = await response.json();
    return data.choices?.[0]?.message?.content ?? "";
  }
  async function callGemini(prompt) {
    const url2 = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(process_default.env.GEMINI_API_KEY)}`;
    const response = await fetch(url2, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0, responseMimeType: "application/json" }
      })
    });
    if (!response.ok) throw new Error(`Gemini request failed (${response.status})`);
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  }
  function stripFences(text) {
    return String(text).trim().replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/, "");
  }
  var init_llm = __esm({
    "../github-publish/studybuddy-planner/server/llm.js"() {
      "use strict";
      init_process_inject();
    }
  });

  // ../github-publish/studybuddy-planner/server/planner.js
  function extractTopicsRuleBased(syllabus) {
    const lines = String(syllabus).split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const topics = [];
    for (const line of lines) {
      const cleaned = line.replace(/^[-*•\d.)\]]+\s*/, "").replace(/^(unit|chapter|topic|module)\s*\d*\s*[:.\-]\s*/i, "").trim();
      if (!cleaned) continue;
      if (cleaned.includes(",") && cleaned.length < 140 && !cleaned.includes(":")) {
        for (const part of cleaned.split(",")) {
          const item = part.trim();
          if (item) topics.push(item);
        }
      } else {
        topics.push(cleaned);
      }
    }
    return unique(topics).slice(0, 40);
  }
  function generatePlan(store) {
    const start = parseDate(store.startDate);
    const dailyMinutes = Math.max(30, Math.round(Number(store.dailyHours) * 60));
    const sessions = [];
    const subjects = store.subjects.filter((subject) => subject.examDate && subject.topics.length);
    for (const subject of subjects) {
      const exam = parseDate(subject.examDate);
      const studyDays = datesBetween(start, addDays(exam, -1));
      if (!studyDays.length) continue;
      const bufferDay = formatDate(addDays(exam, -1));
      const weighted = [];
      for (const topic of subject.topics) {
        const repeats = topic.confidence <= 2 ? 3 : topic.confidence === 3 ? 2 : 1;
        for (let i = 0; i < repeats; i += 1) {
          weighted.push({
            subjectId: subject.id,
            topicId: topic.id,
            subjectName: subject.name,
            topicName: topic.name,
            confidence: topic.confidence,
            kind: "study",
            title: `${subject.name}: ${topic.name}`
          });
        }
      }
      weighted.sort((a, b) => a.confidence - b.confidence || a.topicName.localeCompare(b.topicName));
      const usableDays = studyDays.filter((day) => formatDate(day) !== bufferDay);
      const days = usableDays.length ? usableDays : studyDays;
      weighted.forEach((item, index) => {
        const day = days[index % days.length];
        sessions.push({
          ...item,
          date: formatDate(day),
          minutes: SESSION_MINUTES
        });
      });
      if (studyDays.some((day) => formatDate(day) === bufferDay)) {
        sessions.push({
          subjectId: subject.id,
          topicId: null,
          subjectName: subject.name,
          topicName: "Exam buffer review",
          confidence: 1,
          kind: "buffer",
          title: `${subject.name}: buffer review before exam`,
          date: bufferDay,
          minutes: Math.min(SESSION_MINUTES, dailyMinutes)
        });
      }
    }
    const packed = packSessions(sessions, dailyMinutes, store.startDate);
    return packed.map((session, index) => ({
      id: `ses-${index + 1}`,
      ...session,
      status: "planned"
    }));
  }
  function rebalance(store) {
    const dailyMinutes = Math.max(30, Math.round(Number(store.dailyHours) * 60));
    const history = store.sessions.filter((session) => session.status === "done" || session.status === "missed");
    const pending = store.sessions.filter((session) => session.status === "planned").map((session) => ({
      ...session,
      date: session.date < store.startDate ? store.startDate : session.date
    }));
    const replacements = [];
    for (const missed of history.filter((session) => session.status === "missed")) {
      const alreadyCovered = [...pending, ...replacements, ...history].some(
        (session) => session.id !== missed.id && session.subjectId === missed.subjectId && session.topicName === missed.topicName && session.status !== "missed" && session.date >= missed.date
      );
      if (alreadyCovered) continue;
      replacements.push({
        ...missed,
        id: `ses-re-${missed.id}-${replacements.length + 1}`,
        status: "planned",
        date: formatDate(addDays(parseDate(missed.date), 1)),
        title: missed.title
      });
    }
    const occupied = /* @__PURE__ */ new Map();
    for (const session of history) {
      if (session.status === "done") {
        occupied.set(session.date, (occupied.get(session.date) ?? 0) + session.minutes);
      }
    }
    const examBySubject = new Map(store.subjects.map((subject) => [subject.id, subject.examDate]));
    const rebuilt = [...history];
    const moving = [...pending, ...replacements].sort(
      (a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title)
    );
    for (const session of moving) {
      const exam = examBySubject.get(session.subjectId);
      let date = session.date < store.startDate ? store.startDate : session.date;
      let guard = 0;
      while (guard < 60) {
        const used = occupied.get(date) ?? 0;
        const beforeExam = !exam || date < exam;
        if (beforeExam && used + session.minutes <= dailyMinutes) break;
        date = formatDate(addDays(parseDate(date), 1));
        guard += 1;
      }
      occupied.set(date, (occupied.get(date) ?? 0) + session.minutes);
      rebuilt.push({ ...session, date, status: "planned" });
    }
    rebuilt.sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title));
    return rebuilt;
  }
  function progressBySubject(store) {
    return store.subjects.map((subject) => {
      const sessions = store.sessions.filter((session) => session.subjectId === subject.id);
      const done = sessions.filter((session) => session.status === "done").length;
      const missed = sessions.filter((session) => session.status === "missed").length;
      const planned = sessions.filter((session) => session.status === "planned").length;
      const weak = subject.topics.filter((topic) => topic.confidence <= 2).map((topic) => topic.name);
      return {
        id: subject.id,
        name: subject.name,
        examDate: subject.examDate,
        total: sessions.length,
        done,
        missed,
        planned,
        percent: sessions.length ? Math.round(done / sessions.length * 100) : 0,
        weakTopics: weak
      };
    });
  }
  function packSessions(sessions, dailyMinutes, startDate) {
    const byDate = /* @__PURE__ */ new Map();
    for (const session of sessions) {
      if (!byDate.has(session.date)) byDate.set(session.date, []);
      byDate.get(session.date).push(session);
    }
    const dates = [...byDate.keys()].sort();
    const packed = [];
    const overflow = [];
    for (const date of dates) {
      let used = 0;
      const daySessions = byDate.get(date).sort((a, b) => {
        if (a.kind === "buffer") return -1;
        if (b.kind === "buffer") return 1;
        return a.confidence - b.confidence;
      });
      for (const session of daySessions) {
        if (used + session.minutes <= dailyMinutes) {
          packed.push(session);
          used += session.minutes;
        } else {
          overflow.push(session);
        }
      }
    }
    for (const session of overflow) {
      let date = session.date < startDate ? startDate : session.date;
      let placed = false;
      for (let i = 0; i < 40; i += 1) {
        const used = packed.filter((item) => item.date === date).reduce((sum, item) => sum + item.minutes, 0);
        if (used + session.minutes <= dailyMinutes) {
          packed.push({ ...session, date });
          placed = true;
          break;
        }
        date = formatDate(addDays(parseDate(date), 1));
      }
      if (!placed) packed.push(session);
    }
    packed.sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title));
    return packed;
  }
  function unique(items) {
    const seen = /* @__PURE__ */ new Set();
    const out = [];
    for (const item of items) {
      const key = item.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(item);
    }
    return out;
  }
  function parseDate(value) {
    const [year, month, day] = String(value).split("-").map(Number);
    return new Date(year, month - 1, day);
  }
  function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  function addDays(date, days) {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    return next;
  }
  function datesBetween(start, end) {
    const dates = [];
    let cursor = new Date(start);
    while (cursor <= end) {
      dates.push(new Date(cursor));
      cursor = addDays(cursor, 1);
    }
    return dates;
  }
  var SESSION_MINUTES;
  var init_planner = __esm({
    "../github-publish/studybuddy-planner/server/planner.js"() {
      "use strict";
      init_process_inject();
      SESSION_MINUTES = 50;
    }
  });

  // ../github-publish/studybuddy-planner/server/store.js
  function readSeed() {
    return JSON.parse(vfs_default.readFileSync(seedPath, "utf8"));
  }
  function materializeSeed() {
    const seed2 = readSeed();
    const store = {
      studentName: seed2.studentName,
      dailyHours: seed2.dailyHours,
      startDate: seed2.startDate,
      subjects: seed2.subjects,
      sessions: [],
      sampleSyllabus: seed2.sampleSyllabus
    };
    store.sessions = generatePlan(store);
    if (store.sessions[0]) store.sessions[0].status = "done";
    if (store.sessions[1]) store.sessions[1].status = "done";
    if (store.sessions[2]) store.sessions[2].status = "missed";
    store.sessions = rebalance(store);
    return store;
  }
  function loadStore() {
    vfs_default.mkdirSync(dataDir, { recursive: true });
    if (!vfs_default.existsSync(storePath)) {
      const store = materializeSeed();
      vfs_default.writeFileSync(storePath, JSON.stringify(store, null, 2));
    }
    return JSON.parse(vfs_default.readFileSync(storePath, "utf8"));
  }
  function saveStore(store) {
    vfs_default.mkdirSync(dataDir, { recursive: true });
    const tmp = `${storePath}.tmp`;
    vfs_default.writeFileSync(tmp, JSON.stringify(store, null, 2));
    vfs_default.renameSync(tmp, storePath);
  }
  function resetStore() {
    const store = materializeSeed();
    saveStore(store);
    return store;
  }
  var root, dataDir, storePath, seedPath;
  var init_store = __esm({
    "../github-publish/studybuddy-planner/server/store.js"() {
      "use strict";
      init_process_inject();
      init_vfs();
      init_path();
      init_url();
      init_planner();
      root = path_default.dirname(fileURLToPath("/app/server/store.js"));
      dataDir = path_default.join(root, "..", "data");
      storePath = path_default.join(dataDir, "store.json");
      seedPath = path_default.join(dataDir, "seed.json");
    }
  });

  // ../github-publish/studybuddy-planner/server/index.js
  var server_exports = {};
  function payload(store) {
    return {
      ...store,
      progress: progressBySubject(store),
      mode: liveProvider() ? "live-optional" : "offline"
    };
  }
  var import_express, root2, projectRoot, distDir, port, dev, app;
  var init_server = __esm({
    "../github-publish/studybuddy-planner/server/index.js"() {
      init_process_inject();
      import_express = __toESM(require_express());
      init_vfs();
      init_path();
      init_child_process();
      init_url();
      init_export();
      init_llm();
      init_planner();
      init_store();
      root2 = path_default.dirname(fileURLToPath("/app/server/index.js"));
      projectRoot = path_default.join(root2, "..");
      distDir = path_default.join(projectRoot, "dist");
      port = Number(process_default.env.PORT || 3003);
      dev = process_default.argv.includes("--dev");
      app = (0, import_express.default)();
      app.use(import_express.default.json({ limit: "1mb" }));
      app.get("/api/health", (_req, res) => {
        res.json({ ok: true, app: "studybuddy-planner", mode: liveProvider() ? "live-optional" : "offline" });
      });
      app.get("/api/plan", (_req, res) => {
        res.json(payload(loadStore()));
      });
      app.put("/api/plan", (req, res) => {
        const store = loadStore();
        const body = req.body ?? {};
        if (typeof body.studentName === "string") store.studentName = body.studentName.trim() || store.studentName;
        if (body.dailyHours != null) store.dailyHours = Math.max(0.5, Number(body.dailyHours) || store.dailyHours);
        if (typeof body.startDate === "string" && body.startDate) store.startDate = body.startDate;
        if (Array.isArray(body.subjects)) store.subjects = body.subjects;
        saveStore(store);
        res.json(payload(store));
      });
      app.post("/api/plan/generate", (_req, res) => {
        const store = loadStore();
        store.sessions = generatePlan(store);
        saveStore(store);
        res.json(payload(store));
      });
      app.post("/api/sessions/:id/status", (req, res) => {
        const status = req.body?.status;
        if (!["planned", "done", "missed"].includes(status)) {
          res.status(400).json({ error: "Status must be planned, done, or missed." });
          return;
        }
        const store = loadStore();
        const session = store.sessions.find((item) => item.id === req.params.id);
        if (!session) {
          res.status(404).json({ error: "Session not found." });
          return;
        }
        session.status = status;
        if (status === "missed") {
          store.sessions = rebalance(store);
        }
        saveStore(store);
        res.json(payload(store));
      });
      app.post("/api/plan/rebalance", (_req, res) => {
        const store = loadStore();
        store.sessions = rebalance(store);
        saveStore(store);
        res.json(payload(store));
      });
      app.post("/api/syllabus/extract", async (req, res) => {
        const syllabus = String(req.body?.syllabus || "").trim();
        if (!syllabus) {
          res.status(400).json({ error: "Paste syllabus text first." });
          return;
        }
        if (liveProvider()) {
          try {
            const topics = await extractTopicsWithLlm(syllabus);
            res.json({ topics, source: "live-llm" });
            return;
          } catch (error) {
            res.json({
              topics: extractTopicsRuleBased(syllabus),
              source: "rule-based",
              note: `Live model unavailable (${error.message}). Used rule-based splitting.`
            });
            return;
          }
        }
        res.json({ topics: extractTopicsRuleBased(syllabus), source: "rule-based" });
      });
      app.get("/api/export.csv", (_req, res) => {
        const csv = planToCsv(loadStore());
        res.setHeader("Content-Type", "text/csv; charset=utf-8");
        res.setHeader("Content-Disposition", "attachment; filename=studybuddy-plan.csv");
        res.send(csv);
      });
      app.get("/api/export.pdf", async (_req, res) => {
        const pdf = await planToPdf(loadStore());
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", "attachment; filename=studybuddy-plan.pdf");
        res.send(pdf);
      });
      app.post("/api/reset", (_req, res) => {
        res.json(payload(resetStore()));
      });
      if (dev) {
        const vite = spawn("npx", ["vite", "--host", "127.0.0.1", "--port", "5175"], {
          cwd: projectRoot,
          stdio: "inherit",
          shell: process_default.platform === "win32"
        });
        vite.on("exit", (code) => {
          if (code) process_default.exit(code);
        });
      } else {
        if (!vfs_default.existsSync(path_default.join(distDir, "index.html"))) {
          console.error("Frontend build missing. Run npm run build, then npm start.");
          process_default.exit(1);
        }
        app.use(import_express.default.static(distDir));
        app.get("*", (_req, res) => {
          res.sendFile(path_default.join(distDir, "index.html"));
        });
      }
      app.listen(port, "127.0.0.1", () => {
        loadStore();
        console.log(`StudyBuddy Planner on http://127.0.0.1:${port}`);
        if (dev) console.log("Open the Vite app at http://127.0.0.1:5175");
        console.log(liveProvider() ? `Live model: ${liveProvider()}` : "Rule-based syllabus split (no API key).");
      });
    }
  });

  // ../github-publish/studybuddy-planner/docs/.static-entry.js
  init_process_inject();

  // shims/runtime.js
  init_process_inject();
  var import_buffer4 = __toESM(require_buffer());
  init_server_core();

  // shims/sqlite-stub.js
  init_process_inject();
  async function initSqlite() {
  }

  // shims/runtime.js
  globalThis.Buffer = globalThis.Buffer || import_buffer4.Buffer;
  if (!globalThis.process) globalThis.process = { env: {}, argv: [], platform: "browser", exit() {
  } };
  var nativeFetch = globalThis.fetch.bind(globalThis);
  var PAGE_DIR = new URL(".", location.href).pathname;
  function toLocalPath(input) {
    let raw;
    if (typeof input === "string") raw = input;
    else if (input instanceof URL) raw = input.href;
    else if (input && typeof input.url === "string") raw = input.url;
    else return null;
    let u;
    try {
      u = new URL(raw, location.href);
    } catch {
      return null;
    }
    const local = u.hostname === "127.0.0.1" || u.hostname === "localhost";
    if (u.origin !== location.origin && !local) return null;
    let p = u.pathname;
    if (!local && p.startsWith(PAGE_DIR)) p = "/" + p.slice(PAGE_DIR.length);
    if (p.startsWith("/api/") || p === "/api" || p === "/demo" || p.startsWith("/demo/")) return p + u.search;
    return null;
  }
  async function bodyOf(input, init) {
    let b = init && init.body !== void 0 ? init.body : input && typeof input === "object" && !(input instanceof URL) && "body" in init ? init.body : void 0;
    if (b === void 0 || b === null) {
      if (input && typeof input === "object" && typeof input.clone === "function" && input.body) {
        try {
          return await input.clone().text();
        } catch {
          return "";
        }
      }
      return "";
    }
    if (typeof b === "string") return b;
    if (b instanceof URLSearchParams) return b.toString();
    if (b instanceof Blob) return await b.text();
    if (b instanceof ArrayBuffer || ArrayBuffer.isView(b)) return new TextDecoder().decode(b);
    return String(b);
  }
  function headersOf(input, init) {
    const h = {};
    const src = init && init.headers || input && input.headers || null;
    if (!src) return h;
    if (typeof src.forEach === "function" && !Array.isArray(src)) src.forEach((v, k) => {
      h[String(k).toLowerCase()] = v;
    });
    else if (Array.isArray(src)) src.forEach(([k, v]) => {
      h[String(k).toLowerCase()] = v;
    });
    else for (const [k, v] of Object.entries(src)) h[k.toLowerCase()] = v;
    return h;
  }
  async function runLocal(method, path2, headers, body) {
    const res = await dispatch({ method, url: path2, headers, body });
    return res;
  }
  globalThis.fetch = async function(input, init) {
    const path2 = toLocalPath(input);
    if (!path2) return nativeFetch(input, init);
    const method = (init && init.method || input && input.method || "GET").toUpperCase();
    const headers = headersOf(input, init);
    const body = method === "GET" || method === "HEAD" ? "" : await bodyOf(input, init);
    const res = await runLocal(method, path2, headers, body);
    const bytes = res.bodyBytes();
    const h = new Headers();
    for (const [k, v] of Object.entries(res.headers)) h.set(k, String(v));
    return new Response(res.statusCode === 204 || res.statusCode === 304 ? null : bytes, { status: res.statusCode, headers: h });
  };
  var sseClients = /* @__PURE__ */ new Set();
  var StaticEventSource = class {
    constructor(url2) {
      this.url = url2;
      this.readyState = 0;
      this.onmessage = null;
      this.onerror = null;
      this.onopen = null;
      this._listeners = {};
      this._res = null;
      const path2 = toLocalPath(url2) || String(url2);
      sseClients.add(this);
      dispatch({ method: "GET", url: path2, headers: {} }).then((res) => {
        this._res = res;
        this.readyState = 1;
        if (this.onopen) this.onopen(new Event("open"));
        const deliver = () => {
          const text = res.bodyText();
          const fresh = text.slice(this._seen || 0);
          this._seen = text.length;
          for (const block of fresh.split("\n\n")) {
            const line = block.split("\n").find((l) => l.startsWith("data:"));
            if (!line) continue;
            const ev = new MessageEvent("message", { data: line.slice(5).trim() });
            if (this.onmessage) this.onmessage(ev);
            (this._listeners.message || []).forEach((f) => f(ev));
          }
        };
        res._onWrite = deliver;
        deliver();
      }).catch(() => {
        if (this.onerror) this.onerror(new Event("error"));
      });
    }
    addEventListener(t, f) {
      (this._listeners[t] ||= []).push(f);
    }
    removeEventListener(t, f) {
      this._listeners[t] = (this._listeners[t] || []).filter((x) => x !== f);
    }
    close() {
      this.readyState = 2;
      sseClients.delete(this);
    }
  };
  StaticEventSource.CONNECTING = 0;
  StaticEventSource.OPEN = 1;
  StaticEventSource.CLOSED = 2;
  globalThis.EventSource = StaticEventSource;
  async function resourceResponse(path2) {
    return runLocal("GET", path2, {}, "");
  }
  async function fixImage(img) {
    const attr = img.getAttribute("src");
    if (!attr || img.dataset.staticDone) return;
    const path2 = toLocalPath(attr);
    if (!path2) return;
    img.dataset.staticDone = "1";
    try {
      const res = await resourceResponse(path2);
      const type = res.headers["content-type"] || "application/octet-stream";
      const blob = new Blob([res.bodyBytes()], { type });
      img.src = URL.createObjectURL(blob);
    } catch (e) {
      console.warn("static image failed", e);
    }
  }
  function anchorPath(a) {
    const attr = a.getAttribute("href");
    if (!attr) return null;
    return toLocalPath(attr);
  }
  document.addEventListener("click", async (ev) => {
    const a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!a) return;
    const attr = a.getAttribute("href");
    if (attr === "/" && location.pathname !== PAGE_DIR && a.closest("main")) {
    }
    const path2 = anchorPath(a);
    if (path2) {
      ev.preventDefault();
      const res = await resourceResponse(path2);
      const type = res.headers["content-type"] || "application/octet-stream";
      const blob = new Blob([res.bodyBytes()], { type });
      const url2 = URL.createObjectURL(blob);
      const cd = String(res.headers["content-disposition"] || "");
      const m = /filename="?([^";]+)"?/.exec(cd);
      if (m || a.hasAttribute("download")) {
        const link = document.createElement("a");
        link.href = url2;
        link.download = m ? m[1] : a.getAttribute("download") || "download";
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else if (a.target === "_blank") {
        window.open(url2, "_blank");
      } else {
        location.href = url2;
      }
      return;
    }
    if (attr && attr.startsWith("/") && !attr.startsWith("//")) {
      const target = attr.replace(/^\/docs\//, "");
      if (target !== attr || !attr.startsWith(PAGE_DIR)) {
        ev.preventDefault();
        const rel = target.replace(/^\//, "");
        const url2 = new URL(rel, new URL(".", location.href)).href;
        if (a.target === "_blank") window.open(url2, "_blank");
        else location.href = url2;
      }
    }
  }, true);
  document.addEventListener("submit", async (ev) => {
    const form = ev.target;
    const action = form.getAttribute("action");
    if (!action) return;
    const path2 = toLocalPath(action);
    if (!path2) return;
    ev.preventDefault();
    const data = new URLSearchParams(new FormData(form)).toString();
    const res = await runLocal((form.method || "GET").toUpperCase(), path2, { "content-type": "application/x-www-form-urlencoded" }, data);
    document.open();
    document.write(res.bodyText());
    document.close();
  }, true);
  var imgDesc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
  if (imgDesc && imgDesc.set) {
    Object.defineProperty(HTMLImageElement.prototype, "src", {
      configurable: true,
      enumerable: imgDesc.enumerable,
      get() {
        return imgDesc.get.call(this);
      },
      set(v) {
        const path2 = toLocalPath(String(v));
        if (!path2) {
          imgDesc.set.call(this, v);
          return;
        }
        this.setAttribute("data-static-src", String(v));
        runLocal("GET", path2, {}, "").then((res) => {
          const type = res.headers["content-type"] || "application/octet-stream";
          imgDesc.set.call(this, URL.createObjectURL(new Blob([res.bodyBytes()], { type })));
        }).catch((e) => console.warn("static image failed", e));
      }
    });
  }
  var nativeSetAttribute = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function(name, value) {
    if (this instanceof HTMLImageElement && String(name).toLowerCase() === "src") {
      const path2 = toLocalPath(String(value));
      if (path2) {
        nativeSetAttribute.call(this, "data-static-src", String(value));
        runLocal("GET", path2, {}, "").then((res) => {
          const type = res.headers["content-type"] || "application/octet-stream";
          nativeSetAttribute.call(this, "src", URL.createObjectURL(new Blob([res.bodyBytes()], { type })));
        }).catch((e) => console.warn("static image failed", e));
        return;
      }
    }
    return nativeSetAttribute.call(this, name, value);
  };
  function scan(root3) {
    if (root3.querySelectorAll) root3.querySelectorAll("img[src]").forEach(fixImage);
    if (root3.tagName === "IMG") fixImage(root3);
  }
  new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === "attributes" && m.target.tagName === "IMG") {
        if (m.target.dataset.staticDone && !toLocalPath(m.target.getAttribute("src") || "")) continue;
        if (toLocalPath(m.target.getAttribute("src") || "")) {
          delete m.target.dataset.staticDone;
          fixImage(m.target);
        }
      }
      m.addedNodes && m.addedNodes.forEach((n) => n.nodeType === 1 && scan(n));
    }
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
  document.addEventListener("click", (ev) => {
    const a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!a) return;
    const attr = a.getAttribute("href");
    if ((attr === "/" || attr === "/demo") && location.protocol === "blob:") return;
  }, true);
  var bootResolve;
  var booted = new Promise((r) => {
    bootResolve = r;
  });
  globalThis.__staticReady = booted;
  (async () => {
    try {
      await initSqlite();
      await Promise.resolve().then(() => (init_server(), server_exports));
      globalThis.__staticServerImported = true;
      bootResolve();
      await Promise.all(registry.ready);
    } catch (e) {
      console.error("Static demo backend failed to start", e);
    } finally {
      bootResolve();
    }
  })();
})();
/*! Bundled license information:

ieee754/index.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)

buffer/index.js:
  (*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <https://feross.org>
   * @license  MIT
   *)
*/
