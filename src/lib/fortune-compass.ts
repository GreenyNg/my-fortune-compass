export type CategoryId =
  | "unknown"
  | "beyond-horizon"
  | "hearts-compass"
  | "captains-log"
  | "faith-providence"
  | "open-waters"
  | "strange-seas"
  | "building-life";

export type QuestionCategoryId = CategoryId;
export type QuestionDepth = "Light" | "Thoughtful" | "A little deeper";
export type ParticipantNames = [string, string];

export interface Question {
  id: string;
  category: QuestionCategoryId;
  text: string;
  depth: QuestionDepth;
  answerMode: "either-or-both";
}

export interface JournalEntry {
  id: string;
  questionId: string;
  answers: [{ participant: string; text: string }, { participant: string; text: string }];
  note: string;
  memorable: boolean;
  date: string;
}

export interface CompassMemory {
  names: ParticipantNames;
  currentTurn: 0 | 1;
  dedication: string;
  introduction: string;
  favourites: string[];
  savedForLater: string[];
  entries: JournalEntry[];
}

export const defaultParticipantNames: ParticipantNames = ["Fortunate Fortune", "Forevergreen"];

export function createInitialMemory(): CompassMemory {
  return {
    names: [...defaultParticipantNames],
    currentTurn: 0,
    dedication: "",
    introduction:
      "Every voyage begins somewhere. Somewhere between the green fields and the open sea, a little conversation became a memorable beginning.",
    favourites: [],
    savedForLater: [],
    entries: [],
  };
}

export const categories: { id: CategoryId; name: string; description: string }[] = [
  {
    id: "beyond-horizon",
    name: "Beyond the Horizon",
    description: "Dreams, ambitions, and possibilities still ahead",
  },
  {
    id: "hearts-compass",
    name: "The Heart’s Compass",
    description: "Affection, emotional closeness, and what makes us feel known",
  },
  {
    id: "captains-log",
    name: "The Captain’s Log",
    description: "Childhood, memories, and the stories that shaped us",
  },
  {
    id: "faith-providence",
    name: "Faith & Providence",
    description: "Beliefs, values, and the lessons life has left along the way",
  },
  {
    id: "open-waters",
    name: "Open Waters",
    description: "Places to wander, new experiences, and paths less traveled",
  },
  {
    id: "strange-seas",
    name: "Strange Seas",
    description: "Playful what-ifs, cheerful nonsense, and unusual ideas",
  },
  {
    id: "unknown",
    name: "The Unknown",
    description: "Unexpected questions and delightful discoveries",
  },
  {
    id: "building-life",
    name: "Building a Life Together",
    description: "Readiness, character, family, money, and shared expectations",
  },
];

type OriginalQuestion = Omit<Question, "answerMode">;

const originalQuestions: OriginalQuestion[] = [
  { id: "unknown-01", category: "unknown", depth: "Light", text: "What tiny, wonderfully ordinary thing can turn an average day around for you?" },
  { id: "unknown-02", category: "unknown", depth: "Thoughtful", text: "If your personality had a hidden little room, what would be tucked inside?" },
  { id: "unknown-03", category: "unknown", depth: "A little deeper", text: "What is something about yourself you learned to appreciate only recently?" },
  { id: "unknown-04", category: "unknown", depth: "Light", text: "What would the title of your very unimportant autobiography be?" },
  { id: "unknown-05", category: "unknown", depth: "Thoughtful", text: "When do you feel most like the person you want to be?" },

  { id: "beyond-01", category: "beyond-horizon", depth: "Thoughtful", text: "What is a small thing you hope to make more room for in the coming year?" },
  { id: "beyond-02", category: "beyond-horizon", depth: "Light", text: "If tomorrow opened up completely free, where would your curiosity lead you?" },
  { id: "beyond-03", category: "beyond-horizon", depth: "A little deeper", text: "Is there a dream you have quietly carried with you since you were young?" },
  { id: "beyond-04", category: "beyond-horizon", depth: "Thoughtful", text: "What would you like a future version of yourself to thank you for starting today?" },
  { id: "beyond-05", category: "beyond-horizon", depth: "Light", text: "Which skill would you happily spend a year learning, just for the pleasure of it?" },

  { id: "heart-01", category: "hearts-compass", depth: "Thoughtful", text: "What small gesture makes you feel genuinely seen by another person?" },
  { id: "heart-02", category: "hearts-compass", depth: "Light", text: "What is your favourite way to share a quiet afternoon with someone?" },
  { id: "heart-03", category: "hearts-compass", depth: "A little deeper", text: "What helps you feel comfortable being yourself around somebody new?" },
  { id: "heart-04", category: "hearts-compass", depth: "Thoughtful", text: "What is one quality in a friendship that you have come to value even more with time?" },
  { id: "heart-05", category: "hearts-compass", depth: "Light", text: "How can you tell when someone has become part of your inner circle?" },

  { id: "log-01", category: "captains-log", depth: "Thoughtful", text: "What place from your childhood can you still picture almost perfectly?" },
  { id: "log-02", category: "captains-log", depth: "Light", text: "What did you love doing as a kid that still makes you smile?" },
  { id: "log-03", category: "captains-log", depth: "A little deeper", text: "Who taught you something important without realising they were teaching you?" },
  { id: "log-04", category: "captains-log", depth: "Thoughtful", text: "Which turning point made sense only when you looked back on it?" },
  { id: "log-05", category: "captains-log", depth: "Light", text: "What is an old favourite song that opens a little window into your past?" },

  { id: "faith-01", category: "faith-providence", depth: "Thoughtful", text: "What belief or value has helped you find your footing during a difficult season?" },
  { id: "faith-02", category: "faith-providence", depth: "A little deeper", text: "What does a meaningful life look like to you, on an ordinary Tuesday?" },
  { id: "faith-03", category: "faith-providence", depth: "Thoughtful", text: "Has an unexpected experience changed the way you understand what matters?" },
  { id: "faith-04", category: "faith-providence", depth: "Light", text: "What small ritual, tradition, or quiet moment helps you feel grounded?" },
  { id: "faith-05", category: "faith-providence", depth: "A little deeper", text: "What life lesson are you still learning to put into practice?" },

  { id: "waters-01", category: "open-waters", depth: "Light", text: "Which place have you been that you still find yourself describing to people?" },
  { id: "waters-02", category: "open-waters", depth: "Thoughtful", text: "What journey taught you something you couldn’t have learned by staying home?" },
  { id: "waters-03", category: "open-waters", depth: "Light", text: "Would you rather lose an afternoon in a forest, a little town, or by the water?" },
  { id: "waters-04", category: "open-waters", depth: "Thoughtful", text: "What new experience has made your world feel a little bigger?" },
  { id: "waters-05", category: "open-waters", depth: "A little deeper", text: "If you could revisit one day spent somewhere beautiful, where would you go?" },

  { id: "strange-01", category: "strange-seas", depth: "Light", text: "If all the birds suddenly spoke, which one would be the rudest?" },
  { id: "strange-02", category: "strange-seas", depth: "Light", text: "You can give one household object an entirely unnecessary superpower. Which object wins?" },
  { id: "strange-03", category: "strange-seas", depth: "Thoughtful", text: "If your week had a weather forecast, what would today’s report say?" },
  { id: "strange-04", category: "strange-seas", depth: "Light", text: "Which animal would be the funniest to see trying to ride a bicycle?" },
  { id: "strange-05", category: "strange-seas", depth: "Thoughtful", text: "You get one harmless, very specific wish granted. What delightful problem do you solve?" },
];

const expandedQuestionGroups: Record<CategoryId, string[]> = {
  unknown: [
    "What is something you wish more people understood about you?",
    "What is a misconception people often have about you?",
    "What is something you have always wanted to do but have not found the courage or opportunity to pursue?",
    "What is a conviction you hold that you think most people would disagree with?",
    "What kind of person brings out the best in you?",
    "What is something you find difficult to admit, even to yourself?",
    "What do you think is your most underrated quality?",
    "What is one question you think everyone should ask themselves at least once?",
    "What makes someone intellectually attractive to you?",
    "What is something you could talk about for hours without getting bored?",
    "What is one thing you are still trying to understand about life?",
    "When do you feel most like yourself?",
    "What is something you have changed your mind about recently?",
    "What kind of people do you naturally gravitate towards?",
    "What is one thing you hope never changes about you?",
  ],
  "beyond-horizon": [
    "What does the life you are working towards actually look like?",
    "What are three things you hope to accomplish in the next five years?",
    "What ambition would you pursue even if nobody applauded you for it?",
    "What would you regret not attempting?",
    "What does success look like when nobody is watching?",
    "How much of your identity is tied to what you do professionally?",
    "If you had to choose, what would matter most: financial success, personal fulfilment, or professional recognition?",
    "What kind of opportunity would make you willing to relocate?",
    "How do you react when someone close to you achieves something you are still working towards?",
    "How important is it to you that someone you are close to is ambitious?",
    "Can two people pursue demanding ambitions without competing with each other?",
    "What might supporting someone’s dream look like when it requires personal inconvenience?",
    "How would you feel if someone close to you achieved more professionally or academically than you?",
    "If someone you were seeing received an opportunity that changed a shared plan, how would you want to handle it?",
    "What does a meaningful life look like beyond professional achievement?",
    "What are you doing now to become the person you envision?",
    "What is one area of your life where you know you are not yet operating at your full potential?",
    "What does a healthy balance between ambition, rest, relationships, and personal growth look like?",
    "What would you never want to sacrifice in pursuit of success?",
    "If you had to start your life over, would you pursue the same ambitions?",
  ],
  "hearts-compass": [
    "What makes you genuinely interested in someone beyond physical attraction?",
    "What does being intentional about someone mean to you?",
    "What distinguishes liking someone from being ready to pursue a relationship with them?",
    "What makes you feel genuinely appreciated?",
    "What does emotional availability mean to you?",
    "What is a common misconception people have about romantic relationships?",
    "What do people often overlook when choosing a life partner?",
    "What qualities make someone worthy of your respect?",
    "What does it mean to feel emotionally safe with someone?",
    "How can strong feelings and long-term suitability be different things?",
    "What do you expect from someone you intend to pursue seriously?",
    "What do you think you would contribute to a relationship?",
    "What do you hope to receive from a relationship?",
    "What might make you reconsider pursuing someone you genuinely liked?",
    "What are you most afraid of when it comes to choosing a life partner?",
    "How do you know when you are genuinely ready to commit to someone?",
    "What does healthy independence look like within a relationship?",
    "What does it mean to feel highly esteemed by someone?",
    "Would you rather be deeply understood or deeply admired? Why?",
    "What is the difference between loving someone and knowing how to love them well?",
    "How would you feel if a promising romantic connection stayed a friendship?",
    "If one person wanted something romantic and the other did not, what would a kind response look like?",
    "What would you want to learn about someone before deciding where a new connection might lead?",
    "What have you discovered about someone that makes you curious to know more?",
    "What might a new person misunderstand about you?",
  ],
  "captains-log": [
    "What did your childhood teach you about love?",
    "What did your parents or guardians model about marriage?",
    "What is something from your upbringing you would want to preserve in a future home?",
    "What is something you would intentionally do differently from the way you were raised?",
    "What experience has shaped your understanding of responsibility?",
    "What is the hardest lesson you have had to learn about yourself?",
    "What is one mistake you are grateful you made?",
    "When did you first realise you needed to become more responsible for your own life?",
    "What past experience still influences how you relate with people?",
    "What is something you wish someone had taught you earlier?",
    "What is the most difficult feedback you have received about yourself?",
    "What experience changed the way you define success?",
    "What is something you once considered important but no longer prioritise?",
    "What is a memory that makes you feel grateful?",
    "What part of your past would you want someone close to you to understand?",
  ],
  "faith-providence": [
    "What does your relationship with God look like when nobody else is watching?",
    "What has God been teaching you recently?",
    "How do you know when something is God’s direction rather than your personal desire?",
    "What do you do when God’s timing does not align with yours?",
    "What does spiritual maturity mean to you?",
    "How do you respond when your convictions are challenged?",
    "What role does Scripture play in your everyday decisions?",
    "What does it mean to surrender something you deeply desire to God?",
    "How do you practise accountability in your walk with God?",
    "What does spiritual leadership look like when it is rooted in service?",
    "What does it mean to love others with patience and sacrifice?",
    "What does mutual submission mean to you in a Christian marriage?",
    "Do you believe spiritual leadership is about authority, responsibility, service, or all three?",
    "What would you want the spiritual atmosphere of a future home to feel like?",
    "How might two people handle a situation where they believe God is leading them in different directions?",
    "Which Christian values would you hope to carry into your home?",
    "How do you handle seasons when you struggle spiritually?",
    "What does it mean to honour God in the way you treat people?",
    "What is the difference between being religious and being transformed by faith?",
    "If God asked you to surrender something you had planned your future around, how would you respond?",
  ],
  "open-waters": [
    "What would your ideal ordinary day look like?",
    "Would you prefer a quiet life in one place or a life with frequent travel and change?",
    "What kind of environment helps you thrive?",
    "What is an experience you would love to share with someone?",
    "What does rest mean to you?",
    "How do you prefer to spend your free time?",
    "What does a comfortable home look and feel like to you?",
    "What is one adventure you would love to experience?",
    "How important is travel to the life you envision?",
    "What does enjoying life mean to you beyond spending money?",
    "Would you rather build a predictable life or one filled with uncertainty and adventure?",
    "What is something you would love to learn with another person?",
    "How do you handle unexpected changes to your plans?",
    "What does a balanced life look like to you?",
    "If you could spend one year anywhere in the world, where would you go?",
  ],
  "strange-seas": [
    "If you could have an entire day with no responsibilities, how would you spend it?",
    "If your life had a theme song, what would it be?",
    "If you could become an expert in any subject overnight, what would you choose?",
    "If you could invite any three people to dinner, dead or alive, who would they be?",
    "What is a completely irrational fear you have?",
    "If you had to describe yourself as a weather condition, what would you be?",
    "If money were no object, what ridiculous thing would you buy?",
    "Would you rather be able to see the future or change one event in your past?",
    "If you were stranded on an island with three items, what would you bring?",
    "What is the funniest thing someone has ever misunderstood about you?",
    "If you could switch careers for one year, what would you try?",
    "If you had to give a TED Talk without preparation, what topic could you confidently speak about?",
    "What is a completely unimportant hill you are willing to die on?",
    "If you could relive one day of your life, which would it be?",
    "If you could create a new holiday, what would it celebrate?",
  ],
  "building-life": [
    "Are you genuinely ready to settle down? What makes you believe you are ready?",
    "What does readiness for marriage mean beyond wanting a spouse?",
    "Why do you want to get married?",
    "What responsibilities should someone be prepared to carry in a marriage?",
    "What areas of your life would you still like to develop before marriage?",
    "What might make you hesitate to marry someone you genuinely love?",
    "If you discovered you were not ready for marriage, would you be willing to acknowledge that?",
    "What should two people understand about each other before deciding to marry?",
    "Can someone desire marriage without being prepared for its responsibilities?",
    "What does a healthy transition from courtship to marriage look like to you?",
    "How can two people explore a serious relationship while still pursuing their own ambitions?",
    "What boundaries could help two people keep their individual identities while courting?",
    "How much time and attention do you think a relationship should reasonably require?",
    "How would you respond if someone you were dating needed to prioritise an important opportunity?",
    "What can help when two people are both going through demanding seasons?",
    "Should a relationship expand someone’s possibilities, or ask them to narrow their ambitions?",
    "What sacrifices seem reasonable during courtship?",
    "How could you support someone whose goals require travel, relocation, or time away?",
    "What would you never want someone to give up just to keep a relationship?",
    "How do you balance building a life with someone and growing independently?",
    "How do you respond when someone you care about disappoints you?",
    "How do you handle being told that you are wrong?",
    "What is the hardest apology you have ever had to make?",
    "What happens when you do not get what you want?",
    "How do you handle anger and frustration?",
    "What personal weakness are you actively working on?",
    "What feedback have people close to you consistently given you?",
    "How do you distinguish between being firm and being unwilling to compromise?",
    "What does accountability look like when nobody is forcing you to take responsibility?",
    "What might make you difficult to live with?",
    "What does financial stability mean to you?",
    "What are your realistic financial goals over the next three to five years?",
    "How do you prioritise your financial responsibilities?",
    "What does providing for a family mean to you?",
    "How do you think financial responsibilities should be shared in a household?",
    "How should a couple approach budgeting and financial planning?",
    "How comfortable are you discussing financial limitations, debts, and mistakes?",
    "What might you do if your household experienced a significant financial setback?",
    "How should a couple navigate it if one person earns substantially more than the other?",
    "How do you balance supporting extended family with providing for your own household?",
    "What financial habits are you developing before marriage?",
    "How would you adapt if your income could not yet support the lifestyle you hoped for?",
    "What does making someone feel valued look like in everyday life?",
    "How do you consider the needs of someone whose preferences differ from yours?",
    "How important are another person’s comfort and safety when making plans?",
    "Should people anticipate some of each other’s needs, or communicate everything explicitly?",
    "How do you balance your convenience with another person’s comfort?",
    "What does intentionality look like outside special occasions?",
    "How would you respond if someone repeatedly felt unheard or overlooked?",
    "What does honouring another person look like in everyday decisions?",
    "Should love be expressed according to the giver’s intentions or the receiver’s needs? Why?",
    "What kind of home do you hope to build?",
    "What values would you want children to grow up with?",
    "Do you want children? If so, what family size do you envision?",
    "What kind of parent do you hope to become?",
    "How should parenting responsibilities be shared?",
    "What role would you want extended family to play in a household’s life?",
    "How would you handle a disagreement between someone you love and your family?",
    "What boundaries should a couple establish with their families?",
    "What traditions from your upbringing would you want to preserve or change?",
    "What might make two people with good intentions unsuitable for each other?",
    "What could make you cautious about pursuing a relationship with someone?",
    "What might someone misunderstand about you?",
    "What expectations are important to say out loud when getting to know someone?",
    "Can two people have good intentions and still be wrong for each other?",
    "Would you rather be with someone you deeply desire but are incompatible with, or someone genuinely compatible with a different kind of attraction?",
    "What might make you leave a relationship even if you still loved the person?",
    "Could two people choose each other long-term without expecting either person to change significantly?",
    "Do you think love is enough to sustain a marriage? What else is necessary?",
    "How do you know when to persevere and when to accept that something is not right?",
  ],
};

const universalPrompts = [
  "What kind of spouse do you think you would be?",
  "What aspects of your character could make marriage difficult for someone else?",
  "Are you willing to accommodate another person’s needs, ambitions, and limitations?",
  "Are you looking for a real person or an idealised picture of marriage?",
  "Can you respect someone whose current circumstances differ from yours?",
  "Are you comfortable communicating your needs rather than expecting someone to intuitively understand them?",
  "What are you unwilling to sacrifice, even for marriage?",
  "What are you willing to change or improve about yourself?",
  "When you like someone, how do you balance appreciating who they are now with imagining what you could build together?",
  "If a connection did not become romantic, what would you still value about it?",
];

function makeExpandedQuestions(category: CategoryId, prompts: string[]): Question[] {
  return prompts.map((text, index) => ({
    id: `${category}-expanded-${index + 1}`,
    category,
    text,
    depth: category === "strange-seas" ? "Light" : "Thoughtful",
    answerMode: "either-or-both",
  }));
}

const expandedQuestions = categories.flatMap((category) =>
  makeExpandedQuestions(category.id, expandedQuestionGroups[category.id]),
);

const bothParticipantQuestions: Question[] = universalPrompts.map((text, index) => ({
  id: `universal-${index + 1}`,
  category: "building-life",
  text,
  depth: "Thoughtful",
  answerMode: "either-or-both",
}));

export const questions: Question[] = [
  ...originalQuestions.map((question) => ({ ...question, answerMode: "either-or-both" as const })),
  ...expandedQuestions,
  ...bothParticipantQuestions,
];

const questionsById = new Map(questions.map((question) => [question.id, question]));

export function shuffleQuestionIds(random: () => number = Math.random): string[] {
  const shuffled = questions.map((question) => question.id);

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const sample = Math.max(0, Math.min(random(), 0.9999999999));
    const swapIndex = Math.floor(sample * (index + 1));
    const currentId = shuffled[index];
    const targetId = shuffled[swapIndex];
    if (currentId !== undefined && targetId !== undefined) {
      shuffled[index] = targetId;
      shuffled[swapIndex] = currentId;
    }
  }

  return shuffled;
}

export function drawNextQuestion(
  remainingQuestionIds: string[],
  previousQuestionId: string,
  random: () => number = Math.random,
): { question: Question; remainingQuestionIds: string[] } {
  let deck = remainingQuestionIds
    .map((id) => questionsById.get(id))
    .filter((question): question is Question => question !== undefined);

  if (deck.length === 0) {
    deck = shuffleQuestionIds(random)
      .map((id) => questionsById.get(id))
      .filter((question): question is Question => question !== undefined);
  }

  if (deck.length > 1 && deck[0]?.id === previousQuestionId) {
    const first = deck[0];
    const second = deck[1];
    if (first && second) {
      deck = [second, first, ...deck.slice(2)];
    }
  }

  const question = deck[0] ?? questions[0];
  if (!question) {
    throw new Error("The question bank is empty.");
  }

  return {
    question,
    remainingQuestionIds: deck.slice(1).map((item) => item.id),
  };
}

// Kept for older saved voyages; the simplified date game draws from the full shuffled deck above.
export function getNextQuestion(category: CategoryId, currentQuestionId: string): Question {
  const collection = questions.filter((question) => question.category === category);
  if (collection.length === 0) {
    const firstQuestion = questions[0];
    if (!firstQuestion) throw new Error("The question bank is empty.");
    return firstQuestion;
  }

  const currentIndex = collection.findIndex((question) => question.id === currentQuestionId);
  return collection[(currentIndex + 1) % collection.length] ?? collection[0] ?? questions[0] ?? {
    id: "unknown-01",
    category: "unknown",
    depth: "Light",
    text: "What tiny thing brightened your day?",
    answerMode: "either-or-both",
  };
}
