enum StatusCodes
{
    SUCCESS=200,
    NOT_FOUND=404,
    INTERNAL_SERVER_ERROR=500
}
console.log(StatusCodes.SUCCESS); // Output: 200
console.log(StatusCodes.NOT_FOUND); // Output: 404  
console.log(StatusCodes.INTERNAL_SERVER_ERROR); // Output: 500