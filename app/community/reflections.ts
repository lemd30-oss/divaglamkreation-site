// Only publish messages after moderation and explicit permission.
// Never add email addresses, private submissions, or other identifying details.
// This file is public. Remove an entry or reply promptly on request.
export type ApprovedReflection = {
  id: string;
  displayName: string;
  text: string;
  replies: { id: string; displayName: string; text: string }[];
};

export const communityPrompt = 'What is one thing you are rediscovering about yourself in this season of your life?';

export const approvedReflections: ApprovedReflection[] = [
  {
    id: 'reflection-2026-12-09-01',
    displayName: 'Divag',
    text: 'Coffee and conversations always nice',
    replies: [],
  },
];
