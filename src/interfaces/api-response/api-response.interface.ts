import { HttpStatusMessages } from 'constants/http-status.constants';


/**
 * Standard API response interface
 */
export interface ApiResponse<T = any> {
  success: boolean;
  code: number;
  message: keyof typeof HttpStatusMessages;  
  data?: T;
}

/**
 * Pagination metadata interface
 */
export interface PaginatedApiResponse<T = any> extends ApiResponse<T> {
  pagination: PaginationOptions;
}

export interface PaginationOptions {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ErrorResponse extends ApiResponse {
  error: {
    code?: string;
    details?: any;
  }; 
  success: false;
  data?: undefined;
}