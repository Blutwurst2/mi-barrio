#!/usr/bin/env python3
# Packt die Piper-Stimme „es_ES-sharvard-medium" für das Claude-Artefakt:
#   Graph ohne große Gewichte + Gewichte als fp16 (halbe Größe, klingt gleich: ~40 dB Abstand),
#   verteilt auf zwei .wasm-Behälter (Custom Section „mibarrio.voz"), weil das Artefakt nur bekannte Dateitypen ausliefert.
# Aufruf: python3 tools/voice-pack.py [pfad/zu/es_ES-sharvard-medium.onnx]
#   ohne Pfad wird das Modell von Hugging Face (rhasspy/piper-voices) geladen.
# Braucht: pip install onnx numpy
import os, re, sys, json, hashlib, urllib.request
import numpy as np, onnx
from onnx import numpy_helper

URL = 'https://huggingface.co/rhasspy/piper-voices/resolve/v1.0.0/es/es_ES/sharvard/medium/es_ES-sharvard-medium.onnx'
OUT = 'dist/artifact/voz'
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join('.cache', 'es_ES-sharvard-medium.onnx')
if not os.path.exists(src):
    os.makedirs(os.path.dirname(src), exist_ok=True)
    print('lade', URL); urllib.request.urlretrieve(URL, src)
m = onnx.load(src)
del m.metadata_props[:]
flat, off = [], 0
for t in m.graph.initializer:
    if t.data_type == onnx.TensorProto.FLOAT and np.prod(t.dims) >= 256:
        a = numpy_helper.to_array(t).astype(np.float32).ravel()
        t.ClearField('raw_data'); t.ClearField('float_data')
        t.data_location = onnx.TensorProto.EXTERNAL
        del t.external_data[:]
        for k, v in (('location', 'w'), ('offset', str(off * 4)), ('length', str(a.size * 4))):
            e = t.external_data.add(); e.key = k; e.value = v
        flat.append(a); off += a.size
g = m.SerializeToString()
blob = g + np.concatenate(flat).astype(np.float16).tobytes()

def leb(n):
    o = bytearray()
    while True:
        b = n & 0x7f; n >>= 7
        if n: o.append(b | 0x80)
        else: o.append(b); return bytes(o)

os.makedirs(OUT, exist_ok=True)
step = -(-len(blob) // 2); parts = []
for i in range(2):
    chunk = blob[i * step:(i + 1) * step]; nm = b'mibarrio.voz'
    body = leb(len(nm)) + nm + chunk
    data = b'\0asm\x01\0\0\0' + b'\0' + leb(len(body)) + body
    fn = f'sharvard-{i + 1}.wasm'
    open(os.path.join(OUT, fn), 'wb').write(data)
    parts.append(['voz/' + fn, len(data)])
man = {'graph': len(g), 'weights': int(off), 'bytes': len(blob), 'parts': parts}
print('Stimme gepackt:', json.dumps(man), 'sha256', hashlib.sha256(blob).hexdigest()[:16])
js = open('src/js/voz.js', encoding='utf8').read()
want = "pack: { graph: %d, weights: %d, bytes: %d, parts: [['%s', %d], ['%s', %d]]" % (man['graph'], man['weights'], man['bytes'], parts[0][0], parts[0][1], parts[1][0], parts[1][1])
if want not in js: print('ACHTUNG: VOZ.pack in src/js/voz.js anpassen:\n  ' + want)
