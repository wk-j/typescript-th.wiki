## เชื่อมหลาย Array เข้าด้วยกัน

```javascript
const one = ['a', 'b', 'c']
const two = ['d', 'e', 'f']
const three = ['g', 'h', 'i']

// Old way #1
const result = one.concat(two, three)

// Old way #2
const result2 = [].concat(one, two, three)

// New
const result3 = [...one, ...two, ...three]
```