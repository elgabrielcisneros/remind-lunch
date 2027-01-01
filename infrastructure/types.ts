export type Group = {
  groupNumber: number;
  groupOverseer: GroupOverseer;
  groupAssistant: GroupAssistant;
};

export type GroupOverseer = {
  id: string;
  name: string;
  contacts: string[];
};

export type GroupAssistant = {
  id: string;
  name: string;
  contacts: string[];
};
