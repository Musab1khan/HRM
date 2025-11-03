# Hierarchical Reasoning Model

![](./assets/hrm.png)

# 🧠 Hierarchical Reasoning Model (HRM)

## Overview

**Hierarchical Reasoning Model** is a groundbreaking recurrent architecture that achieves significant computational depth while maintaining training stability and efficiency. Inspired by the hierarchical and multi-timescale processing in the human brain, HRM executes complex reasoning tasks in a single forward pass without explicit supervision of intermediate processes.

### 🌟 Key Achievements
- **27M parameters** - Compact yet powerful
- **1000 training samples** - Minimal data requirements
- **Single forward pass** - No Chain-of-Thought needed
- **State-of-the-art performance** on complex reasoning tasks

### 🎯 Performance Highlights
- **Sudoku**: Nearly perfect performance on complex 9×9 puzzles
- **Maze solving**: Optimal path finding in large 30×30 mazes  
- **ARC benchmark**: Outperforms much larger models with longer context windows
- **Zero pre-training**: No pre-training or CoT data required

## 🚀 Quick Start Guide

### Prerequisites ⚙️

Ensure PyTorch and CUDA are installed. The repo needs CUDA extensions to be built. If not present, run the following commands:

```bash
# Install CUDA 12.6
CUDA_URL=https://developer.download.nvidia.com/compute/cuda/12.6.3/local_installers/cuda_12.6.3_560.35.05_linux.run

wget -q --show-progress --progress=bar:force:noscroll -O cuda_installer.run $CUDA_URL
sudo sh cuda_installer.run --silent --toolkit --override

export CUDA_HOME=/usr/local/cuda-12.6

# Install PyTorch with CUDA 12.6
PYTORCH_INDEX_URL=https://download.pytorch.org/whl/cu126

pip3 install torch torchvision torchaudio --index-url $PYTORCH_INDEX_URL

# Additional packages for building extensions
pip3 install packaging ninja wheel setuptools setuptools-scm
```

### FlashAttention Installation

For **Hopper GPUs**, install FlashAttention 3:
```bash
git clone git@github.com:Dao-AILab/flash-attention.git
cd flash-attention/hopper
python setup.py install
```

For **Ampere or earlier GPUs**, install FlashAttention 2

### Python Dependencies 🐍

```bash
pip install -r requirements.txt
```

### W&B Integration 📈

This project uses Weights & Biases for experiment tracking and metric visualization. Ensure you're logged in:

## 🎯 Demo: Sudoku Solver

Train a master-level Sudoku AI capable of solving extremely difficult puzzles on a modern laptop GPU. 🧩

```bash
# Download and build Sudoku dataset
python dataset/build_sudoku_dataset.py --output-dir data/sudoku-extreme-1k-aug-1000 --subsample-size 1000 --num-aug 1000

# Start training (single GPU, smaller batch size)
OMP_NUM_THREADS=8 python pretrain.py data_path=data/sudoku-extreme-1k-aug-1000 epochs=20000 eval_interval=2000 global_batch_size=384 lr=7e-5 puzzle_emb_lr=7e-5 weight_decay=1.0 puzzle_emb_weight_decay=1.0
```

**Runtime**: ~10 hours on RTX 4070 laptop GPU

## 📊 Available Checkpoints

- ✅ **ARC-AGI-2**
- ✅ **Sudoku 9×9 Extreme** (1000 examples)
- ✅ **Maze 30×30 Hard** (1000 examples)

*To use checkpoints, see Evaluation section below.*

## 🔬 Full-scale Experiments

> **Note**: Experiments below assume an 8-GPU setup

### Dataset Preparation

```bash
# Initialize submodules
git submodule update --init --recursive

# ARC-1 Dataset
python dataset/build_arc_dataset.py  # ARC official + ConceptARC, 960 examples

# ARC-2 Dataset  
python dataset/build_arc_dataset.py --dataset-dirs dataset/raw-data/ARC-AGI-2/data --output-dir data/arc-2-aug-1000  # ARC-2 official, 1120 examples

# Sudoku-Extreme Dataset
python dataset/build_sudoku_dataset.py  # Full version
python dataset/build_sudoku_dataset.py --output-dir data/sudoku-extreme-1k-aug-1000 --subsample-size 1000 --num-aug 1000  # 1000 examples

# Maze Dataset
python dataset/build_maze_dataset.py  # 1000 examples
```

### 📈 Dataset Visualization

Explore puzzles visually:
1. Open `puzzle_visualizer.html` in your browser
2. Upload the generated dataset folder from `data/...`

## 🚀 Launch Experiments

### Small-sample (1K) Training

#### ARC-1
```bash
OMP_NUM_THREADS=8 torchrun --nproc-per-node 8 pretrain.py
```
**Runtime**: ~24 hours

#### ARC-2
```bash
OMP_NUM_THREADS=8 torchrun --nproc-per-node 8 pretrain.py data_path=data/arc-2-aug-1000
```
**Runtime**: ~24 hours (checkpoint after 8 hours is often sufficient)

#### Sudoku Extreme (1K)
```bash
OMP_NUM_THREADS=8 torchrun --nproc-per-node 8 pretrain.py data_path=data/sudoku-extreme-1k-aug-1000 epochs=20000 eval_interval=2000 lr=1e-4 puzzle_emb_lr=1e-4 weight_decay=1.0 puzzle_emb_weight_decay=1.0
```
**Runtime**: ~10 minutes

#### Maze 30×30 Hard (1K)
```bash
OMP_NUM_THREADS=8 torchrun --nproc-per-node 8 pretrain.py data_path=data/maze-30x30-hard-1k epochs=20000 eval_interval=2000 lr=1e-4 puzzle_emb_lr=1e-4 weight_decay=1.0 puzzle_emb_weight_decay=1.0
```
**Runtime**: ~1 hour

### Full Sudoku-Hard
```bash
OMP_NUM_THREADS=8 torchrun --nproc-per-node 8 pretrain.py data_path=data/sudoku-hard-full epochs=100 eval_interval=10 lr_min_ratio=0.1 global_batch_size=2304 lr=3e-4 puzzle_emb_lr=3e-4 weight_decay=0.1 puzzle_emb_weight_decay=0.1 arch.loss.loss_type=softmax_cross_entropy arch.L_cycles=8 arch.halt_max_steps=8 arch.pos_encodings=learned
```
**Runtime**: ~2 hours

## 🔍 Evaluation

Evaluate your trained models:
- Check `eval/exact_accuracy` in W&B
- For ARC-AGI, follow these additional steps:

```bash
OMP_NUM_THREADS=8 torchrun --nproc-per-node 8 evaluate.py checkpoint=<CHECKPOINT_PATH>
```

Then use the provided `arc_eval.ipynb` notebook to finalize and inspect your results.

## ⚠️ Important Notes

- Small-sample learning typically exhibits accuracy variance of around ±2 points
- For Sudoku-Extreme (1,000-example dataset), late-stage overfitting may cause numerical instability during training and Q-learning. Use early stopping once training accuracy approaches 100%

## 🤝 Community

**Join our Discord Community**: https://discord.gg/sapient

## 📜 Citation

If you use HRM in your research, please cite:

```bibtex
@misc{wang2025hierarchicalreasoningmodel,
      title={Hierarchical Reasoning Model}, 
      author={Guan Wang and Jin Li and Yuhao Sun and Xing Chen and Changling Liu and Yue Wu and Meng Lu and Sen Song and Yasin Abbasi Yadkori},
      year={2025},
      eprint={2506.21734},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2506.21734},
}
```

---

**Repository**: [Musab1khan/HRM](https://github.com/Musab1khan/HRM.git)  
**Paper**: [arXiv:2506.21734](https://arxiv.org/abs/2506.21734)
