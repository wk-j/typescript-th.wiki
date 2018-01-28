## จำลอง Named parameters ด้วย Object deconstructuring

```typescript
const getStuffNotBad = (id: number, force: boolean, verbose: boolean) => {
    // do stuff
}

const getStuffAwesome = ({ id, name, force, verbose }: { id: number, name?: string, force: boolean, verbose: boolean }) => {
    // do stuff
}

getStuffNotBad(150, true, true)
getStuffAwesome({ id: 150, force: true, verbose: true })
```

Named parameters คือ parameter ที่มีชื่อกำกับ ณ จุดที่เรียกใช้ เช่น ใน C# สามารถเขียน `SayHello(name: "wk")` แต่เนื่องจาก TypeScript ไม่รอบรับ Named parameter เราจะจำลองผ่าน Object destructuring แทน

- ตัวอย่าง `getStaffAwesome` เป็นฟังก์ชันที่รับพารามิเตอร์เป็น object ตัวเดียว (ต่างจาก `getStaffNotBad` ที่รับ 3 พารามิเตอร์) 
- ในฟังก์ชัน `getStaffAwesome` มีการ extract สมาชิกแต่ละตัวด้วย syntax Object destructuring ณ จุดนี้เราจะสามารถใช้งานสมาชิกของ object ได้เหมือนเหมือนกับฟังก์ชัน `getStaffNotBad`
- ประโยชน์ของ Named parameter คือ เราไม่จำเป็นต้องจำลำดับการส่ง พารามิเตอร์ และโค้ดจะอ่านง่านขึ้นเพราะมี label กำกับไว้กับ value ที่ส่งเข้าฟังก์ชันเสมอ