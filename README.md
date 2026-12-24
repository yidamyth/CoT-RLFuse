<div align="center">

# Rethinking Infrared-Visible Image Fusion via Semantic Diagnosis and Reward-Driven Optimization

[![ICLR 2027](https://img.shields.io/badge/ICLR-2027-15334c?style=for-the-badge)](https://yidamyth.github.io/CoT-RLFuse/)
[![Project Page](https://img.shields.io/badge/Project-Page-06766d?style=for-the-badge)](https://yidamyth.github.io/CoT-RLFuse/)
[![BibTeX](https://img.shields.io/badge/BibTeX-Citation-39587a?style=for-the-badge)](./docs/citation.bib)

<a href="https://yidamyth.github.io/">Yida Chen</a><sup>1</sup>, Huafeng Li<sup>1*</sup>, Wen Wang<sup>2</sup>, Yafei Zhang<sup>1</sup>, Pu Li<sup>1</sup>, Yu Liu<sup>3</sup>

<sup>1</sup> Kunming University of Science and Technology &nbsp; <sup>2</sup> Yunnan University &nbsp; <sup>3</sup> Hefei University of Technology<br>
<sup>*</sup> Corresponding author

**English** · [简体中文](./README_CN.md) · [Project page](https://yidamyth.github.io/CoT-RLFuse/)

</div>

## CoT-RLFuse

This is the official repository for our ICLR 2027 paper. The implementation will be released here.

A pedestrian visible in an infrared image can fade into the background after fusion. Enhancing textures from the visible image can also introduce artifacts. CoT-RLFuse checks how well targets, structures and textures survive each fusion stage. During training, it compares multiple candidates to learn how to balance thermal saliency and visible detail across scenes.

[![Figure 1. Fixed-loss fusion and reward-driven candidate comparison](./docs/assets/figures/figure1.png)](./docs/assets/figures/figure1.png)

**Figure 1.** Conventional fusion with fixed losses (left) and our approach using semantic diagnosis and candidate rewards (right).

## Method

[![Figure 2. CoT-RLFuse architecture](./docs/assets/figures/figure2.png)](./docs/assets/figures/figure2.png)

**Figure 2.** CoT-RLFuse integrates three modules.

1. **Hierarchical feature extraction and progressive fusion (DHFE-PF)** combines multi-scale visual features from a frozen DINOv3-ConvNeXt backbone with local edges and textures from lightweight branches.
2. **Chained semantic diagnosis and progressive regulation (CSD-PR)** uses a frozen Qwen3-VL-Embedding model to examine salient targets and global structure, object boundaries and regional contrast, then local textures and artifacts. Feedback from each stage modulates the feature channels at the next finer scale.
3. **Candidate generation and policy optimization (CGPO)** perturbs features to produce multiple candidates during training. The model uses intensity, structure and gradient rewards to compute group-relative advantages and optimize the policy. At inference, it decodes the policy mean directly without sampling or computing rewards.

## Citation

```bibtex
@inproceedings{chen2027rethinking,
  title     = {Rethinking Infrared-Visible Image Fusion via Semantic Diagnosis and Reward-Driven Optimization},
  author    = {Chen, Yida and Li, Huafeng and Wang, Wen and Zhang, Yafei and Li, Pu and Liu, Yu},
  booktitle = {International Conference on Learning Representations},
  year      = {2027}
}
```
