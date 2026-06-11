export const sampleYaml = `# 用户配置
name: 张三
age: 25
email: zhangsan@example.com
isActive: true

# 地址信息
address:
  street: 人民路123号
  city: 上海
  zipCode: "200000"

# 技能列表
skills:
  - JavaScript
  - TypeScript
  - React
  - Node.js

# 项目经历
projects:
  - name: 项目A
    role: 前端开发
    duration: 6个月
  - name: 项目B
    role: 全栈开发
    duration: 12个月
`;

export const sampleJson = `{
  "name": "张三",
  "age": 25,
  "email": "zhangsan@example.com",
  "isActive": true,
  "address": {
    "street": "人民路123号",
    "city": "上海",
    "zipCode": "200000"
  },
  "skills": [
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js"
  ],
  "projects": [
    {
      "name": "项目A",
      "role": "前端开发",
      "duration": "6个月"
    },
    {
      "name": "项目B",
      "role": "全栈开发",
      "duration": "12个月"
    }
  ]
}`;