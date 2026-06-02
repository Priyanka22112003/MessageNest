export type Message = {
  id: string;
  text: string;
  time: string;
};

export type Directory = {
  id: string;
  title: string;
  icon: string;
  description: string;
  color: string;
  messages: Message[];
};
