export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  priceStart: number;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  image: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}