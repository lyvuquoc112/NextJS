// This code suppose to run inside the server component
// - and not inside the client coponent
import "server-only";

const add = (a: number, b: number) => a + b;
const subtract = (a: number, b: number) => a - b;

export { add, subtract };
