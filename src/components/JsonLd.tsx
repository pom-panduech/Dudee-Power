/** ฝัง Structured Data (JSON-LD) ลงในหน้า — Google ใช้ข้อมูลนี้ทำ rich results */
export default function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // escape "<" กันการปิด </script> ก่อนกำหนด
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
