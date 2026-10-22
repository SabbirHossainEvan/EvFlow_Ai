export type AssistantContext = {
  openTasks: string[];
  completedCount: number;
};

/** Swap this mock implementation for an API-backed implementation later. */
export interface AssistantService {
  replyTo(message: string, context: AssistantContext): Promise<string>;
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const assistantService: AssistantService = {
  async replyTo(message, context) {
    await wait(850);
    const text = message.toLowerCase();
    if (text.includes("week")) return "A steady week starts with a few clear priorities. Choose one important outcome for the week, split it into small daily steps, and leave some open space for surprises. This is a demo suggestion, so adjust it to fit your schedule.";
    if (text.includes("focus") || text.includes("distract")) return "Try a short reset: choose one task, silence distractions for 20 minutes, and write down anything that pulls your attention so you can return to it later. This is a demo suggestion.";
    if (text.includes("project") || text.includes("break")) return "Break the project into three parts: define the first deliverable, list the next two actions, then schedule a quick review. Start with the smallest action you can finish in one sitting. This is a demo suggestion.";
    if (text.includes("plan") || text.includes("day")) {
      const next = context.openTasks[0];
      return `You have ${context.openTasks.length} open task${context.openTasks.length === 1 ? "" : "s"}${context.completedCount ? ` and have completed ${context.completedCount}` : ""}. Start with ${next ? `“${next}”` : "your most important task"}, add one quick win, and leave a little breathing room. This is a demo suggestion.`;
    }
    return "Pick one outcome you want from this, then turn it into a first step small enough to begin now. If it helps, set a short focus block and check in when it ends. This is a demo suggestion.";
  },
};
