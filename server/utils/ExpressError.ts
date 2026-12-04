interface ExpressErrorProps {
  message: string;
  statusCode: number;
}

class ExpressError extends Error implements ExpressErrorProps {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
};

export default ExpressError;