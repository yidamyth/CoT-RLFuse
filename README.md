<div align="center">

<a href="https://iclr.cc/Conferences/2027"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/conference.svg" alt="ICLR 2027" width="354" height="48"></a>

# Rethinking Infrared-Visible Image Fusion via Semantic Diagnosis and Reward-Driven Optimization

<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/yida-chen.svg" width="91" height="24" alt="Yida Chen 1"></picture>&#8288;<sup><a href="https://orcid.org/0009-0009-8320-4669" title="Yida Chen · 0009-0009-8320-4669"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/orcid.svg" width="15" height="15" alt="Yida Chen ORCID"></a></sup>&ensp;
<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/huafeng-li.svg" width="102" height="24" alt="Huafeng Li 1*"></picture>&#8288;<sup><a href="https://orcid.org/0000-0003-2462-6174" title="Huafeng Li · 0000-0003-2462-6174"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/orcid.svg" width="15" height="15" alt="Huafeng Li ORCID"></a></sup>&ensp;
<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/wen-wang.svg" width="95" height="24" alt="Wen Wang 2"></picture>&#8288;<sup><a href="https://orcid.org/0009-0001-6456-9277" title="Wen Wang · 0009-0001-6456-9277"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/orcid.svg" width="15" height="15" alt="Wen Wang ORCID"></a></sup>&ensp;
<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/yafei-zhang.svg" width="104" height="24" alt="Yafei Zhang 1"></picture>&#8288;<sup><a href="https://orcid.org/0000-0003-2347-5642" title="Yafei Zhang · 0000-0003-2347-5642"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/orcid.svg" width="15" height="15" alt="Yafei Zhang ORCID"></a></sup>&ensp;
<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/pu-li.svg" width="51" height="24" alt="Pu Li 1"></picture>&#8288;<sup><a href="https://orcid.org/0009-0007-1410-4096" title="Pu Li · 0009-0007-1410-4096"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/orcid.svg" width="15" height="15" alt="Pu Li ORCID"></a></sup>&ensp;
<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/yu-liu.svg" width="61" height="24" alt="Yu Liu 3"></picture>&#8288;<sup><a href="https://orcid.org/0000-0003-2211-3535" title="Yu Liu · 0000-0003-2211-3535"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/orcid.svg" width="15" height="15" alt="Yu Liu ORCID"></a></sup>

<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/kmust.svg" width="319" height="24" alt="1 Kunming University of Science and Technology"></picture>&ensp;
<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/ynu.svg" width="130" height="24" alt="2 Yunnan University"></picture>&ensp;
<picture><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/hfut.svg" width="210" height="24" alt="3 Hefei University of Technology"></picture><br>
<sup>*</sup> <a href="https://lhf12278.github.io/">Corresponding author</a>

<a href="https://github.com/yidamyth/CoT-RLFuse/tree/main"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/actions/code.svg" width="124" height="42" alt="Code"></a>&nbsp;<a href="https://github.com/yidamyth/CoT-RLFuse" title="Paper PDF · Project repository until publication"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/actions/paper.svg" width="124" height="42" alt="Paper PDF"></a>
<a href="#citation"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/actions/bibtex.svg" width="124" height="42" alt="BibTeX"></a>&nbsp;<a href="https://yidamyth.github.io/CoT-RLFuse/"><img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/actions/project.svg" width="124" height="42" alt="Page"></a>

**English** · [简体中文](./README_CN.md) · [Project page](https://yidamyth.github.io/CoT-RLFuse/)

<picture>
  <source media="(max-width: 600px)" srcset="https://yidamyth.github.io/CoT-RLFuse/assets/readme/release-mobile.svg">
  <img src="https://yidamyth.github.io/CoT-RLFuse/assets/readme/release.svg" alt="We will open-source the code when the final version of the paper is published. Thank you for your interest in CoT-RLFuse!">
</picture>

</div>

## CoT-RLFuse

A pedestrian visible in an infrared image can fade into the background after fusion. Enhancing textures from the visible image can also introduce artifacts. CoT-RLFuse checks how well targets, structures and textures survive each fusion stage. During training, it compares multiple candidates to learn how to balance thermal saliency and visible detail across scenes.

[![Figure 1. Fixed-loss fusion and reward-driven candidate comparison](https://yidamyth.github.io/CoT-RLFuse/assets/figures/figure1.png)](./docs/assets/figures/figure1.png)

**Figure 1.** Conventional fusion with fixed losses (left) and our approach using semantic diagnosis and candidate rewards (right).

## Method

[![Figure 2. CoT-RLFuse architecture](https://yidamyth.github.io/CoT-RLFuse/assets/figures/figure2.png)](./docs/assets/figures/figure2.png)

**Figure 2.** CoT-RLFuse integrates three modules.

1. **Hierarchical feature extraction and progressive fusion (DHFE-PF)** combines multi-scale visual features from a frozen DINOv3-ConvNeXt backbone with local edges and textures from lightweight branches.
2. **Chained semantic diagnosis and progressive regulation (CSD-PR)** uses a frozen Qwen3-VL-Embedding model to examine salient targets and global structure, object boundaries and regional contrast, then local textures and artifacts. Feedback from each stage modulates the feature channels at the next finer scale.
3. **Candidate generation and policy optimization (CGPO)** perturbs features to produce multiple candidates during training. The model uses intensity, structure and gradient rewards to compute group-relative advantages and optimize the policy. At inference, it decodes the policy mean directly without sampling or computing rewards.

## Contact

If you have any questions, please email us at [yida_myth@163.com](mailto:yida_myth@163.com) or [open an issue](https://github.com/yidamyth/CoT-RLFuse/issues). We will get back to you as soon as possible.

## Star History

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=yidamyth/CoT-RLFuse&amp;type=Date&amp;theme=dark">
  <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=yidamyth/CoT-RLFuse&amp;type=Date">
  <img alt="GitHub star history for CoT-RLFuse" src="https://api.star-history.com/svg?repos=yidamyth/CoT-RLFuse&amp;type=Date">
</picture>

## Citation

```bibtex
@inproceedings{CoT-RLFuse_2027,
  title     = {Rethinking Infrared-Visible Image Fusion via Semantic Diagnosis and Reward-Driven Optimization},
  author    = {Yida Chen and Huafeng Li and Wen Wang and Yafei Zhang and Pu Li and Yu Liu},
  booktitle = {International Conference on Learning Representations},
  year      = {2027}
}
```
