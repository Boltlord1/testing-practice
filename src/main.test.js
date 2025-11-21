const main = require('./main.js')

test('Capitalize "john"', () => expect(main.capitalize('john')).toBe('John'))
test('Capitalize "jOHN"', () => expect(main.capitalize('jOHN')).toBe('JOHN'))
test('Do nothing to "JOHN"', () => expect(main.capitalize('JOHN')).toBe('JOHN'))

test('"Maple" becomes "elpaM"', () => expect(main.reverseString('Maple')).toBe('elpaM'))

test('4 and 2 add to 6', () => expect(main.calculator.add(4, 2)).toBe(6))
test('4 and 2 subtract to 2', () => expect(main.calculator.subtract(4, 2)).toBe(2))
test('4 and 2 multiply to 8', () => expect(main.calculator.multiply(4, 2)).toBe(8))
test('4 and 2 divide to 2', () => expect(main.calculator.divide(4, 2)).toBe(2))
test('Divide by zero returns error', () => expect(main.calculator.divide(4, 0)).toBe('Cannot divide by zero.'))

test('Wraps', () => expect(main.caesarCipher('xyz', 3)).toBe('abc'))
test('Maintains the cases of letters', () => expect(main.caesarCipher('HeLLo', 3)).toBe('KhOOr'))
test('Works with spaces and punctuation', () => expect(main.caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!'))

test('Works', () => expect(main.analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({ average: 4, min: 1, max: 8, length: 6 }))