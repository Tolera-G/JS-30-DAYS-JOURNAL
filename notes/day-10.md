## Array methods: quick reference

| Method    | Returns            | Changes original? | If nothing matches |
| --------- | ------------------ | ----------------- | ------------------ |
| forEach() | nothing            | no                | (not applicable)   |
| map()     | new array, same length | no            | (not applicable)   |
| filter()  | new array, only matches | no           | `[]` (empty array) |
| find()    | first matching item | no               | `undefined`        |

Rule of thumb:
- Want to do something with every item? -> forEach
- Want a changed copy of every item? -> map
- Want several matching items? -> filter
- Want one item? -> find