# Android端玩机

## ADB
- [ADB工具包下载](https://gitee.com/lhj1618/GGKD/releases/download/releases/adb.zip)

- [adb常见授权命令与说明](./adb/go.md) 


## Shizuku
- [Shizuku官网](https://shizuku.rikka.app/) - [Github](https://github.com/RikkaApps/Shizuku/releases) - 资源占用最小，匹配最快速，无额外功能。在Android17应用列表获取失效导致不能在面板取消相关权限，但不影响基本功能
- [lhj3432/Shizuku](https://github.com/lhj3432/shizuku) 基于RikkaApps/Shizuku_v13.6.0版本修改，两种兼容安卓17方案的版本

## Root
- [KernelSU官网](https://kernelsu.org/zh_CN/) - [Github](https://github.com/tiann/KernelSU) - 权限/模块管理器，支持临时root和永久root

- [Magisk面具](https://magiskcn.com/) - [Github](https://github.com/topjohnwu/Magisk)
权限/模块管理器，适合低于Android17设备的永久root管理

- Ghostlock - [Github](https://github.com/YuKongA/ghostlock-app) - 利用攻击漏洞的方式获取临时root，需Shizuku，免解bl锁，免PC，重启失效


## ROM下载
- 1.[小米/OPPO/VIVO](https://rom.oppo.help/)


## 依赖特殊权限的APP

- Dhizuku - [Github](https://github.com/iamr0s/Dhizuku) 获取并管理设备管理员权限，支持通过shizuku/adb激活，v2.13.0开始激活前无须移除账户

- Hail - [Github](https://github.com/aistra0528/Hail) 雹，可冻结/停用/隐藏应用的启动器，支持分标签管理应用。需shizuku/dhizuku/adb/root

- 爱玩机工具箱 - [版本1](https://aiwanjitool.cn/) - [版本2](https://doc.byyoung.top/)

- [MT管理器](https://mt2.cn/) - 开发者的文件管理器，支持apk文件编辑/签名等众多专业功能(收费)

- 质感文件 - [Github](https://github.com/zhanghai/MaterialFiles) - 免费实用的文件管理器，支持FTP，可选shizuku/root管理系统内部文件

- [Canta](https://samolego.github.io/Canta/) - [Github](https://github.com/samolego/Canta) - 卸载当前用户系统应用，可还原，需shizuku。
    - 卸载小米[智能服务]会延长系统应用启动时间，直接删除这个目录内所有文件`/storage/emulated/0/Android/data/com.miui.systemAdSolution/files` ，然后新建空白文件 `miad` 就可以无广告了
- Debloat-HyperOS-App - [Github](https://github.com/AnasAbdullh/Debloat-HyperOS-App) 小米澎湃专用，安全卸载应用(内置可安全卸载列表)，可还原，需要Shizuku
- [NPatch](https://github.com/7723mod/NPatch) 免root用户的模块管理

- [LSPosed](https://github.com/LSPosed/LSPosed) root用户的模块管理

- 应用包安装器 - [Github](https://github.com/vvb2060/PackageInstaller) 需shizuku，小而美的Android端apk安装器，可设为默认

- installerX - [Github](https://github.com/iamr0s/InstallerX) 简洁美观的应用包安装器，可设为默认。支持shizuku/dhizuku/root模式，已停更。[社区版](https://github.com/wxxsfxyzm/InstallerX-Revived) 更美观的界面，更细致强化的功能管理

---

## 其它APP

- [Xime-lite](https://github.com/lhj3432/Xime-lite) 基于Xime输入法修改的精简版中文输入法，完全离线，仅简体拼音和拼音九键，无语音输入

- [GKD](https://gkd.li/guide/) - [Github](https://github.com/gkd-kit/gkd) - [我的仓库GGKD](https://github.com/lhj3432/GGKD) Android端用自定义/订阅规则的方式模拟点击/长按/滑动/返回键等方式操控手机，常用于跳过APP广告/自动化流程操控，支持无障碍/adb特权/无线调试/shizuku/root

- githup - [Github](https://github.com/Buwrt/githup) 小巧的第三方Github客户端，使用token登陆，内置仓库单文件下载/编辑/上传/代理加速/翻译等功能

- GiteePro - [Github](https://github.com/qfmod/GiteePro) 小巧的第三方Gitee仓库文件简易管理器，使用token登陆，支持单仓库文件的下载/编辑/删除 操作

- [畅听FM](https://docs.qq.com/doc/DUnFlRWlhYVNreVhN) Android端在线听广播节目的音频播放器

- [我的听书](https://gitee.com/lyndonlv/tingshu) Android端在线听小说，已停更

- 影视星球 -[Github](https://github.com/303562915/tv) 精简适用的tvbox源播放器，内置多源

- MBox - [Github](https://github.com/XiaoRanLiu3119/TVBoxOS-Mobile) 面向手机的TVbox修改版，自定义源的 视频/电视/直播 在线播放器

- TVbox - [Github](https://github.com/ZxxXinI/tvbox) 小而美的在线视频播放器，横屏，内置源。支持电视端/手机端

- Legado/阅读 - [Github](https://github.com/LegadoTeam/legado) 是一款免费的 Android 平台开源小说阅读器。支持自定义/订阅书源(含音/视频/漫画)，界面自定义程度高，是看网络小说的神器，还额外支持音频、视频和漫画

- [AppShare](https://app.sharess.cn/download) 目前残存资源较多的第三方应用商店，由开发者/机友分享正版Android端软件/ROM

---

- github 加速
    - [speed](https://github.com/zejiahuang/speed) 手动加载 [watt.txt](./github-vpn/watt.txt)规则文件，或配合 [代理pac文件](./github-vpn/README.md)

- [其它小工具](https://lhj3432.github.io/html)

- 开源apk签名工具
    - [篱签](https://github.com/jasper2580/liqian)
