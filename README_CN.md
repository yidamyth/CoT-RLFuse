<div align="center">

<a href="https://iclr.cc/Conferences/2027"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/conference.svg" alt="ICLR 2027" width="354" height="48"></a>

# Rethinking Infrared-Visible Image Fusion via Semantic Diagnosis and Reward-Driven Optimization

<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/yida-chen.svg" width="91" height="24" alt="Yida Chen 1"></picture>&#8288;<sup><a href="https://orcid.org/0009-0009-8320-4669" title="Yida Chen · 0009-0009-8320-4669"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/orcid.svg" width="15" height="15" alt="Yida Chen ORCID"></a></sup>&ensp;
<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/huafeng-li.svg" width="102" height="24" alt="Huafeng Li 1*"></picture>&#8288;<sup><a href="https://orcid.org/0000-0003-2462-6174" title="Huafeng Li · 0000-0003-2462-6174"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/orcid.svg" width="15" height="15" alt="Huafeng Li ORCID"></a></sup>&ensp;
<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/wen-wang.svg" width="95" height="24" alt="Wen Wang 2"></picture>&#8288;<sup><a href="https://orcid.org/0009-0001-6456-9277" title="Wen Wang · 0009-0001-6456-9277"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/orcid.svg" width="15" height="15" alt="Wen Wang ORCID"></a></sup>&ensp;
<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/yafei-zhang.svg" width="104" height="24" alt="Yafei Zhang 1"></picture>&#8288;<sup><a href="https://orcid.org/0000-0003-2347-5642" title="Yafei Zhang · 0000-0003-2347-5642"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/orcid.svg" width="15" height="15" alt="Yafei Zhang ORCID"></a></sup>&ensp;
<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/pu-li.svg" width="51" height="24" alt="Pu Li 1"></picture>&#8288;<sup><a href="https://orcid.org/0009-0007-1410-4096" title="Pu Li · 0009-0007-1410-4096"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/orcid.svg" width="15" height="15" alt="Pu Li ORCID"></a></sup>&ensp;
<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/yu-liu.svg" width="61" height="24" alt="Yu Liu 3"></picture>&#8288;<sup><a href="https://orcid.org/0000-0003-2211-3535" title="Yu Liu · 0000-0003-2211-3535"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/orcid.svg" width="15" height="15" alt="Yu Liu ORCID"></a></sup>

<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/kmust-cn.svg" width="100" height="24" alt="1 昆明理工大学"></picture>&ensp;
<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/ynu-cn.svg" width="70" height="24" alt="2 云南大学"></picture>&ensp;
<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/hfut-cn.svg" width="100" height="24" alt="3 合肥工业大学"></picture><br>
<sup>*</sup> <a href="https://lhf12278.github.io/">通讯作者</a>

<a href="https://github.com/yidamyth/CoT-RLFuse/tree/main"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/actions/code.svg" width="124" height="42" alt="Code"></a>&nbsp;<a href="https://github.com/yidamyth/CoT-RLFuse" title="论文 PDF 暂时指向项目仓库"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/actions/paper.svg" width="124" height="42" alt="Paper PDF"></a>
<a href="#引用"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/actions/bibtex.svg" width="124" height="42" alt="BibTeX"></a>&nbsp;<a href="https://yidamyth.github.io/CoT-RLFuse/"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/actions/project.svg" width="124" height="42" alt="Page"></a>

[English](./README.md) · **简体中文** · [项目主页](https://yidamyth.github.io/CoT-RLFuse/)

<img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/release-cn.svg" alt="我们将在论文正式版发布时同步开源代码。感谢您对 CoT-RLFuse 的关注！">

</div>

## CoT-RLFuse

红外图像中的行人可能在融合后变得不够明显，可见光中的纹理也可能因过度增强而产生伪影。CoT-RLFuse 在融合过程中逐层检查目标、结构和纹理的保留情况，并在训练时比较多个候选结果的相对质量，学习如何在不同场景下兼顾热目标与纹理细节。

[![图 1 传统融合方法与 CoT-RLFuse 的对比](https://yidamyth.github.io/CoT-RLFuse/assets/figures/figure1.png)](./docs/assets/figures/figure1.png)

**图 1.** 左图展示使用固定损失的传统融合方法，右图展示基于语义诊断和多候选奖励比较的融合方法。

## 方法

[![图 2 CoT-RLFuse 整体框架](https://yidamyth.github.io/CoT-RLFuse/assets/figures/figure2.png)](./docs/assets/figures/figure2.png)

**图 2.** CoT-RLFuse 的整体框架包含三个模块。

1. **分层特征提取与渐进式融合（DHFE-PF）**。冻结的 DINOv3-ConvNeXt 提取多尺度视觉特征，轻量化分支补充局部边缘与纹理细节。
2. **链式语义诊断与渐进式调控（CSD-PR）**。冻结的 Qwen3-VL-Embedding 从粗到细依次检查显著目标与全局结构、目标边界与区域对比度、局部纹理与伪影。每一阶段的语义反馈用于调节下一阶段的特征通道。
3. **候选生成与策略优化（CGPO）**。训练时，模型通过特征扰动生成多个候选结果，根据强度、结构和梯度奖励计算组内相对优势，优化候选生成策略。推理时直接解码策略均值，无需采样和计算奖励。

## 联系方式

如有任何问题，欢迎通过邮件 [yida_myth@163.com](mailto:yida_myth@163.com) 联系我们，也可以在 [GitHub Issues](https://github.com/yidamyth/CoT-RLFuse/issues) 中提问。我们会尽快回复。

## Star 历史

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=yidamyth/CoT-RLFuse&amp;type=Date&amp;theme=dark">
  <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=yidamyth/CoT-RLFuse&amp;type=Date">
  <img alt="CoT-RLFuse 的 GitHub Star 趋势图" src="https://api.star-history.com/svg?repos=yidamyth/CoT-RLFuse&amp;type=Date">
</picture>

## 引用

```bibtex
@inproceedings{CoT-RLFuse_2027,
  title     = {Rethinking Infrared-Visible Image Fusion via Semantic Diagnosis and Reward-Driven Optimization},
  author    = {Yida Chen and Huafeng Li and Wen Wang and Yafei Zhang and Pu Li and Yu Liu},
  booktitle = {International Conference on Learning Representations},
  year      = {2027}
}
```
