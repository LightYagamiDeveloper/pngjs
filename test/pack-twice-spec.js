let PNG = require("../lib/png").PNG;
let test = require("tape");

test("packing the same PNG instance twice yields two valid PNGs", function (t) {
  t.timeoutAfter(10000);

  let png = new PNG({ width: 1, height: 1 });
  png.data = Buffer.from([255, 0, 0, 255]);

  let outputs = [[], []];
  let run = 0;

  png.on("data", function (chunk) {
    outputs[run].push(chunk);
  });

  png.on("end", function () {
    if (run === 0) {
      run = 1;
      png.pack();
      return;
    }

    outputs.forEach(function (chunks, index) {
      let packed = Buffer.concat(chunks);
      t.ok(packed.length > 0, "run " + index + " produced output");
      let parsed = PNG.sync.read(packed);
      t.equal(parsed.width, 1, "run " + index + " width");
      t.equal(parsed.height, 1, "run " + index + " height");
    });
    t.end();
  });

  png.pack();
});
