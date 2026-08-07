// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 4
// =============================================================================
//
// TASK: Matrix Operations
//
// Write a JavaScript program that performs three operations on matrices
// (2D arrays), each implemented in its own function.
//
// In JavaScript, a matrix is represented as an array of arrays:
//   let matrix = [[1, 2, 3], [4, 5, 6]];   // 2 rows, 3 columns
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_04_matrix_operations.js
//
// -----------------------------------------------------------------------------
// PART A — Transpose a Matrix
// -----------------------------------------------------------------------------
// - Read an M x N matrix from the user.
// - Compute and display its transpose (rows become columns, columns become rows).
//
// Example (2 x 3 input):
//
//   Original Matrix:      Transposed Matrix:
//   1  2  3               1  4
//   4  5  6               2  5
//                         3  6
//
// -----------------------------------------------------------------------------
// PART B — Add Two Matrices
// -----------------------------------------------------------------------------
// - Read two matrices of exactly the same size (M x N).
// - Compute their element-wise sum and display the result.
//
// -----------------------------------------------------------------------------
// PART C — Multiply Two Matrices
// -----------------------------------------------------------------------------
// - Read matrix A of size M x N and matrix B of size N x P.
//   (Number of COLUMNS in A must equal number of ROWS in B.)
// - Compute and display the matrix product A x B (result is M x P).
//
// -----------------------------------------------------------------------------
// EXPECTED INPUT FORMAT
// -----------------------------------------------------------------------------
// When entering a row, the user types all values on one line separated by spaces:
//
//   Enter number of rows: 2
//   Enter number of columns: 3
//   Enter row 1: 1 2 3
//   Enter row 2: 4 5 6
//
// Hint: Use row.split(' ').map(Number) to convert a line of text into an array
// of numbers.
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Use nested loops for all operations (no external libraries).
// - Each operation must be in its own function (see scaffold below).
// - Display each matrix in a neat, aligned grid format.
// - Tip: Complete Part A first, then Parts B and C.
//

// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

/**
 * @param {number} rows -
 * @param {number} cols - 
 * @returns {number[][]} 
 */
function readMatrix(rows, cols) {
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        let valid = false;
        let rowValues = [];
        
        while (!valid) {
            const input = readlineSync.question(`Enter row ${i + 1}: `);
            rowValues = input.trim().split(/\s+/).map(Number);

            if (rowValues.length === cols && !rowValues.some(isNaN)) {
                valid = true;
            } else {
                console.log(`Error: Please enter exactly ${cols} numbers separated by spaces.`);
            }
        }
        matrix.push(rowValues);
    }
    return matrix;
}

/**
 * @param {number[][]} matrix 
 */
function printMatrix(matrix) {
    for (let i = 0; i < matrix.length; i++) {
        const formattedRow = matrix[i]
            .map(num => String(num).padStart(6, ' '))
            .join(' ');
        console.log(formattedRow);
    }
}

/**
 * @param {number[][]} matrix 
 * @returns {number[][]} 
 */
function transposeMatrix(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const result = [];

    for (let j = 0; j < cols; j++) {
        const newRow = [];
        for (let i = 0; i < rows; i++) {
            newRow.push(matrix[i][j]);
        }
        result.push(newRow);
    }

    return result;
}

/**
 * @param {number[][]} A 
 * @param {number[][]} B 
 * @returns {number[][]} 
 */
function addMatrices(A, B) {
    const rows = A.length;
    const cols = A[0].length;
    const result = [];

    for (let i = 0; i < rows; i++) {
        const newRow = [];
        for (let j = 0; j < cols; j++) {
            newRow.push(A[i][j] + B[i][j]);
        }
        result.push(newRow);
    }

    return result;
}

/**
 * @param {number[][]} A
 * @param {number[][]}  B
 * @returns {number[][]} 
 */
function multiplyMatrices(A, B) {
    const rowsA = A.length;
    const colsA = A[0].length;
    const colsB = B[0].length;
    const result = [];

    for (let i = 0; i < rowsA; i++) {
        const newRow = [];
        for (let j = 0; j < colsB; j++) {
            let sum = 0;
            for (let k = 0; k < colsA; k++) {
                sum += A[i][k] * B[k][j];
            }
            newRow.push(sum);
        }
        result.push(newRow);
    }

    return result;
}

function main() {
    console.log('====================================================');
    console.log('PART A: Transpose a Matrix');
    console.log('====================================================');
    const rowsA = readlineSync.questionInt('Enter number of rows: ');
    const colsA = readlineSync.questionInt('Enter number of columns: ');

    console.log(`\nEnter values for Matrix A (${rowsA}x${colsA}):`);
    const matrixA = readMatrix(rowsA, colsA);

    console.log('\nOriginal Matrix A:');
    printMatrix(matrixA);

    const transposedA = transposeMatrix(matrixA);
    console.log('\nTransposed Matrix A:');
    printMatrix(transposedA);

    console.log('\n====================================================');
    console.log('PART B: Add Two Matrices');
    console.log('====================================================');
    console.log(`Enter values for Matrix B (${rowsA}x${colsA}):`);
    const matrixB = readMatrix(rowsA, colsA);

    console.log('\nMatrix A + Matrix B:');
    const sumMatrix = addMatrices(matrixA, matrixB);
    printMatrix(sumMatrix);

    console.log('\n====================================================');
    console.log('PART C: Multiply Two Matrices');
    console.log('====================================================');
    console.log(`For multiplication (A x C), Matrix C must have ${colsA} rows.`);
    const colsC = readlineSync.questionInt('Enter number of columns for Matrix C: ');

    console.log(`\nEnter values for Matrix C (${colsA}x${colsC}):`);
    const matrixC = readMatrix(colsA, colsC);

    console.log('\nMatrix A x Matrix C:');
    const productMatrix = multiplyMatrices(matrixA, matrixC);
    printMatrix(productMatrix);
}

main();