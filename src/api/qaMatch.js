import qaList from '../../chatbot-training/skm-chatbot-qa.json';

// Matches a visitor's message against the sample questions in
// chatbot-training/skm-chatbot-qa.json. Only close matches are answered, so
// anything else still goes through the chatbot's other rules.
const MATCH_THRESHOLD = 0.8;

// Greetings already have their own rules; the fallback entry is not a question.
const SKIPPED = new Set(['Greeting', 'Fallback']);

const STOP_WORDS = new Set(
  'a an the is are am be do does did you your yours i we our my me can could would will what which how of for to in on at it this that these those any some please pls tell about have has there with and or used use'.split(' '),
);

const tokens = (text) =>
  new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9+\s]/g, ' ')
      .split(/\s+/)
      .filter((word) => word && !STOP_WORDS.has(word))
      .map((word) => (word.length > 3 && word.endsWith('s') && !word.endsWith('ss') ? word.slice(0, -1) : word)),
  );

const INDEX = qaList
  .filter((entry) => !SKIPPED.has(entry.category))
  .flatMap((entry) => entry.questions.map((question) => ({ entry, words: tokens(question) })));

// Returns the matching { category, questions, answer } entry, or null.
export function findQaAnswer(message) {
  const asked = tokens(message);
  if (!asked.size) return null;
  let best = null;
  let bestScore = 0;
  for (const { entry, words } of INDEX) {
    let shared = 0;
    for (const word of asked) if (words.has(word)) shared++;
    const score = (2 * shared) / (asked.size + words.size);
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }
  return bestScore >= MATCH_THRESHOLD ? best : null;
}
