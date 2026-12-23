import { PNG } from "../index";

const png = new PNG({ width: 2, height: 2 });
png.data = Buffer.alloc(16);
png.pack();

const image = PNG.sync.read(Buffer.alloc(0));
const out: Buffer = PNG.sync.write(image, { colorType: 6 });
png.bitblt(png, 0, 0, 1, 1, 1, 1);
png.adjustGamma();
void out;
