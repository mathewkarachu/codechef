# Create Hello World Function

![Difficulty](https://img.shields.io/badge/Difficulty-Easy-green)

## Problem

Write a function `createHelloWorld`. It should return a new function that always returns `"Hello World"`.

 

 **Example 1:** 

```
Input: args = []
Output: "Hello World"
Explanation:
const f = createHelloWorld();
f(); // "Hello World"

The function returned by createHelloWorld should always return "Hello World".

```

 **Example 2:** 

```
Input: args = [{},null,42]
Output: "Hello World"
Explanation:
const f = createHelloWorld();
f({}, null, 42); // "Hello World"

Any arguments could be passed to the function but it should still always return "Hello World".

```

 

 **Constraints:** 

- `0 <= args.length <= 10`

## Solution

**Language:** JavaScript  
**Runtime:** 49 ms (beats 32.59%)  
**Memory:** 55.8 MB (beats 29.63%)  
**Submitted:** 2026-12-21T15:28:49.176Z  

```js
/**
 * @return {Function}
 */
var createHelloWorld = function() {
    
    return function() {
        return "Hello World";
        
    }
};

/**
 * const f = createHelloWorld();
 * f(); // "Hello World"
 */
```

---

[View on LeetCode](https://leetcode.com/problems/create-hello-world-function/)