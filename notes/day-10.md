# Day 10: Searching and transforming arrays

Date: 2026-12-08

Today I learned:
Array methods take a function and run it on every item of an array.
I learned four: forEach(), map(), filter() and find().
Three of them (map, filter, find) are used a lot to prepare data for the screen.

## Quick reference

| Method    | Returns                         | Changes original? | If nothing matches |
| --------- | ------------------------------- | ----------------- | ------------------ |
| forEach() | nothing (undefined)             | no                | not applicable     |
| map()     | new array, same length          | no                | not applicable     |
| filter()  | new array with only the matches | no                | [] (empty array)   |
| find()    | the first matching item         | no                | undefined          |

Rule of thumb:
- Do something with every item -> forEach
- A changed copy of every item -> map
- Several matching items -> filter
- One item -> find

## What I can explain without help
- forEach(): performs an action for every item, but returns nothing,
  so I cannot use it to build a new array.
- map(): transforms an array into a new array of the same length.
- filter(): keeps only the items where the condition is true and
  returns them as a new array.
- find(): returns the first item that meets a condition, or undefined.

## Project code (Grade Tracker)
- findCourse(name): uses find() and compares names in lowercase,
  so "web development" matches "Web Development".
- getPassingCourses(): uses filter() with the PASSING_SCORE constant (50).
- Not-found is handled by the caller with `if (result)`, because
  undefined is falsy. The function itself just returns.

## Answers to the review questions
1. findCourse() with no argument: `name` is undefined, so
   `name.toLowerCase()` throws a TypeError for every course checked.
2. Two courses with the same name: find() returns the first one.
3. The original courses array does not change after filter(),
   because filter() returns a new array. courses.length is still 5.

Something that confused me:
The difference between find() and filter() when nothing matches:
find gives undefined, filter gives an empty array [].

Bug or challenge, and how I solved it:
My test code was mixed in with my functions and I only tested the
"not found" case. I moved the tests to their own section at the
bottom and tested the found case and edge cases too.

Tomorrow's first task:
Day 11: read about reduce, sort, some, every and slice vs splice.