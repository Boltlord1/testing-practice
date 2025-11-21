function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1)
}

function reverseString(str) {
    const arr = str.split('')
    return arr.reverse().join('')
}

const calculator = (() => {
    const add = (a, b) => a + b
    const subtract = (a, b) => a - b
    const multiply = (a, b) => a * b
    const divide = (a, b) => b !== 0 ? a / b : 'Cannot divide by zero.'
    return {add, subtract, multiply, divide}
})()

module.exports = {
    capitalize,
    reverseString,
    calculator
}