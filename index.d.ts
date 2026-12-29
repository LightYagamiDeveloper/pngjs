/// <reference types="node" />

import { Stream } from "stream";

export interface PNGOptions {
  /** Image width in pixels. */
  width?: number;
  /** Image height in pixels. */
  height?: number;
  /** Initialize the image data buffer with zeroes. */
  fill?: boolean;
  /** Whether the parser should be strict about checksums (default: true). */
  checkCRC?: boolean;
  /** Chunk size used for deflating data chunks (default: 32 kB). */
  deflateChunkSize?: number;
  /** Compression level for deflate (default: 9). */
  deflateLevel?: number;
  /** Compression strategy for deflate (default: 3). */
  deflateStrategy?: number;
  /** Deflate stream factory (default: zlib.createDeflate). */
  deflateFactory?: typeof import("zlib").createDeflate;
  /** Output color type: 0 grayscale, 2 RGB, 4 grayscale+alpha, 6 RGBA. */
  colorType?: number;
  /** Input color type (default: 6). */
  inputColorType?: number;
  /** Output bit depth, 8 or 16. */
  bitDepth?: 8 | 16;
  /** Whether the input bitmap has 4 bytes per pixel instead of 3. */
  inputHasAlpha?: boolean;
}

export interface PNGImage {
  width: number;
  height: number;
  data: Buffer;
  gamma?: number;
}

export interface PNGParseCallback {
  (error: Error | null, png?: PNG): void;
}

export declare class PNG extends Stream {
  constructor(options?: PNGOptions);

  width: number;
  height: number;
  data: Buffer | null;
  gamma: number;
  readable: boolean;
  writable: boolean;

  /** Encode the current image data and emit the PNG chunks. */
  pack(): this;
  /** Parse a PNG buffer or string, optionally through a callback. */
  parse(data: Buffer | string, callback?: PNGParseCallback): this;
  write(data: Buffer): boolean;
  end(data?: Buffer): void;
  /** Copy a rectangle from this image into `dst`. */
  bitblt(
    dst: PNG,
    srcX: number,
    srcY: number,
    width: number,
    height: number,
    deltaX: number,
    deltaY: number,
  ): this;
  /** Apply gamma correction to this image in place. */
  adjustGamma(): void;

  static sync: {
    read(buffer: Buffer, options?: PNGOptions): PNGImage;
    write(png: PNGImage, options?: PNGOptions): Buffer;
  };
  static bitblt(
    src: PNG,
    dst: PNG,
    srcX: number,
    srcY: number,
    width: number,
    height: number,
    deltaX: number,
    deltaY: number,
  ): void;
  static adjustGamma(src: PNGImage): void;
}
