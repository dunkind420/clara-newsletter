export interface NewsletterSection {
  title: string;
  content: string;
}

export interface ChartDataPoint {
  month: string;
  efficiency: number;
  burnout: number;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}