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

function caesarCipher(str, shift) {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'
    const arr = alphabet.split('')
    const shifted = arr.toSpliced(0, shift).concat(arr.toSpliced(shift))

    function encode(letter) {
        if (!arr.includes(letter.toLowerCase())) return letter
        const index = arr.indexOf(letter.toLowerCase())
        if (letter === letter.toUpperCase()) return shifted[index].toUpperCase()
        return shifted[index]
    }

    const encoded = str.split('').map(encode).join('')
    return encoded
}

module.exports = {
    capitalize,
    reverseString,
    calculator,
    caesarCipher
}