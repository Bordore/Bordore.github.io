// Lee fotos adentro del navegador, aparte de la pantalla para no trabarla.
// Las fotos no salen de acá. La usa lib/servicios/lector_web.dart.
import * as ort from './ort.wasm.min.mjs';

ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = new URL('./', import.meta.url).href;

let detector, lector, permitidas;

async function bajar(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return new Uint8Array(await r.arrayBuffer());
}

const pedidos = {
  async preparar({ detectar, leer, letras }) {
    permitidas = letras;
    const [d, l] = await Promise.all([bajar(detectar), bajar(leer)]);
    detector = await ort.InferenceSession.create(d);
    lector = await ort.InferenceSession.create(l);
    return {};
  },

  // El navegador endereza la foto según cómo se sacó.
  async abrir({ datos, lado }) {
    const foto = await createImageBitmap(new Blob([datos]), { imageOrientation: 'from-image' });
    const r = Math.min(1, lado / Math.max(foto.width, foto.height));
    const ancho = Math.max(1, Math.round(foto.width * r));
    const alto = Math.max(1, Math.round(foto.height * r));
    const c = new OffscreenCanvas(ancho, alto).getContext('2d', { willReadFrequently: true });
    c.fillStyle = 'white';
    c.fillRect(0, 0, ancho, alto);
    c.imageSmoothingQuality = 'high';
    c.drawImage(foto, 0, 0, ancho, alto);
    foto.close();
    return { datos: new Uint8Array(c.getImageData(0, 0, ancho, alto).data.buffer), ancho, alto };
  },

  async detectar({ datos, ancho, alto }) {
    const r = await detector.run({
      [detector.inputNames[0]]: new ort.Tensor('float32', datos, [1, 3, alto, ancho]),
    });
    return { datos: r[detector.outputNames[0]].data.slice() };
  },

  async leer({ datos, ancho, alto }) {
    const r = await lector.run({
      [lector.inputNames[0]]: new ort.Tensor('float32', datos, [1, 3, alto, ancho]),
    });
    const { data, dims: [, pasos, clases] } = r[lector.outputNames[0]];
    const letras = new Int32Array(pasos), certeza = new Float32Array(pasos);
    for (let t = 0, k = 0; t < pasos; t++) {
      let mejor = 0, p = -1;
      for (let c = 0; c < clases; c++, k++) {
        if (data[k] > p && permitidas[c]) {
          p = data[k];
          mejor = c;
        }
      }
      letras[t] = mejor;
      certeza[t] = p;
    }
    return { letras, datos: certeza };
  },
};

onmessage = async ({ data }) => {
  try {
    const r = await pedidos[data.que](data);
    const pasan = [r.datos, r.letras].filter(Boolean).map((x) => x.buffer);
    postMessage({ n: data.n, ...r }, pasan);
  } catch (e) {
    postMessage({ n: data.n, error: String(e) });
  }
};
