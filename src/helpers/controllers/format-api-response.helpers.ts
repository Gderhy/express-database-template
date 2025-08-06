import { Response } from 'express';
import { HttpStatus } from 'enums/http-status.enum';
import { ApiResponse, PaginationOptions } from 'interfaces/api-response/api-response.interface';
 
/**
 * Creates a standardized success response
 */
export const returnSuccess = <T = any>(
  res: Response,
  data: T,
  message: string,
  statusCode: HttpStatus = HttpStatus.OK,
): Response => {
  const response: ApiResponse<T> = {
    success: true,
    message,
    data,
    code: statusCode
  };

  return res.status(statusCode).json(response);
};

/**
 * Creates a standardized error response
 */
export const returnError = (
  res: Response,
  message: string,
  statusCode: HttpStatus = HttpStatus.INTERNAL_SERVER_ERROR,
  error?: any
): Response => {
  const response: ApiResponse<null> = {
    success: false,
    message,
    data: null,
    code: statusCode,
    ...(error && { error: error.message || error })
  };

  return res.status(statusCode).json(response);
};


/**
 * Creates a paginated success response
 */
export const returnPaginated = <T = any>(
  res: Response,
  data: T[],
  pagination: PaginationOptions,
  message: string,
): Response => {
  const response = {
    success: true,
    message,
    data,
    pagination
  };
  return res.status(HttpStatus.OK).json(response);
};
