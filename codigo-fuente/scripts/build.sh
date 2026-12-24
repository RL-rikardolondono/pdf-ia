cd /home/claude/ext/bentopdf
BASE_URL=./ SIMPLE_MODE=true VITE_BRAND_NAME="PDF-IA" VITE_BRAND_LOGO="images/pdf-ia-logo.svg" VITE_DEFAULT_LANGUAGE=es \
VITE_WASM_PYMUPDF_URL=/wasm/pymupdf/ VITE_WASM_GS_URL=/wasm/gs/ VITE_WASM_CPDF_URL=/wasm/cpdf/ \
VITE_TESSERACT_WORKER_URL=/ocr/worker.min.js VITE_TESSERACT_CORE_URL=/ocr/core/ VITE_TESSERACT_LANG_URL=/ocr/lang-data/ \
VITE_TESSERACT_AVAILABLE_LANGUAGES=spa,eng VITE_OCR_FONT_BASE_URL=/ocr/fonts/ \
NODE_OPTIONS='--max-old-space-size=6144' npx vite build > /tmp/build.log 2>&1; echo BUILD $?
grep -iE "error TS|\[ERROR\]" /tmp/build.log | head -5
rm -f dist/remove-restrictions.html; python3 /tmp/fixhtml.py
mkdir -p dist/wasm dist/ocr/core dist/ocr/lang-data dist/ocr/fonts
cp -r /tmp/wasmpk/bentopdf-pymupdf-wasm-0.11.16/package dist/wasm/pymupdf
cp -r /tmp/wasmpk/bentopdf-gs-wasm-0.1.1/package/assets dist/wasm/gs
cp -r /tmp/wasmpk/coherentpdf-2.5.5/package/dist dist/wasm/cpdf
rm -rf dist/wasm/pymupdf/build_scripts
cp node_modules/tesseract.js/dist/worker.min.js dist/ocr/
cp node_modules/tesseract.js-core/tesseract-core*.js node_modules/tesseract.js-core/tesseract-core*.wasm dist/ocr/core/
cp /tmp/wasmpk/td-spa/package/4.0.0_best_int/spa.traineddata.gz /tmp/wasmpk/td-eng/package/4.0.0_best_int/eng.traineddata.gz dist/ocr/lang-data/
cp /tmp/wasmpk/ocrfonts/NotoSans-Regular.ttf dist/ocr/fonts/
cd /home/claude/ext/bentopdf/dist && rm -rf blog about.html contact.html faq.html kura.html licensing.html privacy.html terms.html pdf-converter.html pdf-editor.html pdf-merge-split.html pdf-security.html hyper-compress.html advertise.html CHANGELOG.md funding.json
python3 /tmp/locfix.py dist /home/claude/ext/bentopdf/dist
