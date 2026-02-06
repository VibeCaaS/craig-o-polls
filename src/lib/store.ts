import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Poll, User, PollResponse } from '@/types/poll';

interface PollStore {
  polls: Poll[];
  responses: PollResponse[];
  currentUser: User | null;
  
  // Poll actions
  addPoll: (poll: Poll) => void;
  updatePoll: (id: string, updates: Partial<Poll>) => void;
  deletePoll: (id: string) => void;
  getPoll: (id: string) => Poll | undefined;
  
  // Response actions
  addResponse: (response: PollResponse) => void;
  getResponsesForPoll: (pollId: string) => PollResponse[];
  hasVoted: (pollId: string, voterId: string) => boolean;
  
  // User actions
  setUser: (user: User | null) => void;
  updateUser: (updates: Partial<User>) => void;
  incrementPollCount: () => void;
}

export const usePollStore = create<PollStore>()(
  persist(
    (set, get) => ({
      polls: [],
      responses: [],
      currentUser: null,

      addPoll: (poll) => {
        set((state) => ({
          polls: [...state.polls, poll],
        }));
      },

      updatePoll: (id, updates) => {
        set((state) => ({
          polls: state.polls.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
          ),
        }));
      },

      deletePoll: (id) => {
        set((state) => ({
          polls: state.polls.filter((p) => p.id !== id),
          responses: state.responses.filter((r) => r.pollId !== id),
        }));
      },

      getPoll: (id) => {
        return get().polls.find((p) => p.id === id);
      },

      addResponse: (response) => {
        set((state) => {
          // Update vote counts in the poll
          const updatedPolls = state.polls.map((poll) => {
            if (poll.id === response.pollId) {
              const updatedQuestions = poll.questions.map((question) => {
                const responseForQuestion = response.responses.find(
                  (r) => r.questionId === question.id
                );
                if (responseForQuestion && question.options) {
                  return {
                    ...question,
                    options: question.options.map((opt) =>
                      opt.id === responseForQuestion.optionId
                        ? { ...opt, votes: opt.votes + 1 }
                        : opt
                    ),
                  };
                }
                return question;
              });
              return {
                ...poll,
                questions: updatedQuestions,
                totalVotes: poll.totalVotes + 1,
              };
            }
            return poll;
          });

          return {
            responses: [...state.responses, response],
            polls: updatedPolls,
          };
        });
      },

      getResponsesForPoll: (pollId) => {
        return get().responses.filter((r) => r.pollId === pollId);
      },

      hasVoted: (pollId, voterId) => {
        return get().responses.some(
          (r) => r.pollId === pollId && r.voterId === voterId
        );
      },

      setUser: (user) => set({ currentUser: user }),

      updateUser: (updates) => {
        set((state) => ({
          currentUser: state.currentUser
            ? { ...state.currentUser, ...updates }
            : null,
        }));
      },

      incrementPollCount: () => {
        set((state) => ({
          currentUser: state.currentUser
            ? {
                ...state.currentUser,
                pollsThisMonth: state.currentUser.pollsThisMonth + 1,
              }
            : null,
        }));
      },
    }),
    {
      name: 'craig-o-polls-storage',
    }
  )
);
