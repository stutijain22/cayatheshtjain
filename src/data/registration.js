// SEBI Research Analyst registration details: the ONLY place to change them on the website.
// Every page, the footer, the quiz report, Google's search data and llms.txt read from here.
//
// One copy lives outside the website and must be changed by hand too:
//   tools/quiz-mailer/Code.gs (SEBI_REG_NO at the top), then redeploy it in Apps Script.

// PLACEHOLDERS: the registration has not been granted yet (Dec 2026). Replace both values with the real
// number and date from SEBI's certificate BEFORE the site goes live. The build prints a reminder until then.
export const SEBI_REG_NO = 'INH000022844';
export const SEBI_REG_DATE = 'August 21, 2025';

// Set to true once the two values above are the real ones (stops the build reminder).
export const SEBI_REG_CONFIRMED = false;
