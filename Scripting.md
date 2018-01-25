## รันไฟล์โดยไม่ต้อง compile ด้วย tsc

สามารถรันโปรแกรมจากไฟล์ .ts ได้โดยตรงผ่าน ts-node

### ตัวอย่าง script.ts

```typescript
console.log("Hello, world!")
```
### รันผ่าน ts-node

```
$ npm npm install -g ts-node
$ ts-node script.ts
Hello, world!
```