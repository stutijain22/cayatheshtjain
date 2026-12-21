// SEBI Research Analyst registration details: the ONLY place to change them on the website.
// Every page, the footer, the quiz report, Google's search data and llms.txt read from here.
//
// One copy lives outside the website and must be changed by hand too:
//   tools/quiz-mailer/Code.gs (SEBI_REG_NO at the top), then redeploy it in Apps Script.

// Real values from SEBI's registration certificate (granted December 18, 2026; validity perpetual).
export const SEBI_REG_NO = 'INH000033451';
export const SEBI_REG_DATE = 'December 18, 2026';
export const SEBI_REG_VALIDITY = 'Perpetual';

// Set to true once the two values above are the real ones (stops the build reminder).
export const SEBI_REG_CONFIRMED = true;
