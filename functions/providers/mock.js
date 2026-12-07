/**
 * Mock PAN provider — for local development and the Firebase emulator ONLY.
 * It does NOT contact the Income Tax Department. Only the fixed test PANs below
 * are treated as real; every other PAN is reported as "not found".
 * Replace with a real vendor (Digio / Surepass / ...) before going live.
 *
 * Test PANs:
 *   ABCPT1234A -> valid, name "TEST USER",          DOB 1990-01-01
 *   ABCPR1234B -> valid, name "RAHUL KUMAR SHARMA", DOB 1985-06-15
 *   anything else -> not found (INVALID_PAN)
 */
const TEST_PANS = {
    ABCPT1234A: { nameOnPan: 'TEST USER', dob: '1990-01-01' },
    ABCPR1234B: { nameOnPan: 'RAHUL KUMAR SHARMA', dob: '1985-06-15' },
};

async function verifyPan({ pan }) {
    // Safety net: never let fake verification run on the real (deployed) project.
    if (process.env.FUNCTIONS_EMULATOR !== 'true') {
        throw new Error('Mock PAN provider is for the local emulator only. Configure a real KYC vendor (KYC_PROVIDER).');
    }
    const record = TEST_PANS[pan];
    return record ? { valid: true, ...record } : { valid: false };
}

module.exports = { verifyPan };
