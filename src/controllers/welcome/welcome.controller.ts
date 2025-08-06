import { Request, Response } from 'express';
import { HttpStatusMessages } from 'constants/http-status.constants';
import { HttpStatus } from 'enums/http-status.enum';
import { returnSuccess } from 'helpers/controllers/format-api-response.helpers';

export const welcomeController = (req: Request, res: Response) => {
  returnSuccess(
    res,
    { message: 'Welcome to Refua Backend API' },
    HttpStatusMessages[HttpStatus.OK],
    HttpStatus.OK
  );
};
