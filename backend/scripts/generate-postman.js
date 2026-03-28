const fs = require('fs');
const converter = require('openapi-to-postmanv2');

const inPath = './swagger.json';
const outPath = './postman_collection.json';

if (!fs.existsSync(inPath)) {
    console.error('swagger.json not found at', inPath);
    process.exit(1);
}

const oas = JSON.parse(fs.readFileSync(inPath, 'utf8'));

converter.convert({ type: 'json', data: oas }, {}, (err, result) => {
    if (err) {
        console.error('Conversion error', err);
        process.exit(1);
    }
    if (!result.result) {
        console.error('Conversion failed', result.reason);
        process.exit(1);
    }
    const output = result.output && result.output[0] && result.output[0].data;
    if (!output) {
        console.error('No output from converter');
        process.exit(1);
    }
    fs.writeFileSync(outPath, JSON.stringify(output, null, 2), 'utf8');
    console.log('Postman collection written to', outPath);
});