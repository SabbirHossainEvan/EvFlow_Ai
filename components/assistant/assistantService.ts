export type AssistantContext = {
  openTasks: string[];
  completedCount: number;
};

/** Local demo responses; replace this service with a model-backed implementation later. */
export interface AssistantService {
  replyTo(message: string, context: AssistantContext): Promise<string>;
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

type ReplyIntent = {
  matches: (text: string) => boolean;
  replies: (context: AssistantContext) => string[];
};

const hasAny = (text: string, words: string[]) => words.some((word) => text.includes(word));

const intents: ReplyIntent[] = [
  {
    matches: (text) => /\b(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(text),
    replies: () => [
      "Hey! What’s taking up the most space in your mind today? We can make a plan, untangle a task, or start with one small next step.",
      "Hi there! Tell me what you’re working on and I’ll help you find a clear next move.",
    ],
  },
  {
    matches: (text) => hasAny(text, ["plan", "priorit", "what should i do", "where do i start", "day"]),
    replies: (context) => {
      const nextTask = context.openTasks[0];
      const taskSummary = context.openTasks.length
        ? `You have ${context.openTasks.length} open task${context.openTasks.length === 1 ? "" : "s"}${context.completedCount ? ` and ${context.completedCount} completed` : ""}.`
        : "Your task list is clear right now.";
      return [
        `${taskSummary} Pick the task with the clearest deadline or biggest consequence.${nextTask ? ` “${nextTask}” could be a good place to start.` : " Choose one meaningful outcome, then give it your first 20 focused minutes."} Leave a little space between commitments so the plan can flex.`,
        `Try this order: one important task, one quick win, then a short break. ${nextTask ? `Based on your open tasks, “${nextTask}” is a reasonable first step.` : "Choose a task that would make today feel worthwhile."} What time do you have available?`,
      ];
    },
  },
  {
    matches: (text) => hasAny(text, ["overwhelm", "too much", "stressed", "swamped", "can't cope", "cannot cope"]),
    replies: () => [
      "That sounds like a lot to carry at once. Pause for a moment, write down everything competing for your attention, then circle just one thing that needs action today. We can sort the rest after that.",
      "When everything feels urgent, make the next step smaller. What’s one thing you can finish in ten minutes? Start there; you don’t have to solve the whole pile right now.",
    ],
  },
  {
    matches: (text) => hasAny(text, ["focus", "distract", "concentrat", "pomodoro"]),
    replies: () => [
      "Make the next block easy to protect: choose one task, put distractions out of reach, and set a 20-minute timer. Keep a scrap note nearby for thoughts you don’t want to forget. Then take a short break.",
      "Try a gentle reset: close the extra tabs, name the exact outcome for this session, and work for 15–25 minutes. If your attention wanders, note it and return to the next action without judging yourself.",
    ],
  },
  {
    matches: (text) => hasAny(text, ["procrastinat", "putting off", "can't start", "cannot start", "avoid"]),
    replies: () => [
      "Procrastination often means the task feels unclear, uncomfortable, or too big. Write the very first physical action—open the file, draft one sentence, or gather the materials—and commit to just five minutes.",
      "Let’s lower the starting cost. What would count as a tiny version of this task that takes less than five minutes? You can decide whether to continue once you’ve started.",
    ],
  },
  {
    matches: (text) => hasAny(text, ["project", "break down", "breakdown", "big task", "milestone"]),
    replies: () => [
      "Turn the project into three checkpoints: define what ‘done’ looks like, make the smallest first deliverable, then list the next two actions. Which checkpoint is currently least clear?",
      "A useful first pass is: name the outcome, list the work you can see, choose one next action, and set a review point. Keep the first action small enough to finish in one sitting.",
    ],
  },
  {
    matches: (text) => hasAny(text, ["week", "weekly"]),
    replies: () => [
      "For a balanced week, choose one to three outcomes that would make it feel successful. Put the most important work on your calendar first, then leave some open space for the unexpected. What’s the one outcome you most want by Friday?",
      "Try a weekly reset: review unfinished work, pick your top priorities, break each into a next action, and decide when you’ll do those actions. Keep the plan realistic enough to survive a busy day.",
    ],
  },
  {
    matches: (text) => hasAny(text, ["habit", "routine", "consistent", "streak"]),
    replies: () => [
      "Make the habit small enough to do on a difficult day, then attach it to something you already do. For example: after making coffee, read one page. Consistency matters more than starting big.",
      "A habit gets easier when the cue and first step are obvious. Pick a regular moment, prepare what you need in advance, and celebrate showing up—even if you only do the smallest version.",
    ],
  },
  {
    matches: (text) => hasAny(text, ["break", "rest", "tired", "exhausted", "burnout"]),
    replies: () => [
      "A real break gives your attention a change of pace. Step away from the screen, stretch, get some water, or look outside for a few minutes. When you return, choose one clear next action.",
      "If you’re tired, a short reset may help more than pushing harder. Take five minutes away from the task, then check in with yourself: do you need a brief work block or a longer rest?",
    ],
  },
  {
    matches: (text) => hasAny(text, ["goal", "achieve", "progress", "motivat"]),
    replies: () => [
      "Make the goal concrete by describing what progress would look like this week. Then choose one action small enough to schedule. A visible next step can make a distant goal feel more reachable.",
      "Motivation comes and goes, so give your goal a simple system: a regular time, a tiny starting action, and a way to notice progress. What would a first small win look like for you?",
    ],
  },
  {
    matches: (text) => hasAny(text, ["thank", "thanks", "helpful"]),
    replies: () => [
      "You’re welcome. Keep it simple and take the next step at your own pace. Want to turn that into a short plan?",
      "Glad it helped! Small, repeatable steps are enough to build momentum.",
    ],
  },
  {
    matches: (text) => hasAny(text, ["help", "what can you do", "how do you work"]),
    replies: () => [
      "I can help you prioritize tasks, make a realistic plan, break a project into steps, work through procrastination, or build a habit. What would be most useful right now?",
      "Tell me what you’re trying to get done or what feels stuck. I can suggest a next step, help shape a focus session, or help organize your week.",
    ],
  },
];

function chooseReply(replies: string[], text: string) {
  const hash = Array.from(text).reduce((total, character) => total + character.charCodeAt(0), 0);
  return replies[hash % replies.length];
}

export const assistantService: AssistantService = {
  async replyTo(message, context) {
    await wait(850);
    const text = message.trim().toLowerCase();
    const intent = intents.find((candidate) => candidate.matches(text));
    if (intent) return chooseReply(intent.replies(context), text);

    return chooseReply([
      "Let’s make this practical. What would a good outcome look like, and what’s the smallest action that moves you toward it?",
      "I hear you. We can work through it one piece at a time. What feels like the most important part to tackle first?",
      "One way to get unstuck is to separate what you can do now from what can wait. What’s one next step you can take today?",
    ], text);
  },
};
