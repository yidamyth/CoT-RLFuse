<div align="center">

# Rethinking Infrared-Visible Image Fusion via Semantic Diagnosis and Reward-Driven Optimization

<a href="https://iclr.cc/Conferences/2027"><img src="./docs/assets/readme/conference.svg" alt="ICLR 2027" height="27"></a>&nbsp;
<a href="https://yidamyth.github.io/CoT-RLFuse/"><img src="./docs/assets/readme/project.svg" alt="Project Page" height="27"></a>&nbsp;
<a href="#citation"><img src="./docs/assets/readme/bibtex.svg" alt="BibTeX" height="27"></a>

Yida Chen<sup>1</sup>, Huafeng Li<sup>1*</sup>, Wen Wang<sup>2</sup>, Yafei Zhang<sup>1</sup>, Pu Li<sup>1</sup>, Yu Liu<sup>3</sup>

<sup>1</sup> Kunming University of Science and Technology &nbsp; <sup>2</sup> Yunnan University &nbsp; <sup>3</sup> Hefei University of Technology<br>
<sup>*</sup> Corresponding author

**English** · [简体中文](./README_CN.md) · [Project page](https://yidamyth.github.io/CoT-RLFuse/)

<picture>
  <source media="(max-width: 600px)" srcset="./docs/assets/readme/release-mobile.svg">
  <img src="./docs/assets/readme/release.svg" alt="We will open-source the code when the final version of the paper is published. Thank you for your interest in CoT-RLFuse!">
</picture>

</div>

## CoT-RLFuse

A pedestrian visible in an infrared image can fade into the background after fusion. Enhancing textures from the visible image can also introduce artifacts. CoT-RLFuse checks how well targets, structures and textures survive each fusion stage. During training, it compares multiple candidates to learn how to balance thermal saliency and visible detail across scenes.

[![Figure 1. Fixed-loss fusion and reward-driven candidate comparison](./docs/assets/figures/figure1.png)](./docs/assets/figures/figure1.png)

**Figure 1.** Conventional fusion with fixed losses (left) and our approach using semantic diagnosis and candidate rewards (right).

## Method

[![Figure 2. CoT-RLFuse architecture](./docs/assets/figures/figure2.png)](./docs/assets/figures/figure2.png)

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
