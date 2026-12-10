// Fictional portfolio fixtures. Never loaded into the user's normal workspace.
window.makeStudyDemo = function () {
 const today=new Date();const date=(offset=0)=>{const d=new Date(today);d.setDate(d.getDate()+offset);return d.toLocaleDateString('en-CA');};
 const courseNames=['产品设计基础','Web 应用开发','学术英语'];
 const sources=[
 ['从问题到方案：理解用户旅程','产品设计基础','## User Journey · 用户旅程\n\n用户旅程描述用户为了完成目标所经历的步骤、行为和感受。\n\n### 三个观察角度\n\n- **Goal（目标）**：用户希望完成什么？\n- **Touchpoint（触点）**：在哪个页面或渠道行动？\n- **Friction（阻力）**：是什么阻碍了下一步？\n\n### 示例\n\n课程资料分散在不同页面时，可以将「发现资料 → 阅读 → 整理 → 复习」作为一个连续流程来设计。\n\n> 这是虚构演示笔记，不是实际学校课件。'],
 ['Design principles · 设计原则速记','产品设计基础','## Clarity, consistency, feedback\n\n**清晰**：每个页面要让用户知道现在在哪里、接下来能做什么。\n\n**一致**：相同操作使用一致的样式与语言。\n\n**反馈**：保存、读取和错误状态都应提供可理解的反馈。\n\n### 自测问题\n\n空白页面应该告诉用户什么？尝试说明一个明确的下一步，而不是只显示「没有数据」。'],
 ['API 请求与响应：一张学习地图','Web 应用开发','## Request → Validate → Respond\n\nHTTP 请求包含方法、路径、请求头和可选正文。服务端校验请求后返回状态码与数据。\n\n| 状态 | 含义 |\n|---|---|\n| 200 | 成功 |\n| 401 | 需要有效授权 |\n| 403 | 当前请求不被允许 |\n| 429 | 请求频率或配额受限 |\n\n### 实现提示\n\n密钥不要写进前端源码。对外部响应保留错误上下文，但不要把敏感字段输出到日志。'],
 ['响应式布局：从桌面到移动端','Web 应用开发','## Responsive layout\n\n布局应适应内容与可用空间。\n\n- 桌面：侧边导航与主内容并排。\n- 窄屏：缩减列数，让主要操作容易触达。\n- 长标题、空状态和表格同样需要检查。\n\n### 检查清单\n\n1. 页面是否出现横向溢出？\n2. 按钮是否能用键盘操作？\n3. 输入框与错误提示是否明确关联？'],
 ['Academic writing · 论点与证据','学术英语','## Claim → Evidence → Explanation\n\n**Claim（论点）**：提出清晰的中心观点。\n\n**Evidence（证据）**：提供与观点相关、可核验的依据。\n\n**Explanation（解释）**：说明证据为什么支持观点。\n\n### Useful expression\n\nThe evidence suggests that...\n\n这一表达强调结论来自证据，而不是无条件断言。'],
 ['把一篇笔记变成主动回忆练习','学术英语','## Active recall · 主动回忆\n\n阅读笔记后，先遮住答案，用自己的话解释重点，再核对遗漏。\n\n### 一个可操作的步骤\n\n1. 为每个概念写一个问题。\n2. 不看笔记尝试回答。\n3. 对照材料修正。\n4. 按掌握程度安排下次复习。\n\n本工具的间隔是简单规则，不是学习效果预测模型。']
 ];
 const cards=[['What is a user journey?','用户旅程：用户为完成目标所经历的步骤、行为和感受。',0],['Clarity / Consistency / Feedback','清晰 / 一致 / 反馈：帮助用户理解页面并知道下一步。',0],['What does HTTP 401 mean?','需要有效授权；先检查凭据，而不是直接重试。',1],['What is responsive design?','响应式设计：根据内容和可用空间调整布局。',1],['Claim → Evidence → Explanation','论点 → 证据 → 解释：建立可理解的论证。',2],['What is active recall?','主动回忆：先尝试回答，再对照材料核对。',2]];
 return {version:1,notes:sources.map(([title,course,body],i)=>({id:'demo-note-'+i,title,course,body,source:'虚构演示资料 · 非真实学校课件',created:date(-i)})),cards:cards.map(([front,back,c],i)=>({id:'demo-card-'+i,front,back,course:courseNames[c],due:0,interval:0,reviews:0})),tasks:[
 {id:'demo-task-1',title:'梳理用户旅程的三个观察角度',course:courseNames[0],due:date(),status:'doing',steps:[{text:'阅读概念笔记',done:true},{text:'用一个场景解释触点与阻力',done:false}],note:'演示计划：先理解概念，再用自己的话讲清楚。'},
 {id:'demo-task-2',title:'复习 API 请求与状态码',course:courseNames[1],due:date(1),status:'todo',steps:[{text:'回想 401 与 403 的区别',done:false},{text:'完成知识卡复习',done:false}],note:'演示计划，不对应实际课程截止日期。'},
 {id:'demo-task-3',title:'写一段有证据支撑的英文论述',course:courseNames[2],due:date(2),status:'todo',steps:[],note:'使用 Claim → Evidence → Explanation 结构。'},
 {id:'demo-task-4',title:'建立本周的学习资料索引',course:courseNames[0],due:date(-1),status:'done',steps:[],note:'虚构示例任务。'}],activity:[]};
};
