/*
  Makes a .zip file. Node can compress, but it can't make a zip by itself, and
  it is only a few lines of code, so we don't need a library for that.
*/

const zlib = require('zlib');

// Makes a zip out of a list of { name, data } and gives it back as a Buffer.
function makeZip(files) {
  const parts = [];
  const index = [];
  let offset = 0;
  // 1. Every file: first a header, then its data.
  for (const { name, data } of files) {
    // 1.1 Compress it. Music is compressed already, then the original is smaller.
    const packed = zlib.deflateRawSync(data, { level: 9 });
    const useIt = packed.length < data.length;
    const body = useIt ? packed : data;
    // 1.2 The part of the header that is needed twice: version, UTF-8 names, method, date, check, sizes.
    const info = Buffer.alloc(26);
    info.writeUInt16LE(20, 0);
    info.writeUInt16LE(0x0800, 2);
    info.writeUInt16LE(useIt ? 8 : 0, 4);
    info.writeUInt32LE(0x00210000, 6);
    info.writeUInt32LE(zlib.crc32(data), 10);
    info.writeUInt32LE(body.length, 14);
    info.writeUInt32LE(data.length, 18);
    info.writeUInt16LE(Buffer.byteLength(name), 22);
    // 1.3 The file itself.
    parts.push(Buffer.from('PK\x03\x04', 'latin1'), info, Buffer.from(name), body);
    // 1.4 Its line in the index, with the place where it starts.
    const tail = Buffer.alloc(14);
    tail.writeUInt32LE(offset, 10);
    index.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), info, tail, Buffer.from(name));
    offset += 30 + Buffer.byteLength(name) + body.length;
  }
  // 2. The index comes last, and after that the place where the index starts.
  const list = Buffer.concat(index);
  const end = Buffer.alloc(22);
  end.write('PK\x05\x06', 0, 'latin1');
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(list.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, list, end]);
}

module.exports = { makeZip };
