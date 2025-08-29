const twoSum = require('./twoSum');

test('basic example', () => {
    expect(twoSum([2,7,11,15], 9)).toEqual([0,1]);
});

test('different numbers', () => {
    expect(twoSum([3,2,4], 6)).toEqual([1,2]);
});

test('negative numbers', () => {
    expect(twoSum([-1,-2,-3,-4,-5], -8)).toEqual([2,4]);
});

test('duplicates', () => {
    expect(twoSum([3,3], 6)).toEqual([0,1]);
});
test('no solution', () => {
    expect(twoSum([1,2,3], 7)).toBeUndefined();
});