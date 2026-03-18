

export class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly details?: Record<string, any>

  ) {
    super(message)
    this.name = "HttpError"
  }

}
