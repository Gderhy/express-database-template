// Update the import path below to the correct relative path if 'http-status.enum.ts' is in 'src/enums'
import { HttpStatus } from '../enums/http-status.enum';

export const HttpStatusMessages : Record<string, string> = {
  [HttpStatus.OK]: 'The request has succeeded.',
  [HttpStatus.CREATED]: 'The request has been fulfilled and resulted in a new resource being created.',
  [HttpStatus.ACCEPTED]: 'The request has been accepted for processing, but the processing has not been completed.',
  [HttpStatus.NO_CONTENT]: 'The server successfully processed the request and is not returning any content.',
  [HttpStatus.BAD_REQUEST]: 'The server could not understand the request due to invalid syntax.',
  [HttpStatus.UNAUTHORIZED]: 'The client must authenticate itself to get the requested response.',
  [HttpStatus.FORBIDDEN]: 'The client does not have access rights to the content.',
  [HttpStatus.NOT_FOUND]: 'The server can not find the requested resource.',
  [HttpStatus.CONFLICT]: 'The request conflicts with the current state of the server.',
  [HttpStatus.UNPROCESSABLE_ENTITY]: 'The server understands the content type of the request entity, but was unable to process the contained instructions.',
  [HttpStatus.INTERNAL_SERVER_ERROR]: 'The server has encountered a situation it doesn\'t know how to handle.',
  [HttpStatus.BAD_GATEWAY]: 'The server was acting as a gateway and received an invalid response from the upstream server.',
  [HttpStatus.SERVICE_UNAVAILABLE]: 'The server is not ready to handle the request.',
}