export interface AppConfig {
  throttler: {
    data?: {
      ttl: number;
      max_apis: number;
      block_duration: number;
    };
    meta?: {
      ttl: number;
      max_apis: number;
      block_duration: number;
    };
    public?: {
      ttl: number;
      max_apis: number;
      block_duration: number;
    };
    calc_execution_time: boolean;
  };
  basicAuth: {
    username: string;
    password: string;
  };
  auth: {
    // eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
    emailPattern?: RegExp | null | any;
    disableEmailAuth: boolean;
  };
  mainSubDomain: string;
  dashboardPath: string;
}
