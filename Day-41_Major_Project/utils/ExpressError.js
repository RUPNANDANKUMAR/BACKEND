class ExpressError extends Error {
    constructor(statusCode = 500, message = "Something went wrong") {
        super(message); // Pass message to the base Error class
        this.statusCode = statusCode;
    }
}

module.exports = ExpressError;