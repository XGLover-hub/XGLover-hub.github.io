# XueGao World

**AI 产品与商业分析作品集**　[探索 3D 群岛](https://xuegaoworld.com/) · [直接读案例](https://xuegaoworld.com/portfolio/) · [试用拾径](https://xuegaoworld.com/shijing) · [打开番茄钟](https://xuegaoworld.com/focus/)

我把作品集做成了一座可以走进去的 3D 群岛。拉下星鲸旁的星星，跟着镜头来到湖心书桌。你可以在随身平板里选一件作品，也可以收起平板，自己走到故事发生的地方。

[![XueGao World 湖心书桌，星鲸游过摊开的书页](showcase/island.jpg)](https://xuegaoworld.com/)

## 三个案例

| 项目 | 问题 | 我的做法 |
| --- | --- | --- |
| [拾径](https://xuegaoworld.com/portfolio/#shijing) | 回看一段旧对话，怎么保留眼前的思路？ | 把回看和定位拆开。先预览旧分支，确认要从那里继续时再移动地图。 |
| [滴滴出行](https://xuegaoworld.com/portfolio/#didi) | 同一趟通勤多带一只宠物，小滴助手会漏掉这个条件吗？ | 只改变携宠这一项，对照两次回答。按场景生成测试问题，再归类漏识别的原因。 |
| [百度智能云](https://xuegaoworld.com/portfolio/#baidu) | 一条融资消息离算力采购还有多远？ | 从融资和招聘动态中找线索，再核实训练计划、算力用量和采购时间。 |

## 可以直接体验的作品

[![拾径案例，左侧的分支图和右侧的设计说明](showcase/portfolio.jpg)](https://xuegaoworld.com/portfolio/#shijing) | [![在随身平板中选择作品](showcase/tablet.jpg)](https://xuegaoworld.com/explore)
:--- | :---
**[交互案例](https://xuegaoworld.com/portfolio/#shijing)** · 回到三座桥的原型，看看岛间水道如何保留下来。 | **[随身平板](https://xuegaoworld.com/explore)** · 进入世界后点小人打开，合上平板回到原处。

[![拾径的跨岛行走示例，可回看三桥方案](showcase/shijing.jpg)](https://xuegaoworld.com/shijing) | [![雪糕专注的湖岸场景和 25 分钟计时器](showcase/focus.jpg)](https://xuegaoworld.com/focus/)
:--- | :---
**[拾径](https://xuegaoworld.com/shijing)** · 用「跨岛行走」示例试试回看、定位和分支。[下载桌面版](https://xuegaoworld.com/projects/shijing) | **[雪糕专注](https://xuegaoworld.com/focus/)** · 在湖边选一件任务，开始一个 25 分钟的番茄钟。

## 这个仓库里有什么

这里保留了 XueGao World 的两个早期 WebGL 版本。上方截图来自[现行主站](https://xuegaoworld.com/)，下方的两版可以直接运行和对照。

| [飞行群岛](https://xglover-hub.github.io/) | [世界书](https://xglover-hub.github.io/flow/) |
| :--- | :--- |
| [![飞行群岛中的未来站与星轨](preview.jpg)](https://xglover-hub.github.io/) | [![世界书的环湖群岛全景](flow/preview.jpg)](https://xglover-hub.github.io/flow/) |
| 按左右方向键在岛屿间飞行，点击物件了解经历。 | 旋转和缩放地图，自选一处地标开始探索。 |

### 在本地运行早期版本

在仓库根目录启动静态服务器，无需安装前端依赖。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

用支持 WebGL 的浏览器打开 [飞行群岛](http://127.0.0.1:8000/) 或 [世界书](http://127.0.0.1:8000/flow/)。
