export interface IOtp {
  request_id: string;
  lease_id: string;
  renewable: boolean;
  lease_duration: number;
  data: {
    code: string;
  };
  wrap_info?: any;
  warnings?: any;
  auth?: any;
}
