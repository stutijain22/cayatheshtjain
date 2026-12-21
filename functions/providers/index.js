/**
 * PAN verification provider adapter.
 *
 * Every provider exports:
 *   verifyPan({ pan, fullName, dob, apiKey }) -> Promise<{
 *     valid: boolean,          // PAN exists and is active
 *     nameOnPan?: string,      // full name as per Income Tax records
 *     dob?: string | null,     // 'YYYY-MM-DD' if the vendor returns it
 *   }>
 *
 * To add a real vendor (Digio / Surepass / Leegality / Cashfree / ...):
 *   1. Create providers/<vendor>.js implementing verifyPan with the vendor's PAN API.
 *      Map the vendor response to the shape above. Throw on network / auth errors.
 *   2. Register it in PROVIDERS below.
 *   3. Set KYC_PROVIDER=<vendor> in functions/.env and store the key with
 *      `firebase functions:secrets:set KYC_API_KEY` (see index.js).
 */
const mock = require('./mock');
const cashfree = require('./cashfree');

const PROVIDERS = {
    mock,
    cashfree,
    // digio: require('./digio'),
    // surepass: require('./surepass'),
};

function getProvider(name) {
    const provider = PROVIDERS[name];
    if (!provider) {
        throw new Error(`Unknown KYC provider "${name}". Registered: ${Object.keys(PROVIDERS).join(', ')}`);
    }
    return provider;
}

module.exports = { getProvider };
