import 'express-serve-static-core';

declare module 'express-serve-static-core' {
  interface Request {
    user?: {
      userId: string;
      email: string;
      role: string;
    };
  }

  interface ParamsDictionary {
    [key: string]: string;
  }
}
